#!/usr/bin/env node
/**
 * Zero-dependency stdio <-> Streamable HTTP MCP bridge and config helper
 * for hosted salmon_chaparral Apify MCP servers.
 */
import { createInterface } from 'node:readline';
import { fileURLToPath } from 'node:url';

export const SERVERS = {
  'ats-career-jobs-mcp': {
    title: 'ATS Jobs Scraper & API — Greenhouse, Lever, Ashby & Workable',
    categories: ['JOBS', 'DEVELOPER_TOOLS', 'AUTOMATION'],
    description: 'Auto-detect ATS platforms and extract live open jobs across Greenhouse, Lever, Ashby, Workable, SmartRecruiters, Recruitee, and Teamtailor.',
    oauthUrl: 'https://mcp.apify.com/?tools=salmon_chaparral/ats-career-jobs-mcp',
    standbyUrl: 'https://salmon-chaparral--ats-career-jobs-mcp.apify.actor/mcp',
    storeUrl: 'https://apify.com/salmon_chaparral/ats-career-jobs-mcp',
    consoleUrl: 'https://console.apify.com/actors/aD85ep1wmsQuhOzfv/input',
    glamaUrl: 'https://glama.ai/mcp/connectors/io.github.CraftCamp1/ats-career-jobs-mcp',
    tools: ['extract_company_jobs', 'detect_company_ats', 'search_jobs_across_companies'],
  },
  'domain-contact-tech-enricher': {
    title: 'Domain & Company Enricher: Emails, Phones, DNS & Tech',
    categories: ['LEAD_GENERATION', 'BUSINESS', 'SEO_TOOLS'],
    description: 'Extract emails, phones, social links, DNS/MX/SPF/DMARC email hygiene, and 70+ website tech-stack signatures.',
    oauthUrl: 'https://mcp.apify.com/?tools=salmon_chaparral/domain-contact-tech-enricher',
    standbyUrl: 'https://salmon-chaparral--domain-contact-tech-enricher.apify.actor/mcp',
    storeUrl: 'https://apify.com/salmon_chaparral/domain-contact-tech-enricher',
    consoleUrl: 'https://console.apify.com/actors/ueoAuiJgX2e8HRrfR/input',
    glamaUrl: 'https://glama.ai/mcp/connectors/io.github.CraftCamp1/domain-contact-tech-enricher',
    tools: ['enrich_domain', 'verify_email_hygiene', 'detect_tech_stack'],
  },
  'shopify-store-intel': {
    title: 'Shopify Store Leads Scraper: Products, Apps, Emails & API',
    categories: ['ECOMMERCE', 'LEAD_GENERATION', 'AUTOMATION'],
    description: 'Verify Shopify storefronts, detect 120+ installed apps & pixels, analyze catalog pricing/inventory, and export products.',
    oauthUrl: 'https://mcp.apify.com/?tools=salmon_chaparral/shopify-store-intel',
    standbyUrl: 'https://salmon-chaparral--shopify-store-intel.apify.actor/mcp',
    storeUrl: 'https://apify.com/salmon_chaparral/shopify-store-intel',
    consoleUrl: 'https://console.apify.com/actors/BQjxwAVGyzqRGfzzz/input',
    glamaUrl: 'https://glama.ai/mcp/connectors/io.github.CraftCamp1/shopify-store-intel',
    tools: ['profile_shopify_store', 'detect_shopify_apps', 'extract_shopify_products'],
  },
  'seo-llms-auditor': {
    title: 'llms.txt & AI Crawler Checker: GPTBot, ClaudeBot, Readiness',
    categories: ['SEO_TOOLS', 'AI', 'DEVELOPER_TOOLS'],
    description: 'Audit page technical SEO, XML/gzip sitemaps, robots.txt AI crawler rules, and llms.txt / llms-full.txt readiness.',
    oauthUrl: 'https://mcp.apify.com/?tools=salmon_chaparral/seo-llms-auditor',
    standbyUrl: 'https://salmon-chaparral--seo-llms-auditor.apify.actor/mcp',
    storeUrl: 'https://apify.com/salmon_chaparral/seo-llms-auditor',
    consoleUrl: 'https://console.apify.com/actors/W564ZQxxanExzD14D/input',
    glamaUrl: 'https://glama.ai/mcp/connectors/io.github.CraftCamp1/seo-llms-auditor',
    tools: ['audit_page_seo', 'audit_ai_readiness', 'extract_sitemap_urls'],
  },
  'mobile-app-store-intel': {
    title: 'App Store Reviews & Google Play Scraper: iOS/Android & ASO',
    categories: ['DEVELOPER_TOOLS', 'LEAD_GENERATION', 'SEO_TOOLS'],
    description: 'Search Apple App Store and Google Play, fetch app profiles, extract filtered reviews, and pull top country charts.',
    oauthUrl: 'https://mcp.apify.com/?tools=salmon_chaparral/mobile-app-store-intel',
    standbyUrl: 'https://salmon-chaparral--mobile-app-store-intel.apify.actor/mcp',
    storeUrl: 'https://apify.com/salmon_chaparral/mobile-app-store-intel',
    consoleUrl: 'https://console.apify.com/actors/Btx9uMGL3PJlYNTKj/input',
    glamaUrl: 'https://glama.ai/mcp/connectors/io.github.CraftCamp1/mobile-app-store-intel',
    tools: ['search_mobile_apps', 'get_app_profile', 'get_app_reviews', 'get_app_store_charts'],
  },
  'news-rss-article-mcp': {
    title: 'Google News & RSS News Scraper: Feeds & Articles to Markdown',
    categories: ['NEWS', 'SEO_TOOLS', 'AUTOMATION'],
    description: 'Search Google News RSS and Hacker News, aggregate RSS/Atom/JSON feeds, and extract clean Markdown articles.',
    oauthUrl: 'https://mcp.apify.com/?tools=salmon_chaparral/news-rss-article-mcp',
    standbyUrl: 'https://salmon-chaparral--news-rss-article-mcp.apify.actor/mcp',
    storeUrl: 'https://apify.com/salmon_chaparral/news-rss-article-mcp',
    consoleUrl: 'https://console.apify.com/actors/oBbjL4OeFidiDIYZQ/input',
    glamaUrl: 'https://glama.ai/mcp/connectors/io.github.CraftCamp1/news-rss-article-mcp',
    tools: ['search_google_news', 'read_rss_feeds', 'search_hacker_news', 'extract_article_markdown'],
  },
  'prediction-markets-mcp': {
    title: 'Polymarket & Kalshi Scraper: Prediction Markets Odds & API',
    categories: ['DEVELOPER_TOOLS', 'AUTOMATION', 'NEWS'],
    description: 'Fetch live prediction market odds, L2 orderbooks, volume leaders, and cross-venue spreads across Polymarket, Kalshi, Manifold, and Metaculus.',
    oauthUrl: 'https://mcp.apify.com/?tools=salmon_chaparral/prediction-markets-mcp',
    standbyUrl: 'https://salmon-chaparral--prediction-markets-mcp.apify.actor/mcp',
    storeUrl: 'https://apify.com/salmon_chaparral/prediction-markets-mcp',
    consoleUrl: 'https://console.apify.com/actors/SrOg1wbukRC3KGGaz/input',
    glamaUrl: 'https://glama.ai/mcp/connectors/io.github.CraftCamp1/prediction-markets-mcp',
    tools: ['search_prediction_markets', 'get_market_orderbook', 'compare_cross_venue_odds', 'get_top_movers_and_volume'],
  },
  'sec-edgar-filings-mcp': {
    title: 'SEC EDGAR Filings Scraper: 10-K, 8-K, XBRL, Form 4 & Form D',
    categories: ['BUSINESS', 'LEAD_GENERATION', 'DEVELOPER_TOOLS'],
    description: 'Query SEC 10-K/10-Q/8-K filings, normalized XBRL financial statements, Form 4 insider trades, Form D startup raises, and EFTS full-text search.',
    oauthUrl: 'https://mcp.apify.com/?tools=salmon_chaparral/sec-edgar-filings-mcp',
    standbyUrl: 'https://salmon-chaparral--sec-edgar-filings-mcp.apify.actor/mcp',
    storeUrl: 'https://apify.com/salmon_chaparral/sec-edgar-filings-mcp',
    consoleUrl: 'https://console.apify.com/actors/MUnpYGUk252SXAgrV/input',
    glamaUrl: 'https://glama.ai/mcp/connectors/io.github.CraftCamp1/sec-edgar-filings-mcp',
    tools: ['get_company_filings', 'get_xbrl_financials', 'get_insider_form4_trades', 'search_formd_funding', 'search_sec_filings_fulltext'],
  },
  'substack-podcast-intel': {
    title: 'Substack Scraper & Podcast Scraper: Posts, RSS & Host Emails',
    categories: ['NEWS', 'SOCIAL_MEDIA', 'LEAD_GENERATION'],
    description: 'Search Substack publications and full Markdown posts, plus Apple Podcasts charts, reviews, RSS episodes, and host contact emails.',
    oauthUrl: 'https://mcp.apify.com/?tools=salmon_chaparral/substack-podcast-intel',
    standbyUrl: 'https://salmon-chaparral--substack-podcast-intel.apify.actor/mcp',
    storeUrl: 'https://apify.com/salmon_chaparral/substack-podcast-intel',
    consoleUrl: 'https://console.apify.com/actors/RbxjFNTfSaP4g1bPA/input',
    glamaUrl: 'https://glama.ai/mcp/connectors/io.github.CraftCamp1/substack-podcast-intel',
    tools: ['search_substack_publications', 'get_substack_posts', 'search_podcasts_with_contacts', 'get_podcast_reviews_and_charts'],
  },
  'extension-plugin-intel': {
    title: 'Chrome Extension Scraper: Web Store, Firefox, VS Code & WP',
    categories: ['DEVELOPER_TOOLS', 'AUTOMATION', 'ECOMMERCE'],
    description: 'Search and profile extensions/plugins across Chrome Web Store, Firefox AMO, VS Code Marketplace, and WordPress.org with reviews and niche scores.',
    oauthUrl: 'https://mcp.apify.com/?tools=salmon_chaparral/extension-plugin-intel',
    standbyUrl: 'https://salmon-chaparral--extension-plugin-intel.apify.actor/mcp',
    storeUrl: 'https://apify.com/salmon_chaparral/extension-plugin-intel',
    consoleUrl: 'https://console.apify.com/actors/lqy7ad8dPDMPsAHWm/input',
    glamaUrl: 'https://glama.ai/mcp/connectors/io.github.CraftCamp1/extension-plugin-intel',
    tools: ['search_extensions_plugins', 'get_extension_details', 'get_extension_reviews', 'compare_niche_opportunities'],
  },
};

