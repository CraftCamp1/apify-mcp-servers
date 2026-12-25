#!/usr/bin/env node
/**
 * Zero-dependency stdio <-> Streamable HTTP MCP bridge and config helper
 * for hosted salmon_chaparral Apify MCP servers.
 */
import { realpathSync } from 'node:fs';
import { createInterface } from 'node:readline';
import { fileURLToPath } from 'node:url';

export const SERVERS = {
  'ats-career-jobs-mcp': {
    title: 'ATS Jobs Scraper & API — Greenhouse, Lever, Ashby & Workable',
    categories: ['JOBS', 'LEAD_GENERATION', 'DEVELOPER_TOOLS'],
    description: 'Auto-detect ATS platforms and extract live open jobs across Greenhouse, Lever, Ashby, Workable, SmartRecruiters, Recruitee, and Teamtailor.',
    oauthUrl: 'https://mcp.apify.com/?tools=salmon_chaparral/ats-career-jobs-mcp',
    standbyUrl: 'https://salmon-chaparral--ats-career-jobs-mcp.apify.actor/mcp',
    storeUrl: 'https://apify.com/salmon_chaparral/ats-career-jobs-mcp',
    consoleUrl: 'https://console.apify.com/actors/aD85ep1wmsQuhOzfv/input',
    registryId: 'io.github.CraftCamp1/ats-career-jobs-mcp',
    glamaUrl: 'https://glama.ai/mcp/connectors/io.github.CraftCamp1/ats-career-jobs-mcp',
    tools: ['extract_company_jobs', 'detect_company_ats', 'search_jobs_across_companies'],
  },
  'domain-contact-tech-enricher': {
    title: 'Domain Enricher & Email Finder: Leads, DNS & Tech Stack',
    categories: ['LEAD_GENERATION', 'SEO_TOOLS', 'MARKETING'],
    description: 'Extract emails, phones, social links, DNS/MX/SPF/DMARC email hygiene, and 70+ website tech-stack signatures.',
    oauthUrl: 'https://mcp.apify.com/?tools=salmon_chaparral/domain-contact-tech-enricher',
    standbyUrl: 'https://salmon-chaparral--domain-contact-tech-enricher.apify.actor/mcp',
    storeUrl: 'https://apify.com/salmon_chaparral/domain-contact-tech-enricher',
    consoleUrl: 'https://console.apify.com/actors/ueoAuiJgX2e8HRrfR/input',
    registryId: 'io.github.CraftCamp1/domain-contact-tech-enricher',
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
    registryId: 'io.github.CraftCamp1/shopify-store-intel',
    glamaUrl: 'https://glama.ai/mcp/connectors/io.github.CraftCamp1/shopify-store-intel',
    tools: ['profile_shopify_store', 'detect_shopify_apps', 'extract_shopify_products'],
  },
  'seo-llms-auditor': {
    title: 'llms.txt & AI Crawler Checker: GPTBot, ClaudeBot & SEO Audit',
    categories: ['SEO_TOOLS', 'AI', 'DEVELOPER_TOOLS'],
    description: 'Audit page technical SEO, XML/gzip sitemaps, robots.txt AI crawler rules, and llms.txt / llms-full.txt readiness.',
    oauthUrl: 'https://mcp.apify.com/?tools=salmon_chaparral/seo-llms-auditor',
    standbyUrl: 'https://salmon-chaparral--seo-llms-auditor.apify.actor/mcp',
    storeUrl: 'https://apify.com/salmon_chaparral/seo-llms-auditor',
    consoleUrl: 'https://console.apify.com/actors/W564ZQxxanExzD14D/input',
    registryId: 'io.github.CraftCamp1/seo-llms-auditor',
    glamaUrl: 'https://glama.ai/mcp/connectors/io.github.CraftCamp1/seo-llms-auditor',
    tools: ['audit_page_seo', 'audit_ai_readiness', 'extract_sitemap_urls'],
  },
  'mobile-app-store-intel': {
    title: 'App Store Scraper & Google Play API: Reviews, Charts & ASO',
    categories: ['ECOMMERCE', 'DEVELOPER_TOOLS', 'SEO_TOOLS'],
    description: 'Search Apple App Store and Google Play, fetch app profiles, extract filtered reviews, and pull top country charts.',
    oauthUrl: 'https://mcp.apify.com/?tools=salmon_chaparral/mobile-app-store-intel',
    standbyUrl: 'https://salmon-chaparral--mobile-app-store-intel.apify.actor/mcp',
    storeUrl: 'https://apify.com/salmon_chaparral/mobile-app-store-intel',
    consoleUrl: 'https://console.apify.com/actors/Btx9uMGL3PJlYNTKj/input',
    registryId: 'io.github.CraftCamp1/mobile-app-store-intel',
    glamaUrl: 'https://glama.ai/mcp/connectors/io.github.CraftCamp1/mobile-app-store-intel',
    tools: ['search_mobile_apps', 'get_app_profile', 'get_app_reviews', 'get_app_store_charts'],
  },
  'news-rss-article-mcp': {
    title: 'Google News Scraper & RSS API: Feeds & Articles to Markdown',
    categories: ['NEWS', 'SEO_TOOLS', 'AUTOMATION'],
    description: 'Search Google News RSS and Hacker News, aggregate RSS/Atom/JSON feeds, and extract clean Markdown articles.',
    oauthUrl: 'https://mcp.apify.com/?tools=salmon_chaparral/news-rss-article-mcp',
    standbyUrl: 'https://salmon-chaparral--news-rss-article-mcp.apify.actor/mcp',
    storeUrl: 'https://apify.com/salmon_chaparral/news-rss-article-mcp',
    consoleUrl: 'https://console.apify.com/actors/oBbjL4OeFidiDIYZQ/input',
    registryId: 'io.github.CraftCamp1/news-rss-article-mcp',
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
    registryId: 'io.github.CraftCamp1/prediction-markets-mcp',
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
    registryId: 'io.github.CraftCamp1/sec-edgar-filings-mcp',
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
    registryId: 'io.github.CraftCamp1/substack-podcast-intel',
    glamaUrl: 'https://glama.ai/mcp/connectors/io.github.CraftCamp1/substack-podcast-intel',
    tools: ['search_substack_publications', 'get_substack_posts', 'search_podcasts_with_contacts', 'get_podcast_reviews_and_charts'],
  },
  'extension-plugin-intel': {
    title: 'Chrome Web Store Scraper: Extensions, Firefox, VS Code & WP',
    categories: ['DEVELOPER_TOOLS', 'AUTOMATION', 'ECOMMERCE'],
    description: 'Search and profile extensions/plugins across Chrome Web Store, Firefox AMO, VS Code Marketplace, and WordPress.org with reviews and niche scores.',
    oauthUrl: 'https://mcp.apify.com/?tools=salmon_chaparral/extension-plugin-intel',
    standbyUrl: 'https://salmon-chaparral--extension-plugin-intel.apify.actor/mcp',
    storeUrl: 'https://apify.com/salmon_chaparral/extension-plugin-intel',
    consoleUrl: 'https://console.apify.com/actors/lqy7ad8dPDMPsAHWm/input',
    registryId: 'io.github.CraftCamp1/extension-plugin-intel',
    glamaUrl: 'https://glama.ai/mcp/connectors/io.github.CraftCamp1/extension-plugin-intel',
    tools: ['search_extensions_plugins', 'get_extension_details', 'get_extension_reviews', 'compare_niche_opportunities'],
  },
};

