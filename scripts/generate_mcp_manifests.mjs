#!/usr/bin/env node
/**
 * Deterministic Official MCP Registry server.json generator for all 15 live
 * RUN-mode Apify actors under io.github.CraftCamp1/*.
 *
 * Usage:
 *   node scripts/generate_mcp_manifests.mjs --out-dir dist/mcp-registry [--only slug1,slug2]
 */
import { existsSync, lstatSync, mkdirSync, readFileSync, realpathSync, rmSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

export const SCHEMA_URL = 'https://static.modelcontextprotocol.io/schemas/2025-12-11/server.schema.json';
export const REPO_URL = 'https://github.com/CraftCamp1/apify-mcp-servers';
export const NAMESPACE = 'io.github.CraftCamp1';
export const APIFY_USER = 'salmon_chaparral';

export const REGISTRY_SERVERS = [
  // Live-10 Wave 1 (1.0.4: drop dead *.apify.actor/mcp remote, RUN-mode mcp.apify.com only)
  {
    slug: 'ats-career-jobs-mcp',
    wave: 'w1',
    version: '1.0.4',
    title: 'ATS Jobs Scraper & API — Greenhouse, Lever, Ashby & MCP',
    description: 'Scrape live jobs from Greenhouse, Lever, Ashby, Workable & SmartRecruiters via MCP. $0 start fee.',
  },
  {
    slug: 'domain-contact-tech-enricher',
    wave: 'w1',
    version: '1.0.4',
    title: 'Domain Enricher & Email Finder: Leads, DNS & Tech Stack',
    description: 'Scrape domain emails, phones, socials, DNS MX/SPF/DMARC hygiene & 70+ tech stacks. $0 start fee.',
  },
  {
    slug: 'shopify-store-intel',
    wave: 'w1',
    version: '1.0.4',
    title: 'Shopify Store Scraper: App Detector, Products & Emails (MCP)',
    description: 'Verify Shopify stores, detect 130+ apps & pixels, extract emails & product catalogs. $0 start.',
  },
  {
    slug: 'seo-llms-auditor',
    wave: 'w1',
    version: '1.0.4',
    title: 'llms.txt & AI Crawler Checker: GPTBot, ClaudeBot & SEO Audit',
    description: 'Check GPTBot/ClaudeBot robots.txt, llms.txt soft-404s, sitemaps, JSON-LD & SEO. $0 start fee.',
  },
  {
    slug: 'mobile-app-store-intel',
    wave: 'w1',
    version: '1.0.4',
    title: 'App Store Scraper & Google Play API: Reviews, Charts & ASO',
    description: 'Scrape iOS App Store & Google Play apps, top charts, ratings, ASO & reviews via MCP. $0 start.',
  },
  // Live-10 Wave 2 (1.0.3: drop dead *.apify.actor/mcp remote, RUN-mode mcp.apify.com only)
  {
    slug: 'news-rss-article-mcp',
    wave: 'w2',
    version: '1.0.3',
    title: 'Google News Scraper & RSS API: Feeds & Articles to Markdown',
    description: 'Search Google News & Hacker News, parse RSS/Atom feeds & extract Markdown articles. $0 start fee.',
  },
  {
    slug: 'prediction-markets-mcp',
    wave: 'w2',
    version: '1.0.3',
    title: 'Polymarket & Kalshi Odds, Orderbook & Arb Scraper (MCP)',
    description: 'Scrape Polymarket & Kalshi live odds, L2 orderbooks, spreads & top movers via MCP. $0 start fee.',
  },
  {
    slug: 'sec-edgar-filings-mcp',
    wave: 'w2',
    version: '1.0.3',
    title: 'SEC EDGAR Scraper: 10-K/10-Q, XBRL, Form 4 & Form D (MCP)',
    description: 'Query SEC EDGAR 10-K/10-Q/8-K filings, XBRL financials, Form 4 & Form D via MCP. $0 start fee.',
  },
  {
    slug: 'substack-podcast-intel',
    wave: 'w2',
    version: '1.0.3',
    title: 'Substack & Apple Podcasts Scraper: Posts, RSS & Emails (MCP)',
    description: 'Scrape Substack newsletters/posts & Apple Podcasts metadata, emails, charts & reviews. $0 start.',
  },
  {
    slug: 'extension-plugin-intel',
    wave: 'w2',
    version: '1.0.3',
    title: 'Chrome, Firefox, VS Code & WP Extension Scraper (MCP)',
    description: 'Scrape Chrome Web Store, Firefox AMO, VS Code & WordPress extensions & reviews via MCP. $0 start.',
  },
  // Wave-3 pure-HTTP RUN-mode actors (1.0.0: initial Official MCP Registry publication)
  {
    slug: 'youtube-transcript-scraper',
    wave: 'w3',
    version: '1.0.0',
    title: 'YouTube Transcript Scraper API: Subtitles, SRT & AI Markdown',
    description: 'Extract YouTube captions, timestamps, SRT subtitles & RAG Markdown chunks via MCP. $0 start fee.',
  },
  {
    slug: 'website-markdown-rag-crawler',
    wave: 'w3',
    version: '1.0.0',
    title: 'Website to Markdown Crawler: Docs, Sitemaps & LLM RAG',
    description: 'Crawl websites, docs, sitemaps & llms.txt into clean GFM Markdown & RAG chunks via MCP. $0 start.',
  },
  {
    slug: 'youtube-channel-video-scraper',
    wave: 'w3',
    version: '1.0.0',
    title: 'YouTube Channel Scraper: Videos, Playlists, Views & Stats',
    description: 'Scrape YouTube channels, @handles, playlists, views, likes & subscriber stats via MCP. $0 start.',
  },
  {
    slug: 'google-trends-fast-scraper',
    wave: 'w3',
    version: '1.0.0',
    title: 'Google Trends Scraper: Daily Trending Searches & Keywords',
    description: 'Scrape Google Trends daily searches, search volumes, autocomplete & HN/Wiki velocity. $0 start.',
  },
  {
    slug: 'keyword-autocomplete-scraper',
    wave: 'w3',
    version: '1.0.0',
    title: 'Keyword Autocomplete Scraper: Google, YouTube & Amazon SEO',
    description: 'Scrape keyword autocomplete from Google, YouTube, Bing, Amazon & DuckDuckGo via MCP. $0 start.',
  },
];

export function buildManifest(entry) {
  if (!entry.title || entry.title.length > 100) {
    throw new Error(`${entry.slug}: title length ${entry.title?.length ?? 0} exceeds 100`);
  }
  if (!entry.description || entry.description.length > 100) {
    throw new Error(`${entry.slug}: description length ${entry.description?.length ?? 0} exceeds 100`);
  }
  const remoteUrl = `https://mcp.apify.com/?tools=${APIFY_USER}/${entry.slug}`;
  return {
    $schema: SCHEMA_URL,
    name: `${NAMESPACE}/${entry.slug}`,
    title: entry.title,
    description: entry.description,
    repository: {
      url: REPO_URL,
      source: 'github',
    },
    websiteUrl: `https://apify.com/${APIFY_USER}/${entry.slug}`,
    version: entry.version,
    remotes: [
      {
        type: 'streamable-http',
        url: remoteUrl,
      },
    ],
  };
}

function parseArgs(argv) {
  let outDir = 'dist/mcp-registry';
  let only = [];
  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i];
    if (arg === '--out-dir') {
      outDir = argv[++i];
      if (!outDir || outDir.startsWith('--')) throw new Error('--out-dir requires a path');
    } else if (arg === '--only') {
      const raw = argv[++i] || '';
      only = raw
        .split(/[\s,]+/)
        .map((s) => s.trim())
        .filter(Boolean);
      if (!only.length) throw new Error('--only requires at least one slug');
    } else if (arg === '--help' || arg === '-h') {
      console.log('Usage: node scripts/generate_mcp_manifests.mjs --out-dir <dir> [--only slug1,slug2]');
      process.exit(0);
    } else {
      throw new Error(`Unknown argument: ${arg}`);
    }
  }
  return { outDir, only };
}

