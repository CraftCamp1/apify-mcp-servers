#!/usr/bin/env node
/**
 * Zero-auth live demo: enrich a public B2B domain via pure HTTP and Node.js native DNS
 * (MX, SPF, DMARC email hygiene, mail provider classification, social links, and tech stack).
 * Requires Node.js >= 20 and zero external dependencies.
 *
 * Usage:
 *   node templates/domain-contact-tech-enricher/demo.mjs
 *   node templates/domain-contact-tech-enricher/demo.mjs --domain stripe.com
 *   node templates/domain-contact-tech-enricher/demo.mjs --domain linear.app
 */

import { resolveMx, resolveTxt } from 'node:dns/promises';

const args = process.argv.slice(2);
const getFlag = (name, fallback = '') => {
  const idx = args.indexOf(`--${name}`);
  return idx !== -1 && args[idx + 1] && !args[idx + 1].startsWith('--') ? args[idx + 1] : fallback;
};

const rawDomain = getFlag('domain', 'stripe.com');

const TECH_SIGNATURES = [
  ['Cloudflare', (headers, html) => /cloudflare/i.test(headers.server || '') || Boolean(headers['cf-ray']) || /cdn-cgi\//i.test(html)],
  ['Vercel', (headers) => /vercel/i.test(headers.server || '') || Boolean(headers['x-vercel-id'])],
  ['Fastly', (headers) => /fastly/i.test(headers.via || '') || Boolean(headers['x-served-by'])],
  ['Amazon CloudFront', (headers) => /cloudfront/i.test(headers.via || '') || Boolean(headers['x-amz-cf-id'])],
  ['Next.js', (headers, html) => /next\.js/i.test(headers['x-powered-by'] || '') || /__NEXT_DATA__|\/_next\/static/i.test(html)],
  ['React', (_h, html) => /react|__next|data-reactroot/i.test(html)],
  ['Shopify', (headers, html) => Boolean(headers['x-shopid']) || /cdn\.shopify\.com/i.test(html)],
  ['WordPress', (_h, html) => /wp-content|wp-includes/i.test(html)],
  ['Webflow', (_h, html) => /webflow\.com|w-mod-js/i.test(html)],
  ['Stripe', (_h, html) => /js\.stripe\.com|stripe\.com\/v3/i.test(html)],
  ['Google Tag Manager / GA4', (_h, html) => /googletagmanager\.com|gtag\(/i.test(html)],
  ['Segment', (_h, html) => /cdn\.segment\.com|analytics\.load\(/i.test(html)],
  ['HubSpot', (_h, html) => /js\.hs-scripts\.com|hsforms\.net/i.test(html)],
  ['Intercom', (_h, html) => /widget\.intercom\.io|intercomSettings/i.test(html)],
];

function normalizeDomain(input) {
  const trimmed = input.trim();
  const withScheme = /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;
  const url = new URL(withScheme);
  return { domain: url.hostname.replace(/^www\./i, ''), origin: url.origin };
}

function classifyMailProvider(mxHosts) {
  const joined = mxHosts.join(' ').toLowerCase();
  if (/google\.com|googlemail\.com/.test(joined)) return 'Google Workspace';
  if (/outlook\.com|protection\.outlook\.com/.test(joined)) return 'Microsoft 365';
  if (/pphosted\.com/.test(joined)) return 'Proofpoint';
  if (/mimecast\.com/.test(joined)) return 'Mimecast';
  if (/protonmail\.ch/.test(joined)) return 'Proton Mail';
  if (/fastmail\.com/.test(joined)) return 'Fastmail';
  return mxHosts.length ? 'Custom / Other' : 'None';
}

async function queryDoh(name, type, timeoutMs = 8000) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const res = await fetch(
      `https://cloudflare-dns.com/dns-query?name=${encodeURIComponent(name)}&type=${encodeURIComponent(type)}`,
      {
        signal: controller.signal,
        headers: {
          Accept: 'application/dns-json',
          'User-Agent': 'apify-mcp-servers-starter/1.0',
        },
      },
    );
    if (!res.ok) return [];
    const data = await res.json();
    return Array.isArray(data.Answer) ? data.Answer : [];
  } catch {
    return [];
  } finally {
    clearTimeout(timer);
  }
}

async function resolveDnsHygiene(domain) {
  const [mxRes, txtRes, dmarcRes] = await Promise.allSettled([
    resolveMx(domain),
    resolveTxt(domain),
    resolveTxt(`_dmarc.${domain}`),
  ]);

  let mxRecords =
    mxRes.status === 'fulfilled'
      ? mxRes.value.sort((a, b) => a.priority - b.priority).map((r) => ({ exchange: r.exchange, priority: r.priority }))
      : [];
  let txtRecords = txtRes.status === 'fulfilled' ? txtRes.value.map((parts) => parts.join('')) : [];
  let dmarcRecords = dmarcRes.status === 'fulfilled' ? dmarcRes.value.map((parts) => parts.join('')) : [];

  if (mxRecords.length === 0 && txtRecords.length === 0 && dmarcRecords.length === 0) {
    const [dohMx, dohTxt, dohDmarc] = await Promise.all([
      queryDoh(domain, 'MX'),
      queryDoh(domain, 'TXT'),
      queryDoh(`_dmarc.${domain}`, 'TXT'),
    ]);
    mxRecords = dohMx
      .map((a) => {
        const parts = String(a.data || '').trim().split(/\s+/);
        return parts.length >= 2
          ? { priority: Number(parts[0]) || 0, exchange: parts[1].replace(/\.$/, '') }
          : null;
      })
      .filter(Boolean)
      .sort((a, b) => a.priority - b.priority);
    txtRecords = dohTxt.map((a) => String(a.data || '').replace(/^"|"$/g, '').replace(/"\s*"/g, ''));
    dmarcRecords = dohDmarc.map((a) => String(a.data || '').replace(/^"|"$/g, '').replace(/"\s*"/g, ''));
  }

  const spf = txtRecords.find((r) => /^v=spf1\b/i.test(r)) || null;
  const dmarc = dmarcRecords.find((r) => /^v=DMARC1\b/i.test(r)) || null;
  const dmarcPolicyMatch = dmarc?.match(/\bp=([a-z]+)/i);

  return {
    hasMx: mxRecords.length > 0,
    mailProvider: classifyMailProvider(mxRecords.map((m) => m.exchange)),
    mxRecords,
    spfPresent: Boolean(spf),
    spfRecord: spf,
    dmarcPresent: Boolean(dmarc),
    dmarcPolicy: dmarcPolicyMatch ? dmarcPolicyMatch[1].toLowerCase() : null,
    dmarcRecord: dmarc,
  };
}

async function fetchHomepage(origin, timeoutMs = 10000) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const res = await fetch(origin, {
      redirect: 'follow',
      signal: controller.signal,
      headers: {
        Accept: 'text/html,application/xhtml+xml',
        'User-Agent': 'apify-mcp-servers-starter/1.0',
      },
    });
    const html = await res.text();
    const headers = Object.fromEntries(res.headers.entries());
    return { ok: res.ok, status: res.status, finalUrl: res.url, headers, html };
  } finally {
    clearTimeout(timer);
  }
}