export const RUN_ACTORS = {
  'youtube-transcript-scraper': {
    actorId: 'CAXlffv2WMpuUDgdM',
    title: 'YouTube Transcript Scraper API: Subtitles, SRT & AI Markdown',
    categories: ['VIDEOS', 'AI', 'DEVELOPER_TOOLS'],
    mode: 'run',
    usesStandbyMode: false,
    pricing: '$0 start fee · from $1.00/1K transcripts ($2.00/1K Free → $1.00/1K Gold+; $0.002–$0.001/transcript)',
    description: "YouTube transcript scraper for manual or auto-generated captions, timestamped segments, SRT subtitles & RAG Markdown chunks from video URLs, Shorts & IDs — no YouTube API key or browser. Export JSON, CSV or SRT. $0 start, from $1/1K transcripts ($2 → $1/1K tiered PPE); failed videos never charged.",
    oauthUrl: 'https://mcp.apify.com/?tools=salmon_chaparral/youtube-transcript-scraper',
    registryId: 'io.github.CraftCamp1/youtube-transcript-scraper',
    storeUrl: 'https://apify.com/salmon_chaparral/youtube-transcript-scraper',
    consoleUrl: 'https://console.apify.com/actors/CAXlffv2WMpuUDgdM/input',
    runSyncUrl: 'https://api.apify.com/v2/acts/salmon_chaparral~youtube-transcript-scraper/run-sync-get-dataset-items',
    docsUrl: 'https://craftcamp1.github.io/apify-mcp-servers/actors/youtube-transcript-scraper.html',
    tasks: [
      {
        name: 'youtube-video-transcript-rag-markdown',
        title: 'YouTube Transcript to Clean AI Markdown & RAG Chunks API',
        url: 'https://apify.com/salmon_chaparral/youtube-transcript-scraper/examples/youtube-video-transcript-rag-markdown',
      },
      {
        name: 'youtube-bulk-srt-subtitles-extractor',
        title: 'Bulk YouTube SRT Subtitles & Timed Captions Scraper API',
        url: 'https://apify.com/salmon_chaparral/youtube-transcript-scraper/examples/youtube-bulk-srt-subtitles-extractor',
      },
    ],
  },
  'website-markdown-rag-crawler': {
    actorId: '7IAeONVOMutndReP6',
    title: 'Website to Markdown Crawler: Docs, Sitemaps & LLM RAG',
    categories: ['AI', 'DEVELOPER_TOOLS', 'AUTOMATION'],
    mode: 'run',
    usesStandbyMode: false,
    pricing: '$0 start fee · from $0.50/1K pages ($1.00/1K Free → $0.50/1K Gold+; $0.001–$0.0005/page)',
    description: "Website to Markdown crawler & Website Content Crawler: crawl websites, docs, llms.txt & sitemap.xml into clean text, GitHub-Flavored Markdown, metadata & RAG chunks for LLMs and vector databases — no browser or API key. Export JSON/CSV. $0 start, from $0.50/1K pages ($1 → $0.50/1K tiered PPE); failed pages free.",
    oauthUrl: 'https://mcp.apify.com/?tools=salmon_chaparral/website-markdown-rag-crawler',
    registryId: 'io.github.CraftCamp1/website-markdown-rag-crawler',
    storeUrl: 'https://apify.com/salmon_chaparral/website-markdown-rag-crawler',
    consoleUrl: 'https://console.apify.com/actors/7IAeONVOMutndReP6/input',
    runSyncUrl: 'https://api.apify.com/v2/acts/salmon_chaparral~website-markdown-rag-crawler/run-sync-get-dataset-items',
    docsUrl: 'https://craftcamp1.github.io/apify-mcp-servers/actors/website-markdown-rag-crawler.html',
    tasks: [
      {
        name: 'docs-llms-txt-to-rag-markdown-chunks',
        title: 'Docs & llms.txt to Clean Markdown & LLM RAG Chunker API',
        url: 'https://apify.com/salmon_chaparral/website-markdown-rag-crawler/examples/docs-llms-txt-to-rag-markdown-chunks',
      },
      {
        name: 'sitemap-xml-website-to-markdown-crawler',
        title: 'Sitemap.xml Website to Clean GFM Markdown Crawler API',
        url: 'https://apify.com/salmon_chaparral/website-markdown-rag-crawler/examples/sitemap-xml-website-to-markdown-crawler',
      },
      {
        name: 'bulk-webpages-to-llm-markdown-extractor',
        title: 'Bulk Webpage URLs to Clean LLM Markdown & Metadata API',
        url: 'https://apify.com/salmon_chaparral/website-markdown-rag-crawler/examples/bulk-webpages-to-llm-markdown-extractor',
      },
    ],
  },
  'youtube-channel-video-scraper': {
    actorId: 'kzc9EpOcsagyOVL92',
    title: 'YouTube Channel Scraper: Videos, Playlists, Views & Stats',
    categories: ['SOCIAL_MEDIA', 'VIDEOS', 'LEAD_GENERATION'],
    mode: 'run',
    usesStandbyMode: false,
    pricing: '$0 start fee · from $0.25/1K videos ($0.50/1K Free → $0.25/1K Gold+; $0.0005–$0.00025/video)',
    description: "YouTube Channel Scraper for channels, @handles, playlists & videos — no YouTube API key, login or browser. Extract subscriber counts, channel profiles, video titles, views, likes, durations, publish dates & thumbnails. Export JSON/CSV via API. $0 start, from $0.25/1K videos ($0.50 → $0.25/1K tiered PPE).",
    oauthUrl: 'https://mcp.apify.com/?tools=salmon_chaparral/youtube-channel-video-scraper',
    registryId: 'io.github.CraftCamp1/youtube-channel-video-scraper',
    storeUrl: 'https://apify.com/salmon_chaparral/youtube-channel-video-scraper',
    consoleUrl: 'https://console.apify.com/actors/kzc9EpOcsagyOVL92/input',
    runSyncUrl: 'https://api.apify.com/v2/acts/salmon_chaparral~youtube-channel-video-scraper/run-sync-get-dataset-items',
    docsUrl: 'https://craftcamp1.github.io/apify-mcp-servers/actors/youtube-channel-video-scraper.html',
    tasks: [
      {
        name: 'youtube-channel-latest-videos-monitor',
        title: 'YouTube Channel Latest Videos, Views & Likes Scraper API',
        url: 'https://apify.com/salmon_chaparral/youtube-channel-video-scraper/examples/youtube-channel-latest-videos-monitor',
      },
      {
        name: 'youtube-playlist-videos-metadata-extractor',
        title: 'YouTube Playlist Video URLs, Views & Duration Scraper',
        url: 'https://apify.com/salmon_chaparral/youtube-channel-video-scraper/examples/youtube-playlist-videos-metadata-extractor',
      },
      {
        name: 'youtube-bulk-video-stats-metadata-api',
        title: 'Bulk YouTube Video Metadata, Views & Duration Scraper',
        url: 'https://apify.com/salmon_chaparral/youtube-channel-video-scraper/examples/youtube-bulk-video-stats-metadata-api',
      },
    ],
  },
  'google-trends-fast-scraper': {
    actorId: '6OEAOwIJVmIgVJnsk',
    title: 'Google Trends Scraper: Daily Trending Searches & Keywords',
    categories: ['SEO_TOOLS', 'NEWS', 'MARKETING'],
    mode: 'run',
    usesStandbyMode: false,
    pricing: '$0 start fee · from $0.60/1K records ($1.00/1K Free → $0.60/1K Gold+; $0.001–$0.0006/record)',
    description: "Google Trends scraper for daily trending searches, search traffic volumes & linked news across any country, plus Knowledge Graph autocomplete topics, Hacker News & Wikipedia velocity — no browser or API key. Export JSON/CSV via API. $0 start, from $0.60/1K records ($1 → $0.60/1K tiered PPE); errors free.",
    oauthUrl: 'https://mcp.apify.com/?tools=salmon_chaparral/google-trends-fast-scraper',
    registryId: 'io.github.CraftCamp1/google-trends-fast-scraper',
    storeUrl: 'https://apify.com/salmon_chaparral/google-trends-fast-scraper',
    consoleUrl: 'https://console.apify.com/actors/6OEAOwIJVmIgVJnsk/input',
    runSyncUrl: 'https://api.apify.com/v2/acts/salmon_chaparral~google-trends-fast-scraper/run-sync-get-dataset-items',
    docsUrl: 'https://craftcamp1.github.io/apify-mcp-servers/actors/google-trends-fast-scraper.html',
    tasks: [
      {
        name: 'google-trends-us-daily-trending-searches',
        title: 'Google Trends US Daily Trending Searches & News JSON API',
        url: 'https://apify.com/salmon_chaparral/google-trends-fast-scraper/examples/google-trends-us-daily-trending-searches',
      },
      {
        name: 'google-trends-multi-country-global-tracker',
        title: 'Multi-Country Google Trends Daily Searches API (US/UK/DE)',
        url: 'https://apify.com/salmon_chaparral/google-trends-fast-scraper/examples/google-trends-multi-country-global-tracker',
      },
      {
        name: 'keyword-autocomplete-hn-wikipedia-velocity',
        title: 'Keyword Velocity API: Google Autocomplete, HN & Wikipedia',
        url: 'https://apify.com/salmon_chaparral/google-trends-fast-scraper/examples/keyword-autocomplete-hn-wikipedia-velocity',
      },
    ],
  },
  'keyword-autocomplete-scraper': {
    actorId: 'NINMXuG3irrGyiGyq',
    title: 'Keyword Autocomplete Scraper: Google, YouTube & Amazon SEO',
    categories: ['SEO_TOOLS', 'MARKETING', 'ECOMMERCE'],
    mode: 'run',
    usesStandbyMode: false,
    pricing: '$0 start fee · from $0.30/1K suggestions ($0.50/1K Free → $0.30/1K Gold+; $0.0005–$0.0003/suggestion)',
    description: "Keyword autocomplete scraper (Google Suggest) for SEO keyword research across Google, YouTube, Bing, Amazon & DuckDuckGo in any country/language — no API key or browser. Deduplicated long-tail, A-Z & question keywords with intent tags. Export JSON/CSV. $0 start, from $0.30/1K suggestions ($0.50 → $0.30/1K tiered PPE).",
    oauthUrl: 'https://mcp.apify.com/?tools=salmon_chaparral/keyword-autocomplete-scraper',
    registryId: 'io.github.CraftCamp1/keyword-autocomplete-scraper',
    storeUrl: 'https://apify.com/salmon_chaparral/keyword-autocomplete-scraper',
    consoleUrl: 'https://console.apify.com/actors/NINMXuG3irrGyiGyq/input',
    runSyncUrl: 'https://api.apify.com/v2/acts/salmon_chaparral~keyword-autocomplete-scraper/run-sync-get-dataset-items',
    docsUrl: 'https://craftcamp1.github.io/apify-mcp-servers/actors/keyword-autocomplete-scraper.html',
    tasks: [
      {
        name: 'multi-engine-seo-keyword-suggestions-api',
        title: 'Multi-Engine SEO Keyword Autocomplete API (Google/Bing)',
        url: 'https://apify.com/salmon_chaparral/keyword-autocomplete-scraper/examples/multi-engine-seo-keyword-suggestions-api',
      },
      {
        name: 'google-youtube-questions-comparison-keywords',
        title: 'Google & YouTube Question & Comparison Keywords Scraper',
        url: 'https://apify.com/salmon_chaparral/keyword-autocomplete-scraper/examples/google-youtube-questions-comparison-keywords',
      },
      {
        name: 'amazon-ecommerce-az-longtail-keywords-scraper',
        title: 'Amazon & Google A-Z Long-Tail Buyer Keywords Scraper API',
        url: 'https://apify.com/salmon_chaparral/keyword-autocomplete-scraper/examples/amazon-ecommerce-az-longtail-keywords-scraper',
      },
    ],
  },
};

