#!/usr/bin/env node
/**
 * Zero-auth live demo: audit technical SEO tags, robots.txt AI crawler rules,
 * sitemap directives, and /llms.txt (including HTML soft-404 trap detection).
 * Requires Node.js >= 20 and zero external dependencies.
 *
 * Usage:
 *   node templates/seo-llms-auditor/demo.mjs
 *   node templates/seo-llms-auditor/demo.mjs --url https://docs.stripe.com
 *   node templates/seo-llms-auditor/demo.mjs --url https://apify.com
 */

const args = process.argv.slice(2);
const getFlag = (name, fallback = '') => {
  const idx = args.indexOf(`--${name}`);
  return idx !== -1 && args[idx + 1] && !args[idx + 1].startsWith('--') ? args[idx + 1] : fallback;
};

const rawUrl = getFlag('url', 'https://docs.stripe.com');
const AI_BOTS = [
  'GPTBot',
  'OAI-SearchBot',
  'ChatGPT-User',
  'ClaudeBot',
  'Claude-SearchBot',
  'PerplexityBot',
  'Google-Extended',
  'CCBot',
  'Applebot-Extended',
];

function normalizeUrl(input) {
  const withScheme = /^https?:\/\//i.test(input) ? input : `https://${input}`;
  return new URL(withScheme);
}

async function fetchText(url, timeoutMs = 10000) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  const start = Date.now();
  try {
    const res = await fetch(url, {
      redirect: 'follow',
      signal: controller.signal,
      headers: {
        Accept: 'text/html,text/plain,application/xml,*/*',
        'User-Agent': 'apify-mcp-servers-starter/1.0',
      },
    });
    const text = await res.text();
    return {
      ok: res.ok,
      status: res.status,
      finalUrl: res.url,
      contentType: res.headers.get('content-type') || '',
      ttfbMs: Date.now() - start,
      text,
    };
  } catch (err) {
    return {
      ok: false,
      status: 0,
      finalUrl: url,
      contentType: '',
      ttfbMs: Date.now() - start,
      text: '',
      error: err instanceof Error ? err.message : String(err),
    };
  } finally {
    clearTimeout(timer);
  }
}