function main() {
  const { outDir, only } = parseArgs(process.argv.slice(2));
  const known = new Set(REGISTRY_SERVERS.map((s) => s.slug));
  const unknown = only.filter((s) => !known.has(s));
  if (unknown.length > 0) {
    throw new Error(`Unknown --only slug(s): ${unknown.join(', ')}`);
  }

  const targets = only.length > 0 ? REGISTRY_SERVERS.filter((s) => only.includes(s.slug)) : REGISTRY_SERVERS;
  const resolvedOut = resolve(outDir);
  mkdirSync(resolvedOut, { recursive: true });
  // Only replace files from the previous run, never the caller's entire directory.
  const indexPath = join(resolvedOut, 'manifest-index.json');
  if (lstatSync(indexPath, { throwIfNoEntry: false })?.isSymbolicLink()) {
    throw new Error('Refusing to overwrite a linked manifest index');
  }
  const previous = existsSync(indexPath) ? JSON.parse(readFileSync(indexPath, 'utf8')) : [];
  const generated = [];
  for (const { slug } of REGISTRY_SERVERS) {
    const dir = join(resolvedOut, slug);
    if (lstatSync(dir, { throwIfNoEntry: false })?.isSymbolicLink()) {
      throw new Error('Refusing to write through a symlink: ' + dir);
    }
    const file = join(dir, 'server.json');
    if (previous.some((row) => row.slug === slug)) generated.push(file);
    else if (existsSync(file)) throw new Error('Refusing to overwrite an untracked manifest: ' + file);
  }
  for (const file of generated) rmSync(file, { force: true });

  const index = [];
  for (const entry of targets) {
    const manifest = buildManifest(entry);
    const dir = join(resolvedOut, entry.slug);
    mkdirSync(dir, { recursive: true });
    const filePath = join(dir, 'server.json');
    writeFileSync(filePath, `${JSON.stringify(manifest, null, 2)}\n`, { flag: 'wx' });
    index.push({
      slug: entry.slug,
      name: manifest.name,
      version: manifest.version,
      remote: manifest.remotes[0].url,
      descLen: manifest.description.length,
      file: `${entry.slug}/server.json`,
    });
  }

  writeFileSync(indexPath, `${JSON.stringify(index, null, 2)}\n`, 'utf8');
  console.log(`Generated ${index.length} MCP Registry server.json manifests in ${resolvedOut}`);
  for (const row of index) {
    console.log(`  ${row.name}@${row.version} (desc=${row.descLen}c) -> ${row.remote}`);
  }
}

if (import.meta.main ?? (process.argv[1] && fileURLToPath(import.meta.url) === realpathSync(process.argv[1]))) {
  try {
    main();
  } catch (err) {
    console.error(err.message);
    process.exitCode = 1;
  }
}