export const ALL_REGISTRY_SLUGS = [...Object.keys(SERVERS), ...Object.keys(RUN_ACTORS)];

export function resolveEndpoint(slug, { direct = false } = {}) {
  if (slug === 'all') {
    const tools = ALL_REGISTRY_SLUGS
      .map((s) => `salmon_chaparral/${s}`)
      .join(',');
    return `https://mcp.apify.com/?tools=${tools}`;
  }
  if (!ALL_REGISTRY_SLUGS.includes(slug)) {
    throw new Error(`Unknown server "${slug}". Valid slugs: ${ALL_REGISTRY_SLUGS.join(', ')}, all`);
  }
  const server = SERVERS[slug] || RUN_ACTORS[slug];
  return direct && server.standbyUrl ? server.standbyUrl : server.oauthUrl;
}

function isEventStream(contentType) {
  return /^text\/event-stream\s*(?:;|$)/i.test(contentType);
}

function createSseParser() {
  let partial = '';
  let trailingCR = false;
  let dataLines = [];
  return (chunk) => {
    // CRLF may span two chunks. A lone CR also terminates a line.
    if (trailingCR && chunk.startsWith('\n')) chunk = chunk.slice(1);
    trailingCR = chunk.endsWith('\r');
    const lines = chunk.split(/\r\n|[\r\n]/);
    lines[0] = partial + lines[0];
    partial = lines.pop();
    const messages = [];
    for (const line of lines) {
      if (line === '') {
        const data = dataLines.join('\n').trim();
        if (data && data !== '[DONE]') messages.push(data);
        dataLines = [];
      } else if (line === 'data' || line.startsWith('data:')) {
        dataLines.push(line.slice(5).replace(/^ /, ''));
      }
    }
    return messages;
  };
}

