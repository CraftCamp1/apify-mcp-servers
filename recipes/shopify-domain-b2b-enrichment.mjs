#!/usr/bin/env node
/**
 * Buyer Cookbook Recipe 1: Shopify Store + B2B Domain Lead Enrichment
 * Zero-auth live local demo combining storefront verification, Shopify app/pixel detection,
 * /products.json pricing stats, DNS MX/SPF/DMARC email hygiene, and homepage contacts/socials.
 * Requires Node.js >= 20 and zero external dependencies.
 *
 * Usage:
 *   node recipes/shopify-domain-b2b-enrichment.mjs
 *   node recipes/shopify-domain-b2b-enrichment.mjs --stores allbirds.com,deathwishcoffee.com --limit 5
 */

import { resolveMx, resolveTxt } from 'node:dns/promises';

const args = process.argv.slice(2);
const getFlag = (name, fallback = '') => {
  const idx = args.indexOf(`--${name}`);
  return idx !== -1 && args[idx + 1] && !args[idx + 1].startsWith('--') ? args[idx + 1] : fallback;
};

const stores = getFlag('stores', 'allbirds.com,deathwishcoffee.com')
  .split(',')
  .map((s) => s.trim())
  .filter(Boolean)
  .slice(0, 10);
const productLimit = Math.max(1, Math.min(25, Number(getFlag('limit', '5')) || 5));

const SHOPIFY_APPS = [
  ['Klaviyo', /klaviyo/i],
  ['Gorgias', /gorgias/i],
  ['Yotpo', /yotpo/i],
  ['Judge.me', /judge\.me|jdgm/i],
  ['Okendo', /okendo/i],
  ['Recharge', /rechargepayments|rechargecdn/i],
  ['Attentive', /attn\.tv|attentivemobile/i],
  ['Postscript', /postscript\.io/i],
  ['Smile.io', /smile\.io/i],
  ['Loop Returns', /loopreturns/i],
  ['Shop Pay', /shop\.app|shopify-accelerated-checkout|shop_pay/i],
  ['Meta Pixel', /connect\.facebook\.net|fbq\(/i],
  ['Google Tag Manager / GA4', /googletagmanager\.com|gtag\(/i],
  ['TikTok Pixel', /analytics\.tiktok\.com/i],
];

async function fetchWithTimeout(url, accept = '*/*', timeoutMs = 10000) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    return await fetch(url, {
      redirect: 'follow',
      signal: controller.signal,
      headers: { Accept: accept, 'User-Agent': 'apify-mcp-servers-recipe/1.0' },
    });
  } finally {
    clearTimeout(timer);
  }
}

function classifyMailProvider(mxHosts) {
  const joined = mxHosts.join(' ').toLowerCase();
  if (/google\.com|googlemail\.com/.test(joined)) return 'Google Workspace';
  if (/outlook\.com|protection\.outlook\.com/.test(joined)) return 'Microsoft 365';
  if (/pphosted\.com/.test(joined)) return 'Proofpoint';
  if (/mimecast\.com/.test(joined)) return 'Mimecast';
  return mxHosts.length ? 'Custom / Other' : 'None';
}

async function resolveDns(domain) {
  const [mxRes, txtRes, dmarcRes] = await Promise.allSettled([
    resolveMx(domain),
    resolveTxt(domain),
    resolveTxt(`_dmarc.${domain}`),
  ]);
  const mxHosts =
    mxRes.status === 'fulfilled'
      ? mxRes.value.sort((a, b) => a.priority - b.priority).map((r) => r.exchange)
      : [];
  const txtRecords = txtRes.status === 'fulfilled' ? txtRes.value.map((p) => p.join('')) : [];
  const dmarcRecords = dmarcRes.status === 'fulfilled' ? dmarcRes.value.map((p) => p.join('')) : [];
  const spf = txtRecords.find((r) => /^v=spf1\b/i.test(r)) || null;
  const dmarc = dmarcRecords.find((r) => /^v=DMARC1\b/i.test(r)) || null;
  const policy = dmarc?.match(/\bp=([a-z]+)/i)?.[1]?.toLowerCase() || null;
  return {
    hasMx: mxHosts.length > 0,
    mailProvider: classifyMailProvider(mxHosts),
    spfPresent: Boolean(spf),
    dmarcPresent: Boolean(dmarc),
    dmarcPolicy: policy,
  };
}