export function resolveEndpoint(slug, { direct = false } = {}) {
  if (slug === 'all') {
    const tools = Object.keys(SERVERS)
      .map((s) => `salmon_chaparral/${s}`)
      .join(',');
    return `https://mcp.apify.com/?tools=${tools}`;
  }
  const server = SERVERS[slug];
  if (!server) {
    throw new Error(`Unknown server "${slug}". Valid slugs: ${Object.keys(SERVERS).join(', ')}, all`);
  }
  return direct ? server.standbyUrl : server.oauthUrl;
}

export function extractJsonRpcMessages(bodyText, contentType = '') {
  const trimmed = bodyText.trim();
  if (!trimmed) return [];
  if (contentType.includes('text/event-stream') || trimmed.startsWith('event:') || trimmed.startsWith('data:')) {
    const messages = [];
    for (const line of trimmed.split(/\r?\n/)) {
      if (line.startsWith('data:')) {
        const data = line.slice(5).trim();
        if (data && data !== '[DONE]') {
          messages.push(data);
        }
      }
    }
    return messages;
  }
  return [trimmed];
}

export function formatClientConfig(client, slug) {
  const url = resolveEndpoint(slug);
  const name = slug === 'all' ? 'apify-web-intel' : slug;
  switch (client) {
    case 'claude':
      return `claude mcp add --transport http ${name} "${url}"`;
    case 'cursor':
      return JSON.stringify(
        {
          mcpServers: {
            [name]: {
              url,
              headers: { Authorization: 'Bearer YOUR_APIFY_TOKEN' },
            },
          },
        },
        null,
        2,
      );
    case 'vscode':
      return JSON.stringify(
        {
          inputs: [
            {
              id: 'apify_token',
              type: 'promptString',
              description: 'Apify API Token',
              password: true,
            },
          ],
          servers: {
            [name]: {
              type: 'http',
              url,
              headers: { Authorization: 'Bearer ${input:apify_token}' },
            },
          },
        },
        null,
        2,
      );
    case 'windsurf':
      return JSON.stringify(
        {
          mcpServers: {
            [name]: {
              serverUrl: url,
              headers: { Authorization: 'Bearer YOUR_APIFY_TOKEN' },
            },
          },
        },
        null,
        2,
      );
    case 'cline':
      return JSON.stringify(
        {
          mcpServers: {
            [name]: {
              type: 'streamableHttp',
              url,
              headers: { Authorization: 'Bearer YOUR_APIFY_TOKEN' },
            },
          },
        },
        null,
        2,
      );
    default:
      throw new Error(`Unsupported client "${client}". Use: claude, cursor, vscode, windsurf, cline`);
  }
}