export function extractJsonRpcMessages(bodyText, contentType = '') {
  const trimmed = bodyText.trim();
  if (!trimmed) return [];
  if (isEventStream(contentType) || /^(?:event|data|id|retry)?:/.test(trimmed)) {
    return createSseParser()(trimmed + '\n\n');
  }
  return [trimmed];
}

async function* responseMessages(res) {
  if (!res.body || !isEventStream(res.headers.get('content-type'))) {
    yield* extractJsonRpcMessages(await res.text());
    return;
  }
  const parse = createSseParser();
  const decoder = new TextDecoder();
  for await (const chunk of res.body) {
    yield* parse(decoder.decode(chunk, { stream: true }));
  }
  yield* parse(decoder.decode() + '\n\n');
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

export async function forwardJsonRpc(endpoint, token, rawLine, sessionId, fetchImpl = fetch, options = {}) {
  const messages = [];
  const send = options.onMessage ?? ((line) => messages.push(line));
  const result = { sessionId, messages };
  function fail(id, code, message) {
    send(JSON.stringify({ jsonrpc: '2.0', id, error: { code, message } }));
    return result;
  }

  let request;
  try {
    request = JSON.parse(rawLine);
  } catch {
    return fail(null, -32700, 'Parse error');
  }
  const hasId = typeof request?.id === 'string' || Number.isInteger(request?.id);
  const hasMethod = typeof request?.method === 'string';
  const isResponse = hasId && (request.result !== undefined || request.error !== undefined);
  if (request?.jsonrpc !== '2.0' || (request.id !== undefined && !hasId) || (!hasMethod && !isResponse)) {
    return fail(null, -32600, 'Invalid Request');
  }
  const expectsReply = hasId && hasMethod;
  const headers = {
    'Content-Type': 'application/json',
    Accept: 'application/json, text/event-stream',
    Authorization: `Bearer ${token}`,
  };
  if (sessionId) headers['Mcp-Session-Id'] = sessionId;
  if (options.protocolVersion) headers['MCP-Protocol-Version'] = options.protocolVersion;

  try {
    const res = await fetchImpl(endpoint, { method: 'POST', headers, body: rawLine });
    // Notifications and client responses have no JSON-RPC reply, even on HTTP failure.
    if (!expectsReply) {
      await res.body?.cancel();
      return result;
    }
    if (!res.ok) {
      const decoder = new TextDecoder();
      let detail = '';
      for await (const chunk of res.body ?? []) {
        detail += decoder.decode(chunk, { stream: true });
        if (detail.length >= 300) break;
      }
      return fail(request.id, -32000, `Remote MCP HTTP ${res.status}: ${(detail + decoder.decode()).slice(0, 300)}`);
    }

    for await (const data of responseMessages(res)) {
      let message;
      try {
        message = JSON.parse(data);
      } catch {
        return fail(request.id, -32000, 'Invalid JSON from remote MCP server');
      }
      if (message?.jsonrpc !== '2.0') return fail(request.id, -32000, 'Invalid remote JSON-RPC message');
      // Remove formatting newlines without reserializing large JSON numbers.
      const line = data.replace(/[\r\n]/g, ' ');
      if (typeof message.method === 'string') {
        send(line);
        continue;
      }
      if (message.id !== request.id || !('result' in message || 'error' in message)) {
        return fail(request.id, -32000, 'Unexpected remote JSON-RPC response');
      }
      result.sessionId = res.headers.get('mcp-session-id') || sessionId;
      if (request.method === 'initialize' && typeof message.result?.protocolVersion === 'string') {
        result.protocolVersion = message.result.protocolVersion;
      }
      // Returning closes the iterator and cancels any remaining SSE body.
      send(line);
      return result;
    }
    return fail(request.id, -32000, 'Remote MCP server closed without a response');
  } catch (err) {
    if (!expectsReply) return result;
    return fail(request.id, -32603, err instanceof Error ? err.message : String(err));
  }
}

function printHelp() {
  const lines = [
    'apify-mcp-servers — stdio <-> Streamable HTTP MCP bridge for salmon_chaparral Apify MCP servers',
    '',
    'Usage:',
    '  apify-mcp-servers --list',
    '  apify-mcp-servers --list-actors',
    '  apify-mcp-servers --config <claude|cursor|vscode|windsurf|cline> [slug|all]',
    '  APIFY_TOKEN=<token> apify-mcp-servers <slug|all> [--direct]',
    '',
    'Available MCP server slugs (Streamable HTTP MCP via mcp.apify.com, 15/15 Official MCP Registry):',
    ...Object.entries(SERVERS).map(([slug, info]) => `  ${slug.padEnd(30)} ${info.title}`),
    '',
    'Pure-HTTP Apify Store RUN scrapers (REST API, Saved Tasks & Hosted MCP via mcp.apify.com):',
    ...Object.entries(RUN_ACTORS).map(([slug, info]) => `  ${slug.padEnd(30)} ${info.title}`),
    '  all                            All 15 Official MCP Registry actors bundled on mcp.apify.com',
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
  let protocolVersion;

  const rl = createInterface({ input: process.stdin, crlfDelay: Infinity });
  for await (const line of rl) {
    const trimmed = line.trim();
    if (!trimmed) continue;
    const result = await forwardJsonRpc(endpoint, token, trimmed, sessionId, fetch, {
      protocolVersion,
      onMessage: (msg) => process.stdout.write(`${msg}\n`),
    });
    sessionId = result.sessionId;
    protocolVersion = result.protocolVersion ?? protocolVersion;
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
  if (argv.includes('--list-actors')) {
    process.stdout.write(`${JSON.stringify(RUN_ACTORS, null, 2)}\n`);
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

if (import.meta.main ?? (process.argv[1] && fileURLToPath(import.meta.url) === realpathSync(process.argv[1]))) {
  main().catch((err) => {
    process.stderr.write(`${err instanceof Error ? err.message : String(err)}\n`);
    process.exit(1);
  });
}