function parseRobotsAiRules(robotsText) {
  const groups = [];
  let currentAgents = [];
  let currentRules = [];
  const sitemaps = [];

  for (const rawLine of robotsText.split(/\r?\n/)) {
    const line = rawLine.replace(/#.*$/, '').trim();
    if (!line) continue;
    const colon = line.indexOf(':');
    if (colon === -1) continue;
    const directive = line.slice(0, colon).trim().toLowerCase();
    const value = line.slice(colon + 1).trim();

    if (directive === 'sitemap' && value) {
      sitemaps.push(value);
    } else if (directive === 'user-agent') {
      if (currentRules.length > 0) {
        groups.push({ agents: currentAgents, rules: currentRules });
        currentAgents = [];
        currentRules = [];
      }
      currentAgents.push(value.toLowerCase());
    } else if ((directive === 'allow' || directive === 'disallow') && currentAgents.length > 0) {
      currentRules.push({ directive, path: value });
    }
  }
  if (currentAgents.length > 0) {
    groups.push({ agents: currentAgents, rules: currentRules });
  }

  const botStatus = {};
  for (const bot of AI_BOTS) {
    const lower = bot.toLowerCase();
    const matched = groups.filter((g) => g.agents.includes(lower));
    const fallback = groups.filter((g) => g.agents.includes('*'));
    const active = matched.length > 0 ? matched : fallback;
    const rules = active.flatMap((g) => g.rules);
    const blockedRoot = rules.some((r) => r.directive === 'disallow' && r.path === '/');
    const explicitlyAllowedRoot = rules.some((r) => r.directive === 'allow' && r.path === '/');
    botStatus[bot] = blockedRoot && !explicitlyAllowedRoot ? 'disallowed' : 'allowed';
  }
  return { botStatus, sitemaps: [...new Set(sitemaps)] };
}

function inspectLlmsFile(res) {
  if (!res.ok) {
    return { present: false, status: res.status, soft404HtmlTrap: false, bytes: 0 };
  }
  const trimmed = res.text.trim();
  const isHtml =
    /text\/html/i.test(res.contentType) || /^<!doctype\s+html|^<html\b/i.test(trimmed);
  return {
    present: !isHtml && trimmed.length > 0,
    status: res.status,
    soft404HtmlTrap: isHtml,
    bytes: Buffer.byteLength(res.text, 'utf8'),
    hasMarkdownHeading: !isHtml && /^#\s+.+/m.test(trimmed),
  };
}

function extractPageSeo(html) {
  const titleMatch = html.match(/<title[^>]*>([\s\S]*?)<\/title>/i);
  const metaDescMatch =
    html.match(/<meta[^>]+name=["']description["'][^>]+content=["']([^"']*)["']/i) ||
    html.match(/<meta[^>]+content=["']([^"']*)["'][^>]+name=["']description["']/i);
  const canonicalMatch =
    html.match(/<link[^>]+rel=["']canonical["'][^>]+href=["']([^"']*)["']/i) ||
    html.match(/<link[^>]+href=["']([^"']*)["'][^>]+rel=["']canonical["']/i);
  const h1Count = (html.match(/<h1\b/gi) || []).length;

  const jsonLdTypes = [];
  for (const m of html.matchAll(/<script[^>]+type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi)) {
    try {
      const parsed = JSON.parse(m[1].trim());
      const nodes = Array.isArray(parsed) ? parsed : Array.isArray(parsed?.['@graph']) ? parsed['@graph'] : [parsed];
      for (const node of nodes) {
        if (node?.['@type']) {
          jsonLdTypes.push(...(Array.isArray(node['@type']) ? node['@type'] : [node['@type']]));
        }
      }
    } catch {
      jsonLdTypes.push('INVALID_JSON_LD');
    }
  }

  return {
    title: titleMatch ? titleMatch[1].replace(/\s+/g, ' ').trim() : null,
    metaDescription: metaDescMatch ? metaDescMatch[1].trim() : null,
    canonical: canonicalMatch ? canonicalMatch[1].trim() : null,
    h1Count,
    jsonLdTypes: [...new Set(jsonLdTypes)],
  };
}

async function main() {
  const target = normalizeUrl(rawUrl);
  const origin = target.origin;

  const [pageRes, robotsRes, llmsRes, llmsFullRes] = await Promise.all([
    fetchText(target.href),
    fetchText(`${origin}/robots.txt`),
    fetchText(`${origin}/llms.txt`),
    fetchText(`${origin}/llms-full.txt`),
  ]);

  if (!pageRes.ok) {
    throw new Error(`Target page HTTP ${pageRes.status} from ${target.href}${pageRes.error ? ` (${pageRes.error})` : ''}`);
  }

  const pageSeo = extractPageSeo(pageRes.text);
  const robots = robotsRes.ok
    ? parseRobotsAiRules(robotsRes.text)
    : { botStatus: Object.fromEntries(AI_BOTS.map((b) => [b, 'no-robots-txt'])), sitemaps: [] };

  console.log(
    JSON.stringify(
      {
        mode: 'zero-auth-direct-seo-llms-demo',
        url: target.href,
        finalUrl: pageRes.finalUrl,
        httpStatus: pageRes.status,
        ttfbMs: pageRes.ttfbMs,
        pageSeo,
        aiReadiness: {
          robotsTxtStatus: robotsRes.status,
          sitemapsDiscovered: robots.sitemaps,
          aiCrawlerPolicy: robots.botStatus,
          llmsTxt: inspectLlmsFile(llmsRes),
          llmsFullTxt: inspectLlmsFile(llmsFullRes),
        },
        scaleWithMcp: {
          endpoint: 'https://mcp.apify.com/?tools=salmon_chaparral/seo-llms-auditor',
          apifyStore: 'https://apify.com/salmon_chaparral/seo-llms-auditor',
          tools: ['audit_page_seo', 'audit_ai_readiness', 'extract_sitemap_urls'],
          whyUpgrade:
            'Adds 0-100 seoScore & aiReadinessScore, redirect chain hops, security/cache headers, hreflang & image alt audits, optional broken-link sampling, and recursive .xml/.xml.gz sitemap extraction.',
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
