#!/usr/bin/env node
/**
 * Zero-dependency live health & link verifier for CraftCamp1/apify-mcp-servers.
 * Verifies:
 *   1. All GitHub Pages URLs in docs/sitemap.xml + robots.txt
 *   2. All Apify Store & SEO Task URLs in docs/llms.txt
 *   3. All Glama connector pages & score badges for SERVERS in bin/apify-mcp.mjs (10)
 *   4. All Official MCP Registry entries for ALL_REGISTRY_SLUGS in bin/apify-mcp.mjs (15/15, RUN-mode mcp.apify.com)
 */
import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { ALL_REGISTRY_SLUGS, SERVERS } from '../bin/apify-mcp.mjs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const CONCURRENCY = 6;
const TIMEOUT_MS = 15000;

async function checkUrl(url, label) {
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), TIMEOUT_MS);
  try {
    const res = await fetch(url, {
      method: 'GET',
      redirect: 'follow',
      headers: { 'User-Agent': 'apify-mcp-servers-link-check/1.0' },
      signal: ctrl.signal,
    });
    const ok = res.status >= 200 && res.status < 300;
    return { url, label, status: res.status, ok };
  } catch (err) {
    return { url, label, status: 0, ok: false, error: err instanceof Error ? err.message : String(err) };
  } finally {
    clearTimeout(timer);
  }
}

async function runPool(tasks) {
  const results = new Array(tasks.length);
  let cursor = 0;
  async function worker() {
    while (cursor < tasks.length) {
      const idx = cursor++;
      results[idx] = await checkUrl(tasks[idx].url, tasks[idx].label);
    }
  }
  await Promise.all(Array.from({ length: Math.min(CONCURRENCY, tasks.length) }, worker));
  return results;
}

async function main() {
  const sitemapXml = readFileSync(join(ROOT, 'docs', 'sitemap.xml'), 'utf8');
  const llmsTxt = readFileSync(join(ROOT, 'docs', 'llms.txt'), 'utf8');

  const pageUrls = [...sitemapXml.matchAll(/<loc>(https:\/\/[^<]+)<\/loc>/g)].map((m) => m[1]);
  pageUrls.push('https://craftcamp1.github.io/apify-mcp-servers/robots.txt');
  const uniquePages = [...new Set(pageUrls)];

  const taskUrls = [...new Set([...llmsTxt.matchAll(/https:\/\/apify\.com\/salmon_chaparral\/[a-z0-9-]+\/examples\/[a-z0-9-]+/g)].map((m) => m[0]))];

  const slugs = Object.keys(SERVERS);
  const glamaUrls = slugs.flatMap((s) => [
    { url: `https://glama.ai/mcp/connectors/io.github.CraftCamp1/${s}`, label: 'glama-page' },
    { url: `https://glama.ai/mcp/connectors/io.github.CraftCamp1/${s}/badges/score.svg`, label: 'glama-badge' },
  ]);

  const queue = [
    ...uniquePages.map((url) => ({ url, label: 'pages' })),
    ...taskUrls.map((url) => ({ url, label: 'apify-task' })),
    ...glamaUrls,
  ];

  const results = await runPool(queue);

  // Verify Official MCP Registry for all 15 public Actors (paginate through all version rows via nextCursor)
  const latestByName = new Map();
  let cursor = null;
  for (let page = 0; page < 20; page++) {
    const regUrl = new URL('https://registry.modelcontextprotocol.io/v0/servers');
    regUrl.searchParams.set('search', 'CraftCamp1');
    regUrl.searchParams.set('limit', '100');
    if (cursor) regUrl.searchParams.set('cursor', cursor);
    const regRes = await fetch(regUrl.toString(), {
      headers: { 'User-Agent': 'apify-mcp-servers-link-check/1.0' },
    });
    if (!regRes.ok) {
      throw new Error(`Official MCP Registry returned HTTP ${regRes.status}`);
    }
    const regJson = await regRes.json();
    for (const item of regJson.servers || []) {
      if (item?._meta?.['io.modelcontextprotocol.registry/official']?.isLatest) {
        const srv = item.server || item;
        latestByName.set(srv.name, srv);
      }
    }
    cursor = regJson?.metadata?.nextCursor || null;
    if (!cursor) break;
  }
  const registryErrors = [];
  for (const slug of ALL_REGISTRY_SLUGS) {
    const name = `io.github.CraftCamp1/${slug}`;
    const expectedRemote = `https://mcp.apify.com/?tools=salmon_chaparral/${slug}`;
    const live = latestByName.get(name);
    if (!live) {
      registryErrors.push(`missing ${name}`);
      continue;
    }
    const remotes = (live.remotes || []).map((r) => r.url);
    if (remotes.length !== 1 || remotes[0] !== expectedRemote) {
      registryErrors.push(`${name}: remotes=${JSON.stringify(remotes)} != [${expectedRemote}]`);
    }
  }

  const byLabel = {};
  const failures = [];
  for (const r of results) {
    byLabel[r.label] = byLabel[r.label] || { ok: 0, fail: 0 };
    if (r.ok) {
      byLabel[r.label].ok += 1;
    } else {
      byLabel[r.label].fail += 1;
      failures.push(r);
    }
  }

  console.log('=== Live Link & Registry Verification ===');
  for (const [label, counts] of Object.entries(byLabel)) {
    console.log(`  ${label.padEnd(14)} ${counts.ok}/${counts.ok + counts.fail} HTTP 200`);
  }
  console.log(
    `  mcp-registry   ${ALL_REGISTRY_SLUGS.length - registryErrors.length}/${ALL_REGISTRY_SLUGS.length} indexed (isLatest, RUN-mode mcp.apify.com)`,
  );

  if (failures.length > 0 || registryErrors.length > 0) {
    for (const f of failures) {
      console.error(`FAIL [${f.label}] ${f.status} ${f.url} ${f.error || ''}`);
    }
    for (const err of registryErrors) {
      console.error(`FAIL [mcp-registry] ${err}`);
    }
    process.exit(1);
  }

  console.log(`PASS: ${results.length} URLs + ${ALL_REGISTRY_SLUGS.length} registry entries verified (0 broken links).`);
}

main().catch((err) => {
  console.error(err instanceof Error ? err.message : String(err));
  process.exit(1);
});