export async function forwardJsonRpc(endpoint, token, rawLine, sessionId, fetchImpl = fetch) {
  const headers = {
    'Content-Type': 'application/json',
    Accept: 'application/json, text/event-stream',
    Authorization: `Bearer ${token}`,
  };
  if (sessionId) {
    headers['Mcp-Session-Id'] = sessionId;
  }

  const res = await fetchImpl(endpoint, {
    method: 'POST',
    headers,
    body: rawLine,
  });

  const nextSessionId = res.headers.get('mcp-session-id') || sessionId;
  const contentType = res.headers.get('content-type') || '';
  const bodyText = await res.text();

  if (!res.ok) {
    let parsedId = null;
    try {
      parsedId = JSON.parse(rawLine)?.id ?? null;
    } catch {}
    return {
      sessionId: nextSessionId,
      messages: [
        JSON.stringify({
          jsonrpc: '2.0',
          id: parsedId,
          error: {
            code: -32000,
            message: `Remote MCP HTTP ${res.status}: ${bodyText.slice(0, 300)}`,
          },
        }),
      ],
    };
  }

  return {
    sessionId: nextSessionId,
    messages: extractJsonRpcMessages(bodyText, contentType),
  };
}

function printHelp() {
  const lines = [
    'apify-mcp-servers — stdio <-> Streamable HTTP MCP bridge for salmon_chaparral Apify MCP servers',
    '',
    'Usage:',
    '  apify-mcp-servers --list',
    '  apify-mcp-servers --config <claude|cursor|vscode|windsurf|cline> [slug|all]',
    '  APIFY_TOKEN=<token> apify-mcp-servers <slug|all> [--direct]',
    '',
    'Available server slugs:',
    ...Object.entries(SERVERS).map(([slug, info]) => `  ${slug.padEnd(30)} ${info.title}`),
    '  all                            All 10 servers bundled on mcp.apify.com',
  ];
  process.stdout.write(`${lines.join('\n')}\n`);
}

