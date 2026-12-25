import assert from 'node:assert/strict';
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';
import test from 'node:test';
import {
  ALL_REGISTRY_SLUGS,
  RUN_ACTORS,
  SERVERS,
  extractJsonRpcMessages,
  formatClientConfig,
  forwardJsonRpc,
  resolveEndpoint,
} from '../bin/apify-mcp.mjs';
import { REGISTRY_SERVERS, buildManifest } from '../scripts/generate_mcp_manifests.mjs';

test('resolveEndpoint returns OAuth proxy and direct Standby URLs', () => {
  assert.equal(
    resolveEndpoint('shopify-store-intel'),
    'https://mcp.apify.com/?tools=salmon_chaparral/shopify-store-intel',
  );
  assert.equal(
    resolveEndpoint('shopify-store-intel', { direct: true }),
    'https://salmon-chaparral--shopify-store-intel.apify.actor/mcp',
  );
  assert.equal(
    resolveEndpoint('sec-edgar-filings-mcp'),
    'https://mcp.apify.com/?tools=salmon_chaparral/sec-edgar-filings-mcp',
  );
  assert.equal(
    resolveEndpoint('prediction-markets-mcp', { direct: true }),
    'https://salmon-chaparral--prediction-markets-mcp.apify.actor/mcp',
  );
  assert.match(resolveEndpoint('all'), /^https:\/\/mcp\.apify\.com\/\?tools=salmon_chaparral\//);
  assert.equal(resolveEndpoint('all').split(',').length, 15);
  assert.equal(ALL_REGISTRY_SLUGS.length, 15);
  assert.equal(Object.keys(SERVERS).length, 10);
  assert.equal(
    resolveEndpoint('website-markdown-rag-crawler'),
    'https://mcp.apify.com/?tools=salmon_chaparral/website-markdown-rag-crawler',
  );
  assert.equal(
    resolveEndpoint('keyword-autocomplete-scraper', { direct: true }),
    'https://mcp.apify.com/?tools=salmon_chaparral/keyword-autocomplete-scraper',
  );
  assert.equal(SERVERS['domain-contact-tech-enricher'].title, 'Domain Enricher & Email Finder: Leads, DNS & Tech Stack');
  assert.deepEqual(SERVERS['domain-contact-tech-enricher'].categories, ['LEAD_GENERATION', 'SEO_TOOLS', 'MARKETING']);
  assert.equal(SERVERS['shopify-store-intel'].title, 'Shopify Store Leads Scraper: Products, Apps, Emails & API');
  assert.equal(SERVERS['seo-llms-auditor'].title, 'llms.txt & AI Crawler Checker: GPTBot, ClaudeBot & SEO Audit');
  assert.equal(SERVERS['mobile-app-store-intel'].title, 'App Store Scraper & Google Play API: Reviews, Charts & ASO');
  assert.deepEqual(SERVERS['mobile-app-store-intel'].categories, ['ECOMMERCE', 'DEVELOPER_TOOLS', 'SEO_TOOLS']);
  assert.equal(SERVERS['news-rss-article-mcp'].title, 'Google News Scraper & RSS API: Feeds & Articles to Markdown');
  assert.equal(SERVERS['extension-plugin-intel'].title, 'Chrome Web Store Scraper: Extensions, Firefox, VS Code & WP');
  assert.deepEqual(SERVERS['ats-career-jobs-mcp'].categories, ['JOBS', 'LEAD_GENERATION', 'DEVELOPER_TOOLS']);
  assert.throws(() => resolveEndpoint('does-not-exist'), /Unknown server/);
  for (const slug of ['constructor', '__proto__', 'toString']) {
    assert.throws(() => formatClientConfig('cursor', slug), /Unknown server/);
  }
});

test('extractJsonRpcMessages parses JSON and SSE payloads', () => {
  assert.deepEqual(extractJsonRpcMessages('{"jsonrpc":"2.0","id":1,"result":{}}', 'application/json'), [
    '{"jsonrpc":"2.0","id":1,"result":{}}',
  ]);
  assert.deepEqual(
    extractJsonRpcMessages('event: message\ndata: {"jsonrpc":"2.0","id":2,"result":{"ok":true}}\n\n', 'text/event-stream'),
    ['{"jsonrpc":"2.0","id":2,"result":{"ok":true}}'],
  );
});

test('formatClientConfig outputs valid snippets for all clients', () => {
  assert.match(formatClientConfig('claude', 'seo-llms-auditor'), /claude mcp add --transport http/);
  const cursor = JSON.parse(formatClientConfig('cursor', 'ats-career-jobs-mcp'));
  assert.equal(
    cursor.mcpServers['ats-career-jobs-mcp'].url,
    'https://mcp.apify.com/?tools=salmon_chaparral/ats-career-jobs-mcp',
  );
  const vscode = JSON.parse(formatClientConfig('vscode', 'domain-contact-tech-enricher'));
  assert.equal(vscode.inputs[0].id, 'apify_token');
  assert.equal(vscode.servers['domain-contact-tech-enricher'].type, 'http');
  const windsurf = JSON.parse(formatClientConfig('windsurf', 'mobile-app-store-intel'));
  assert.match(windsurf.mcpServers['mobile-app-store-intel'].serverUrl, /mobile-app-store-intel/);
  const cline = JSON.parse(formatClientConfig('cline', 'shopify-store-intel'));
  assert.equal(cline.mcpServers['shopify-store-intel'].type, 'streamableHttp');
  assert.equal(
    cline.mcpServers['shopify-store-intel'].url,
    'https://mcp.apify.com/?tools=salmon_chaparral/shopify-store-intel',
  );
  assert.match(
    formatClientConfig('claude', 'website-markdown-rag-crawler'),
    /https:\/\/mcp\.apify\.com\/\?tools=salmon_chaparral\/website-markdown-rag-crawler/,
  );
});

test('forwardJsonRpc sends Authorization header and propagates Mcp-Session-Id', async () => {
  let captured;
  const fakeFetch = async (url, init) => {
    captured = { url, init };
    return new Response('{"jsonrpc":"2.0","id":1,"result":{"protocolVersion":"2025-06-18"}}', {
      status: 200,
      headers: {
        'content-type': 'application/json',
        'mcp-session-id': 'sess-123',
      },
    });
  };
  const res = await forwardJsonRpc(
    'https://mcp.apify.com/?tools=salmon_chaparral/seo-llms-auditor',
    'tok_test',
    '{"jsonrpc":"2.0","id":1,"method":"initialize"}',
    null,
    fakeFetch,
  );
  assert.equal(captured.init.headers.Authorization, 'Bearer tok_test');
  assert.equal(res.sessionId, 'sess-123');
  assert.equal(res.messages.length, 1);
});

test('starter templates contain valid Cursor MCP, n8n workflow JSON, and solution pages', () => {
  const starters = [
    ['greenhouse-lever-ashby-ats-jobs', 'ats-career-jobs-mcp', 'greenhouse-lever-ashby-ats-jobs-starter.html'],
    ['polymarket-kalshi-prediction-markets-mcp', 'prediction-markets-mcp', 'polymarket-kalshi-prediction-markets-mcp-starter.html'],
    ['sec-edgar-10k-8k-filings-mcp', 'sec-edgar-filings-mcp', 'sec-edgar-10k-8k-filings-mcp-starter.html'],
    ['shopify-store-intel', 'shopify-store-intel', 'shopify-store-intel-starter.html'],
    ['seo-llms-auditor', 'seo-llms-auditor', 'seo-llms-auditor-starter.html'],
    ['domain-contact-tech-enricher', 'domain-contact-tech-enricher', 'domain-contact-tech-enricher-starter.html'],
    ['mobile-app-store-intel', 'mobile-app-store-intel', 'mobile-app-store-intel-starter.html'],
    ['news-rss-article-mcp', 'news-rss-article-mcp', 'news-rss-article-mcp-starter.html'],
    ['substack-podcast-intel', 'substack-podcast-intel', 'substack-podcast-intel-starter.html'],
    ['extension-plugin-intel', 'extension-plugin-intel', 'extension-plugin-intel-starter.html'],
  ];
  for (const [dir, slug, htmlFile] of starters) {
    const cursorCfg = JSON.parse(readFileSync(join('templates', dir, 'cursor-mcp.json'), 'utf8'));
    assert.match(cursorCfg.mcpServers[slug].url, new RegExp(`salmon_chaparral/${slug}$`));
    const n8n = JSON.parse(readFileSync(join('templates', dir, 'n8n-workflow.json'), 'utf8'));
    assert.ok(Array.isArray(n8n.nodes) && n8n.nodes.length >= 3);
    const html = readFileSync(join('docs', 'templates', htmlFile), 'utf8');
    assert.match(html, /"@type": "SoftwareSourceCode"/);
    assert.match(html, /"@type": "BreadcrumbList"/);
    assert.match(html, new RegExp(`data-mcp-config-generator data-slug="${slug}"`));
    assert.match(html, /<script src="\.\.\/mcp-config\.js"><\/script>/);
    const readme = readFileSync(join('templates', dir, 'README.md'), 'utf8');
    for (const clientName of ['Claude Code', 'Claude Desktop', 'Cursor', 'Windsurf', 'VS Code', 'Cline']) {
      assert.match(readme, new RegExp(clientName));
    }
  }
  const mcpConfigJs = readFileSync(join('docs', 'mcp-config.js'), 'utf8');
  for (const clientId of ['claude-desktop', 'cursor', 'windsurf', 'vscode-copilot', 'cline', 'claude-code']) {
    assert.match(mcpConfigJs, new RegExp(`id:\\s*"${clientId}"`));
  }
  assert.match(mcpConfigJs, /cursor:\/\/anysphere\.cursor-deeplink\/mcp\/install/);
  assert.match(mcpConfigJs, /\$0 start/);
  for (const recipeFile of [
    'README.md',
    'shopify-domain-b2b-enrichment.mjs',
    'polymarket-kalshi-arb-monitor.mjs',
    'llms-txt-geo-aeo-ci-auditor.mjs',
  ]) {
    const content = readFileSync(join('recipes', recipeFile), 'utf8');
    assert.ok(content.length > 200, `recipes/${recipeFile} should be non-empty`);
  }
  const aliasHtmlFiles = [
    ['ats-career-jobs-mcp-starter.html', 'greenhouse-lever-ashby-ats-jobs-starter.html', 'ats-career-jobs-mcp'],
    ['prediction-markets-mcp-starter.html', 'polymarket-kalshi-prediction-markets-mcp-starter.html', 'prediction-markets-mcp'],
    ['sec-edgar-filings-mcp-starter.html', 'sec-edgar-10k-8k-filings-mcp-starter.html', 'sec-edgar-filings-mcp'],
  ];
  for (const [aliasFile, canonicalFile, slug] of aliasHtmlFiles) {
    const html = readFileSync(join('docs', 'templates', aliasFile), 'utf8');
    assert.match(html, new RegExp(`rel="canonical" href="https://craftcamp1\\.github\\.io/apify-mcp-servers/templates/${canonicalFile}"`));
    assert.match(html, new RegExp(`data-mcp-config-generator data-slug="${slug}"`));
    assert.match(html, /<script src="\.\.\/mcp-config\.js"><\/script>/);
  }
});

test('all 10 live public Actors include LangChain, CrewAI, n8n, and OpenAI Agents SDK starters', () => {
  const all10 = [
    ['greenhouse-lever-ashby-ats-jobs', 'ats-career-jobs-mcp', 'greenhouse-lever-ashby-ats-jobs-starter.html'],
    ['domain-contact-tech-enricher', 'domain-contact-tech-enricher', 'domain-contact-tech-enricher-starter.html'],
    ['shopify-store-intel', 'shopify-store-intel', 'shopify-store-intel-starter.html'],
    ['seo-llms-auditor', 'seo-llms-auditor', 'seo-llms-auditor-starter.html'],
    ['mobile-app-store-intel', 'mobile-app-store-intel', 'mobile-app-store-intel-starter.html'],
    ['news-rss-article-mcp', 'news-rss-article-mcp', 'news-rss-article-mcp-starter.html'],
    ['polymarket-kalshi-prediction-markets-mcp', 'prediction-markets-mcp', 'polymarket-kalshi-prediction-markets-mcp-starter.html'],
    ['sec-edgar-10k-8k-filings-mcp', 'sec-edgar-filings-mcp', 'sec-edgar-10k-8k-filings-mcp-starter.html'],
    ['substack-podcast-intel', 'substack-podcast-intel', 'substack-podcast-intel-starter.html'],
    ['extension-plugin-intel', 'extension-plugin-intel', 'extension-plugin-intel-starter.html'],
  ];
  for (const [dir, slug, htmlFile] of all10) {
    for (const file of ['langchain_agent.py', 'crewai_agent.py', 'openai_agents_sdk.py', 'n8n-workflow.json']) {
      const content = readFileSync(join('templates', dir, file), 'utf8');
      assert.match(content, new RegExp(slug), `${dir}/${file} should reference ${slug}`);
    }
    const html = readFileSync(join('docs', 'templates', htmlFile), 'utf8');
    for (const label of ['LangChain', 'CrewAI', 'OpenAI Agents SDK', 'n8n Workflow']) {
      assert.match(html, new RegExp(label), `${htmlFile} should include ${label}`);
    }
    assert.match(html, /n8n, LangChain, CrewAI, OpenAI Agents SDK/, `${htmlFile} JSON-LD runtimePlatform should list all 4 frameworks`);
    const serverHtml = readFileSync(join('docs', 'servers', `${slug}.html`), 'utf8');
    assert.match(serverHtml, new RegExp(`\.\./templates/${htmlFile}`), `servers/${slug}.html should link to its starter page`);
    const titleMatch = serverHtml.match(/<title>(.*?)<\/title>/);
    assert.ok(titleMatch, `servers/${slug}.html should have a <title> tag`);
    const decodedTitle = titleMatch[1].replaceAll('&amp;', '&');
    assert.equal(decodedTitle, SERVERS[slug].title, `servers/${slug}.html <title> must match SERVERS title`);
  }
  const recipesReadme = readFileSync(join('recipes', 'README.md'), 'utf8');
  assert.match(recipesReadme, /All 10 Live Public Actors/);
  assert.equal((recipesReadme.match(/crewai_agent\.py/g) || []).length, 20);
  assert.equal((recipesReadme.match(/openai_agents_sdk\.py/g) || []).length, 20);
  const llmsTxt = readFileSync(join('docs', 'llms.txt'), 'utf8');
  assert.equal((llmsTxt.match(/CrewAI, OpenAI Agents SDK setups/g) || []).length, 10);
  const indexHtml = readFileSync(join('docs', 'index.html'), 'utf8');
  assert.match(indexHtml, /LangChain, CrewAI, n8n &amp; OpenAI Agents SDK/);
  const sitemapXml = readFileSync(join('docs', 'sitemap.xml'), 'utf8');
  for (const [, , htmlFile] of all10) {
    assert.match(sitemapXml, new RegExp(`templates/${htmlFile}`), `sitemap.xml should include ${htmlFile}`);
  }
  for (const aliasFile of [
    'ats-career-jobs-mcp-starter.html',
    'prediction-markets-mcp-starter.html',
    'sec-edgar-filings-mcp-starter.html',
  ]) {
    assert.match(sitemapXml, new RegExp(`templates/${aliasFile}`), `sitemap.xml should include alias ${aliasFile}`);
  }
});

test('buyer scraper workflow funnel leads README and GitHub Pages with 1-click Console CTAs and curl/Node/Python snippets', () => {
  const readme = readFileSync('README.md', 'utf8');
  const indexHtml = readFileSync(join('docs', 'index.html'), 'utf8');
  const workflowsJs = readFileSync(join('docs', 'workflows.js'), 'utf8');
  const actorIds = [
    'aD85ep1wmsQuhOzfv',
    'BQjxwAVGyzqRGfzzz',
    'ueoAuiJgX2e8HRrfR',
    'W564ZQxxanExzD14D',
    'SrOg1wbukRC3KGGaz',
  ];
  for (const id of actorIds) {
    assert.match(readme, new RegExp(`https://console\\.apify\\.com/actors/${id}/input`));
    assert.match(indexHtml, new RegExp(`https://console\\.apify\\.com/actors/${id}/input`));
    assert.match(workflowsJs, new RegExp(`https://console\\.apify\\.com/actors/${id}/input`));
  }
  for (const [name, txt] of [['README.md', readme], ['docs/index.html', indexHtml], ['docs/workflows.js', workflowsJs]]) {
    assert.match(txt, /Try free on Apify \(\$5\/mo credit\)/, `${name} must include Try free on Apify ($5/mo credit) CTA`);
    assert.doesNotMatch(txt, /pdf-document-markdown-mcp|opwF0UqWA5tLX55el|Wave 3/, `${name} must not link private Wave-7 actor or stale Wave 3 label`);
  }
  assert.match(workflowsJs, /id:\s*"apify"/, 'workflows.js should include copyable apify call tab');
  assert.match(workflowsJs, /id:\s*"mcp"/, 'workflows.js should include copyable MCP Config tab');
  assert.match(workflowsJs, /maxMarketsPerVenue:\s*15/, 'workflows.js prediction-markets payload must match input_schema.json');
  assert.doesNotMatch(workflowsJs, /limitPerVenue/, 'workflows.js must not use stale limitPerVenue key');
  assert.doesNotMatch(readme, /"action":"search_prediction_markets"/, 'README.md REST payload must not use stale MCP action key');
  assert.doesNotMatch(indexHtml, />Run in Console(?: &rarr;)?<\/a>/, 'docs/index.html cards should use consistent Try free on Apify ($5/mo credit) CTA');
  assert.match(readme, /run-sync-get-dataset-items/);
  assert.match(readme, /import os, requests/);
  assert.match(readme, /await fetch\(/);
  assert.match(indexHtml, /data-buyer-workflows/);
  assert.match(indexHtml, /<script src="\.\/workflows\.js"><\/script>/);
  assert.match(workflowsJs, /run-sync-get-dataset-items/);

  // Verify all 10 live public Actors have 1-click Apify Console Run CTAs across Hub, README, CLI metadata, docs, and starters
  const llmsTxt = readFileSync(join('docs', 'llms.txt'), 'utf8');
  const llmsFullTxt = readFileSync(join('docs', 'llms-full.txt'), 'utf8');
  const starterMap = {
    'ats-career-jobs-mcp': ['greenhouse-lever-ashby-ats-jobs-starter.html', 'ats-career-jobs-mcp-starter.html'],
    'domain-contact-tech-enricher': ['domain-contact-tech-enricher-starter.html'],
    'shopify-store-intel': ['shopify-store-intel-starter.html'],
    'seo-llms-auditor': ['seo-llms-auditor-starter.html'],
    'mobile-app-store-intel': ['mobile-app-store-intel-starter.html'],
    'news-rss-article-mcp': ['news-rss-article-mcp-starter.html'],
    'prediction-markets-mcp': ['polymarket-kalshi-prediction-markets-mcp-starter.html', 'prediction-markets-mcp-starter.html'],
    'sec-edgar-filings-mcp': ['sec-edgar-10k-8k-filings-mcp-starter.html', 'sec-edgar-filings-mcp-starter.html'],
    'substack-podcast-intel': ['substack-podcast-intel-starter.html'],
    'extension-plugin-intel': ['extension-plugin-intel-starter.html'],
  };
  for (const [slug, info] of Object.entries(SERVERS)) {
    assert.match(info.consoleUrl, /^https:\/\/console\.apify\.com\/actors\/[A-Za-z0-9]+\/input$/);
    assert.ok(readme.includes(info.consoleUrl), `README.md missing consoleUrl for ${slug}`);
    assert.ok(indexHtml.includes(info.consoleUrl), `docs/index.html missing consoleUrl for ${slug}`);
    assert.ok(llmsTxt.includes(info.consoleUrl), `docs/llms.txt missing consoleUrl for ${slug}`);
    assert.ok(llmsFullTxt.includes(info.consoleUrl), `docs/llms-full.txt missing consoleUrl for ${slug}`);
    const serverHtml = readFileSync(join('docs', 'servers', `${slug}.html`), 'utf8');
    assert.ok(serverHtml.includes(info.consoleUrl), `docs/servers/${slug}.html missing consoleUrl`);
    assert.match(serverHtml, /Try free on Apify \(\$5\/mo credit\)/, `docs/servers/${slug}.html missing Try free on Apify ($5/mo credit) CTA`);
    assert.ok(serverHtml.includes('curl -sS -X POST'), `docs/servers/${slug}.html missing copyable curl snippet`);
    assert.ok(serverHtml.includes(`apify call salmon_chaparral/${slug}`), `docs/servers/${slug}.html missing copyable apify call snippet`);
    assert.ok(serverHtml.includes('data-copy-target="snippet-curl"'), `docs/servers/${slug}.html missing curl copy button`);
    assert.ok(serverHtml.includes('data-copy-target="snippet-apify"'), `docs/servers/${slug}.html missing apify call copy button`);
    assert.ok(serverHtml.includes('data-copy-target="snippet-node"'), `docs/servers/${slug}.html missing Node.js copy button`);
    assert.ok(serverHtml.includes('data-copy-target="snippet-python"'), `docs/servers/${slug}.html missing Python copy button`);
    assert.ok(serverHtml.includes('<script src="../workflows.js"></script>'), `docs/servers/${slug}.html missing workflows.js script`);
    if (slug === 'prediction-markets-mcp') {
      assert.ok(serverHtml.includes('maxMarketsPerVenue'), 'prediction-markets-mcp.html must use schema-matched maxMarketsPerVenue');
      assert.doesNotMatch(serverHtml, /&quot;action&quot;:&quot;search_prediction_markets&quot;|&quot;limitPerVenue&quot;|"action":"search_prediction_markets"|"limitPerVenue"/, 'prediction-markets-mcp.html REST payload must not use stale MCP action/limitPerVenue');
    }
    for (const tplFile of starterMap[slug]) {
      const tplHtml = readFileSync(join('docs', 'templates', tplFile), 'utf8');
      assert.ok(tplHtml.includes(info.consoleUrl), `docs/templates/${tplFile} missing consoleUrl`);
    }
  }
});

test('5 pure-HTTP Apify Store RUN scrapers and 14 public Saved Tasks are synced with 0 private leaks and valid JSON-LD', () => {
  const expectedSlugs = [
    'youtube-transcript-scraper',
    'website-markdown-rag-crawler',
    'youtube-channel-video-scraper',
    'google-trends-fast-scraper',
    'keyword-autocomplete-scraper',
  ];
  assert.deepEqual(Object.keys(RUN_ACTORS), expectedSlugs);

  const readme = readFileSync('README.md', 'utf8');
  const indexHtml = readFileSync(join('docs', 'index.html'), 'utf8');
  const llmsTxt = readFileSync(join('docs', 'llms.txt'), 'utf8');
  const llmsFullTxt = readFileSync(join('docs', 'llms-full.txt'), 'utf8');
  const sitemapXml = readFileSync(join('docs', 'sitemap.xml'), 'utf8');

  const expectedTieredCopy = {
    'youtube-transcript-scraper': 'from $1',
    'website-markdown-rag-crawler': 'from $0.50/1K',
    'youtube-channel-video-scraper': 'from $0.25/1K',
    'google-trends-fast-scraper': 'from $0.60/1K',
    'keyword-autocomplete-scraper': 'from $0.30/1K',
  };
  assert.equal(
    RUN_ACTORS['website-markdown-rag-crawler'].title,
    'Website to Markdown Crawler: Docs, Sitemaps & LLM RAG',
  );
  assert.equal(
    RUN_ACTORS['keyword-autocomplete-scraper'].title,
    'Keyword Autocomplete Scraper: Google, YouTube & Amazon SEO',
  );
  assert.deepEqual(RUN_ACTORS['youtube-transcript-scraper'].categories, ['VIDEOS', 'AI', 'DEVELOPER_TOOLS']);
  assert.deepEqual(RUN_ACTORS['keyword-autocomplete-scraper'].categories, ['SEO_TOOLS', 'MARKETING', 'ECOMMERCE']);

  let totalPublicTasks = 0;
  for (const [slug, actor] of Object.entries(RUN_ACTORS)) {
    const expectedOauthUrl = `https://mcp.apify.com/?tools=salmon_chaparral/${slug}`;
    const expectedRegistryId = `io.github.CraftCamp1/${slug}`;
    assert.equal(actor.usesStandbyMode, false, `${slug} must be usesStandbyMode: false`);
    assert.equal(actor.mode, 'run', `${slug} must be pure RUN mode`);
    assert.equal('standbyUrl' in actor, false, `${slug} must not expose fake Standby /mcp URL`);
    assert.equal(actor.oauthUrl, expectedOauthUrl, `${slug} must expose RUN-mode Hosted MCP oauthUrl`);
    assert.equal(actor.registryId, expectedRegistryId, `${slug} must expose Official MCP Registry ID`);
    assert.ok(actor.pricing.includes(expectedTieredCopy[slug]), `${slug} pricing must include ${expectedTieredCopy[slug]}`);
    assert.match(actor.consoleUrl, /^https:\/\/console\.apify\.com\/actors\/[A-Za-z0-9]+\/input$/);
    assert.ok(readme.includes(actor.consoleUrl), `README.md missing consoleUrl for ${slug}`);
    assert.ok(readme.includes(expectedOauthUrl), `README.md missing Hosted MCP URL for ${slug}`);
    assert.ok(readme.includes(expectedRegistryId), `README.md missing Registry ID for ${slug}`);
    assert.ok(indexHtml.includes(actor.consoleUrl), `docs/index.html missing consoleUrl for ${slug}`);
    assert.ok(indexHtml.includes(expectedOauthUrl), `docs/index.html missing Hosted MCP URL for ${slug}`);
    assert.ok(indexHtml.includes(expectedRegistryId), `docs/index.html missing Registry ID for ${slug}`);
    assert.ok(llmsTxt.includes(actor.consoleUrl), `docs/llms.txt missing consoleUrl for ${slug}`);
    assert.ok(llmsTxt.includes(expectedOauthUrl), `docs/llms.txt missing Hosted MCP URL for ${slug}`);
    assert.ok(llmsTxt.includes(expectedRegistryId), `docs/llms.txt missing Registry ID for ${slug}`);
    assert.ok(llmsFullTxt.includes(actor.consoleUrl), `docs/llms-full.txt missing consoleUrl for ${slug}`);
    assert.ok(llmsFullTxt.includes(expectedOauthUrl), `docs/llms-full.txt missing Hosted MCP URL for ${slug}`);
    assert.ok(llmsFullTxt.includes(expectedRegistryId), `docs/llms-full.txt missing Registry ID for ${slug}`);
    assert.ok(sitemapXml.includes(`/actors/${slug}.html`), `docs/sitemap.xml missing actors/${slug}.html`);

    const actorHtml = readFileSync(join('docs', 'actors', `${slug}.html`), 'utf8');
    const titleMatch = actorHtml.match(/<title>(.*?)<\/title>/);
    assert.ok(titleMatch, `docs/actors/${slug}.html missing <title>`);
    assert.equal(titleMatch[1].replaceAll('&amp;', '&'), actor.title);
    assert.ok(actorHtml.includes(expectedOauthUrl), `docs/actors/${slug}.html missing Hosted MCP URL`);
    assert.ok(actorHtml.includes(expectedRegistryId), `docs/actors/${slug}.html missing Official Registry ID`);
    assert.ok(actorHtml.includes(expectedTieredCopy[slug]), `docs/actors/${slug}.html missing tiered PPE copy`);
    assert.ok(actorHtml.includes(actor.consoleUrl), `docs/actors/${slug}.html missing consoleUrl`);
    assert.match(actorHtml, /Try free on Apify \(\$5\/mo credit\)/, `docs/actors/${slug}.html missing Try free on Apify ($5/mo credit) CTA`);
    assert.ok(actorHtml.includes('curl -sS -X POST'), `docs/actors/${slug}.html missing copyable curl snippet`);
    assert.ok(actorHtml.includes(`apify call salmon_chaparral/${slug}`), `docs/actors/${slug}.html missing copyable apify call snippet`);
    assert.ok(actorHtml.includes('data-copy-target="snippet-curl"'), `docs/actors/${slug}.html missing curl copy button`);
    assert.ok(actorHtml.includes('data-copy-target="snippet-apify"'), `docs/actors/${slug}.html missing apify call copy button`);
    assert.ok(actorHtml.includes('data-copy-target="snippet-node"'), `docs/actors/${slug}.html missing Node.js copy button`);
    assert.ok(actorHtml.includes('data-copy-target="snippet-python"'), `docs/actors/${slug}.html missing Python copy button`);
    assert.ok(actorHtml.includes('<script src="../workflows.js"></script>'), `docs/actors/${slug}.html missing workflows.js script`);
    assert.doesNotMatch(
      actorHtml,
      new RegExp(`salmon-chaparral--${slug}\\.apify\\.actor/mcp`),
      `docs/actors/${slug}.html must not claim disabled Standby /mcp endpoint`,
    );

    for (const task of actor.tasks) {
      totalPublicTasks += 1;
      assert.ok(actorHtml.includes(task.url), `docs/actors/${slug}.html missing task ${task.name}`);
      assert.ok(indexHtml.includes(task.url), `docs/index.html missing task ${task.name}`);
      assert.ok(llmsTxt.includes(task.url), `docs/llms.txt missing task ${task.name}`);
      assert.ok(llmsFullTxt.includes(task.url), `docs/llms-full.txt missing task ${task.name}`);
      assert.ok(readme.includes(task.url), `README.md missing task ${task.name}`);
    }
  }
  assert.equal(totalPublicTasks, 14, 'Exactly 14 public Wave-3 Saved Tasks must be published');

  // Verify ALL HTML files under docs/ have strictly valid JSON-LD and 0 private actor/task leaks
  const privateLeakPattern = new RegExp(
    [
      'events-discovery-mcp',
      'startup-company-registry-mcp',
      'pdf-document-markdown-mcp',
      'crypto-defi-markets-mcp',
      'youtube-channel-rss-latest-transcripts',
      'github-repo-health-mcp',
      'npm-pypi-package-intel-mcp',
      'domain-whois-ssl-security-mcp',
      'cve-exploit-advisory-mcp',
      'saas-pricing-changelog-mcp',
      'hn-reddit-producthunt-pulse-mcp',
      'academic-papers-patents-mcp',
      'flights-weather-geodata-mcp',
      'ecommerce-price-stock-watch-mcp',
      'email-dns-deliverability-mcp',
      'ai-models-benchmarks-pricing-mcp',
      'cloud-pricing-gpu-rates-mcp',
      'api-status-changelog-mcp',
      'company-tech-hiring-signals-mcp',
      'open-science-arxiv-pubmed-mcp',
      'sanctions-pep-compliance-mcp',
      'government-grants-tenders-mcp',
      'real-estate-macro-rates-mcp',
      'docker-helm-k8s-registry-mcp',
      'onchain-wallet-gas-security-mcp',
      'b2b-entity-lei-registry-mcp',
      'wayback-web-archive-diff-mcp',
      'cybersecurity-threat-ioc-mcp',
    ].join('|'),
  );

  function walk(dir) {
    const out = [];
    for (const entry of readdirSync(dir)) {
      const full = join(dir, entry);
      if (statSync(full).isDirectory()) out.push(...walk(full));
      else out.push(full);
    }
    return out;
  }

  const docsFiles = walk('docs');
  let htmlChecked = 0;
  let jsonLdBlocksChecked = 0;
  for (const file of ['README.md', join('bin', 'apify-mcp.mjs'), ...docsFiles]) {
    if (file.endsWith('.png')) continue;
    const content = readFileSync(file, 'utf8');
    assert.doesNotMatch(content, privateLeakPattern, `Private actor/task leak found in ${file}`);
    if (file.endsWith('.html')) {
      htmlChecked += 1;
      const matches = [...content.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)];
      assert.ok(matches.length >= 1, `${file} missing JSON-LD script block`);
      for (const m of matches) {
        assert.doesNotThrow(() => JSON.parse(m[1]), `Invalid JSON-LD in ${file}`);
        jsonLdBlocksChecked += 1;
      }
    }
  }
  assert.ok(htmlChecked >= 40, `Expected >=40 HTML pages checked, got ${htmlChecked}`);
  assert.ok(jsonLdBlocksChecked >= 40, `Expected >=40 JSON-LD blocks validated, got ${jsonLdBlocksChecked}`);
});

test('hub docs, config generator, and starters use active mcp.apify.com RUN-mode endpoints (no broken Standby /mcp URLs)', () => {
  const mcpConfigJs = readFileSync(join('docs', 'mcp-config.js'), 'utf8');
  assert.match(mcpConfigJs, /https:\/\/mcp\.apify\.com\/\?tools=salmon_chaparral\//);
  assert.doesNotMatch(mcpConfigJs, /\.apify\.actor\/mcp/);

  function walkFiles(dir) {
    const out = [];
    for (const entry of readdirSync(dir)) {
      const full = join(dir, entry);
      if (statSync(full).isDirectory()) out.push(...walkFiles(full));
      else if (!entry.endsWith('.png')) out.push(full);
    }
    return out;
  }

  for (const file of ['README.md', ...walkFiles('docs'), ...walkFiles('templates')]) {
    const content = readFileSync(file, 'utf8');
    assert.doesNotMatch(content, /\.apify\.actor\/mcp/, `${file} must not point users to disabled Standby .apify.actor/mcp URL`);
  }

  assert.doesNotMatch(RUN_ACTORS['youtube-transcript-scraper'].description, /channel RSS/i);
  const ytHtml = readFileSync(join('docs', 'actors', 'youtube-transcript-scraper.html'), 'utf8');
  assert.doesNotMatch(ytHtml, /Shorts, and channel RSS feeds/i);
});

test('Official MCP Registry manifest generator and OIDC workflow stay synced on 15/15 RUN-mode actors and Node-24 checkout', () => {
  assert.equal(REGISTRY_SERVERS.length, 15);
  assert.deepEqual(
    REGISTRY_SERVERS.map((s) => s.slug),
    ALL_REGISTRY_SLUGS,
  );
  const bySlug = Object.fromEntries(REGISTRY_SERVERS.map((s) => [s.slug, s]));
  assert.equal(
    bySlug['website-markdown-rag-crawler'].title,
    'Website to Markdown Crawler: Docs, Sitemaps & LLM RAG',
  );
  assert.equal(
    bySlug['keyword-autocomplete-scraper'].title,
    'Keyword Autocomplete Scraper: Google, YouTube & Amazon SEO',
  );
  for (const entry of REGISTRY_SERVERS) {
    const manifest = buildManifest(entry);
    assert.equal(manifest.name, `io.github.CraftCamp1/${entry.slug}`);
    assert.equal(manifest.remotes.length, 1);
    assert.equal(manifest.remotes[0].url, `https://mcp.apify.com/?tools=salmon_chaparral/${entry.slug}`);
  }
  const workflow = readFileSync(join('.github', 'workflows', 'publish-mcp-registry.yml'), 'utf8');
  assert.doesNotMatch(workflow, /actions\/checkout@v4\b/, 'workflow must not use deprecated Node 20 actions/checkout@v4');
  assert.match(workflow, /actions\/checkout@v[5-9]\b/, 'workflow must use Node 24+ actions/checkout');
});