async function enrichStore(rawStore) {
  const url = new URL(/^https?:\/\//i.test(rawStore) ? rawStore : `https://${rawStore}`);
  const origin = url.origin;
  const domain = url.hostname.replace(/^www\./i, '');

  const [homeRes, productsRes, dns] = await Promise.all([
    fetchWithTimeout(origin, 'text/html,application/xhtml+xml'),
    fetchWithTimeout(`${origin}/products.json?limit=${productLimit}`, 'application/json').catch(() => null),
    resolveDns(domain),
  ]);

  if (!homeRes.ok) {
    return { domain, ok: false, error: `HTTP ${homeRes.status}` };
  }

  const html = await homeRes.text();
  const shopId = homeRes.headers.get('x-shopid') || homeRes.headers.get('x-sorting-hat-shopid') || null;
  const isShopify = Boolean(shopId || /cdn\.shopify\.com|Shopify\.shop|Shopify\.theme/i.test(html));
  const detectedApps = SHOPIFY_APPS.filter(([, re]) => re.test(html)).map(([name]) => name);
  const emails = [
    ...new Set(
      [...html.matchAll(/mailto:([a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,})/gi)].map((m) =>
        m[1].toLowerCase(),
      ),
    ),
  ].slice(0, 5);
  const linkedin = html.match(/https?:\/\/(?:www\.)?linkedin\.com\/company\/[a-zA-Z0-9_-]+/i)?.[0] || null;

  let avgPrice = null;
  let sampledProducts = 0;
  if (productsRes && productsRes.ok) {
    const data = await productsRes.json();
    const list = Array.isArray(data.products) ? data.products.slice(0, productLimit) : [];
    sampledProducts = list.length;
    const prices = list
      .flatMap((p) => (Array.isArray(p.variants) ? p.variants.map((v) => Number(v.price)) : []))
      .filter((n) => Number.isFinite(n) && n > 0);
    if (prices.length > 0) {
      avgPrice = Number((prices.reduce((a, b) => a + b, 0) / prices.length).toFixed(2));
    }
  }

  const icpScore =
    (isShopify ? 40 : 0) +
    Math.min(30, detectedApps.length * 6) +
    (dns.hasMx ? 15 : 0) +
    (dns.spfPresent && dns.dmarcPresent ? 15 : 0);

  return {
    domain,
    ok: true,
    isShopify,
    shopId,
    detectedAppsCount: detectedApps.length,
    detectedApps,
    sampledProducts,
    avgVariantPrice: avgPrice,
    dnsEmailHygiene: dns,
    homepageEmails: emails,
    linkedinUrl: linkedin,
    b2bIcpScore: icpScore,
  };
}

async function main() {
  const leads = await Promise.all(stores.map((s) => enrichStore(s)));
  if (!leads.some((l) => l.ok)) {
    throw new Error('All store enrichment targets failed');
  }

  console.log(
    JSON.stringify(
      {
        recipe: 'shopify-domain-b2b-enrichment',
        mode: 'zero-auth-local-recipe',
        storesRequested: stores.length,
        qualifiedLeads: leads.sort((a, b) => (b.b2bIcpScore || 0) - (a.b2bIcpScore || 0)),
        scaleWithHostedMcp: {
          bundleEndpoint:
            'https://mcp.apify.com/?tools=salmon_chaparral/shopify-store-intel,salmon_chaparral/domain-contact-tech-enricher',
          claudeCodeInstall:
            'claude mcp add --transport http shopify-b2b-leads "https://mcp.apify.com/?tools=salmon_chaparral/shopify-store-intel,salmon_chaparral/domain-contact-tech-enricher"',
          freeTier: '$0 start — $5/mo free Apify platform credits (no credit card required)',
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