async function runBridge(slug, { direct = false } = {}) {
  const token = process.env.APIFY_TOKEN || process.env.APIFY_API_TOKEN;
  if (!token) {
    process.stderr.write(
      'Missing APIFY_TOKEN environment variable. Create one at https://console.apify.com/settings/integrations\n',
    );
    process.exit(1);
  }
  const endpoint = resolveEndpoint(slug, { direct });
  let sessionId = null;

  const rl = createInterface({ input: process.stdin, crlfDelay: Infinity });
  for await (const line of rl) {
    const trimmed = line.trim();
    if (!trimmed) continue;
    try {
      const result = await forwardJsonRpc(endpoint, token, trimmed, sessionId);
      sessionId = result.sessionId;
      for (const msg of result.messages) {
        process.stdout.write(`${msg}\n`);
      }
    } catch (err) {
      let parsedId = null;
      try {
        parsedId = JSON.parse(trimmed)?.id ?? null;
      } catch {}
      process.stdout.write(
        `${JSON.stringify({
          jsonrpc: '2.0',
          id: parsedId,
          error: {
            code: -32603,
            message: err instanceof Error ? err.message : String(err),
          },
        })}\n`,
      );
    }
  }
}

async function main(argv = process.argv.slice(2)) {
  if (argv.length === 0 || argv.includes('--help') || argv.includes('-h')) {
    printHelp();
    return;
  }
  if (argv.includes('--list')) {
    process.stdout.write(`${JSON.stringify(SERVERS, null, 2)}\n`);
    return;
  }
  const cfgIdx = argv.indexOf('--config');
  if (cfgIdx !== -1) {
    const client = argv[cfgIdx + 1];
    const slug = argv[cfgIdx + 2] || 'ats-career-jobs-mcp';
    process.stdout.write(`${formatClientConfig(client, slug)}\n`);
    return;
  }
  const direct = argv.includes('--direct');
  const slug = argv.find((a) => !a.startsWith('-')) || 'all';
  await runBridge(slug, { direct });
}

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  main().catch((err) => {
    process.stderr.write(`${err instanceof Error ? err.message : String(err)}\n`);
    process.exit(1);
  });
}
