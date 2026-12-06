import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import test from 'node:test';
import {
  SERVERS,
  extractJsonRpcMessages,
  formatClientConfig,
  forwardJsonRpc,
  resolveEndpoint,
} from '../bin/apify-mcp.mjs';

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
  assert.equal(resolveEndpoint('all').split(',').length, 10);
  assert.equal(Object.keys(SERVERS).length, 10);
  assert.equal(SERVERS['domain-contact-tech-enricher'].title, 'Domain & Company Enricher: Emails, Phones, DNS & Tech');
  assert.equal(SERVERS['shopify-store-intel'].title, 'Shopify Store Leads Scraper: Products, Apps, Emails & API');
  assert.equal(SERVERS['seo-llms-auditor'].title, 'llms.txt & AI Crawler Checker: GPTBot, ClaudeBot, Readiness');
  assert.deepEqual(SERVERS['ats-career-jobs-mcp'].categories, ['JOBS', 'DEVELOPER_TOOLS', 'AUTOMATION']);
  assert.throws(() => resolveEndpoint('does-not-exist'), /Unknown server/);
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
  ];
  for (const id of actorIds) {
    assert.match(readme, new RegExp(`https://console\\.apify\\.com/actors/${id}/input`));
    assert.match(indexHtml, new RegExp(`https://console\\.apify\\.com/actors/${id}/input`));
    assert.match(workflowsJs, new RegExp(`https://console\\.apify\\.com/actors/${id}/input`));
  }
  for (const [name, txt] of [['README.md', readme], ['docs/index.html', indexHtml], ['docs/workflows.js', workflowsJs]]) {
    assert.doesNotMatch(txt, /pdf-document-markdown-mcp|opwF0UqWA5tLX55el|Wave 3/, `${name} must not link private Wave-7 actor or stale Wave 3 label`);
  }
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
    for (const tplFile of starterMap[slug]) {
      const tplHtml = readFileSync(join('docs', 'templates', tplFile), 'utf8');
      assert.ok(tplHtml.includes(info.consoleUrl), `docs/templates/${tplFile} missing consoleUrl`);
    }
  }
});