function extractContactsAndSocials(html) {
  const emails = [...new Set([...html.matchAll(/mailto:([a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,})/gi)].map((m) => m[1].toLowerCase()))];
  const socialPatterns = [
    ['linkedin', /https?:\/\/(?:www\.)?linkedin\.com\/(?:company|in)\/[a-zA-Z0-9_-]+/gi],
    ['x', /https?:\/\/(?:www\.)?(?:twitter\.com|x\.com)\/[a-zA-Z0-9_]+/gi],
    ['github', /https?:\/\/(?:www\.)?github\.com\/[a-zA-Z0-9_-]+/gi],
    ['youtube', /https?:\/\/(?:www\.)?youtube\.com\/(?:@|c\/|channel\/)[a-zA-Z0-9_-]+/gi],
  ];
  const socials = {};
  for (const [network, re] of socialPatterns) {
    const match = html.match(re);
    if (match) socials[network] = match[0];
  }
  return { emails: emails.slice(0, 10), socials };
}

async function main() {
  const { domain, origin } = normalizeDomain(rawDomain);
  const [dnsHygiene, page] = await Promise.all([resolveDnsHygiene(domain), fetchHomepage(origin)]);

  if (!page.ok) {
    throw new Error(`Homepage HTTP ${page.status} from ${origin}`);
  }

  const titleMatch = page.html.match(/<title[^>]*>([\s\S]*?)<\/title>/i);
  const techStack = TECH_SIGNATURES.filter(([, testFn]) => testFn(page.headers, page.html)).map(([name]) => name);
  const { emails, socials } = extractContactsAndSocials(page.html);

  console.log(
    JSON.stringify(
      {
        mode: 'zero-auth-direct-domain-enricher-demo',
        domain,
        finalUrl: page.finalUrl,
        httpStatus: page.status,
        title: titleMatch ? titleMatch[1].replace(/\s+/g, ' ').trim() : null,
        dnsEmailHygiene: dnsHygiene,
        detectedTechStack: techStack,
        homepageEmails: emails,
        socialProfiles: socials,
        scaleWithMcp: {
          endpoint: 'https://mcp.apify.com/?tools=salmon_chaparral/domain-contact-tech-enricher',
          apifyStore: 'https://apify.com/salmon_chaparral/domain-contact-tech-enricher',
          tools: ['enrich_domain', 'verify_email_hygiene', 'detect_tech_stack'],
          whyUpgrade:
            'Crawls homepage + contact/about/team/legal pages for role/personal emails & phones, runs 70+ deterministic tech-stack signatures, computes 0-100 email deliverability scores, and supports optional RDAP lookups.',
        },
      },
      null,
      2,
    ),
  );
}

main().catch((err) => {
  console.error(err instanceof Error ? err.message : String(err));
  process.exit(1);
});
