#!/usr/bin/env node
/**
 * Buyer Cookbook Recipe 3: llms.txt + GEO/AEO CI Readiness Auditor
 * Zero-auth CI gate that checks technical SEO tags, robots.txt rules for 9 AI crawlers
 * (GPTBot, ClaudeBot, PerplexityBot, OAI-SearchBot, etc.), XML sitemaps, and /llms.txt
 * soft-404 HTML traps. Supports --min-score <0-100> for GitHub Actions CI gating.
 * Requires Node.js >= 20 and zero external dependencies.
 *
 * Usage:
 *   node recipes/llms-txt-geo-aeo-ci-auditor.mjs
 *   node recipes/llms-txt-geo-aeo-ci-auditor.mjs --urls https://docs.stripe.com,https://craftcamp1.github.io/apify-mcp-servers/ --min-score 70
 */

const args = process.argv.slice(2);
const getFlag = (name, fallback = '') => {
  const idx = args.indexOf(`--${name}`);
  return idx !== -1 && args[idx + 1] && !args[idx + 1].startsWith('--') ? args[idx + 1] : fallback;
};

const urls = getFlag('urls', 'https://docs.stripe.com,https://craftcamp1.github.io/apify-mcp-servers/')
  .split(',')
  .map((u) => u.trim())
  .filter(Boolean)
  .slice(0, 10);
const minScore = Math.max(0, Math.min(100, Number(getFlag('min-score', '0')) || 0));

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

async function fetchText(url, timeoutMs = 10000) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const res = await fetch(url, {
      redirect: 'follow',
      signal: controller.signal,
      headers: {
        Accept: 'text/html,text/plain,application/xml,*/*',
        'User-Agent': 'apify-mcp-servers-ci-auditor/1.0',
      },
    });
    return {
      ok: res.ok,
      status: res.status,
      contentType: res.headers.get('content-type') || '',
      text: await res.text(),
    };
  } catch (err) {
    return { ok: false, status: 0, contentType: '', text: '', error: err instanceof Error ? err.message : String(err) };
  } finally {
    clearTimeout(timer);
  }
}

function checkRobots(robotsText) {
  const groups = [];
  let agents = [];
  let rules = [];
  const sitemaps = [];
  for (const raw of robotsText.split(/\r?\n/)) {
    const line = raw.replace(/#.*$/, '').trim();
    const idx = line.indexOf(':');
    if (idx === -1) continue;
    const key = line.slice(0, idx).trim().toLowerCase();
    const val = line.slice(idx + 1).trim();
    if (key === 'sitemap' && val) sitemaps.push(val);
    else if (key === 'user-agent') {
      if (rules.length > 0) {
        groups.push({ agents, rules });
        agents = [];
        rules = [];
      }
      agents.push(val.toLowerCase());
    } else if ((key === 'allow' || key === 'disallow') && agents.length > 0) {
      rules.push({ key, path: val });
    }
  }
  if (agents.length > 0) groups.push({ agents, rules });

  const blockedBots = [];
  for (const bot of AI_BOTS) {
    const matched = groups.filter((g) => g.agents.includes(bot.toLowerCase()));
    const active = matched.length > 0 ? matched : groups.filter((g) => g.agents.includes('*'));
    const allRules = active.flatMap((g) => g.rules);
    const disRoot = allRules.some((r) => r.key === 'disallow' && r.path === '/');
    const allowRoot = allRules.some((r) => r.key === 'allow' && r.path === '/');
    if (disRoot && !allowRoot) blockedBots.push(bot);
  }
  return { blockedBots, sitemaps: [...new Set(sitemaps)] };
}

function isValidLlmsTxt(res) {
  if (!res.ok) return { present: false, soft404HtmlTrap: false };
  const trimmed = res.text.trim();
  const isHtml = /text\/html/i.test(res.contentType) || /^<!doctype\s+html|^<html\b/i.test(trimmed);
  return { present: !isHtml && trimmed.length > 0, soft404HtmlTrap: isHtml };
}

async function auditUrl(rawUrl) {
  const target = new URL(/^https?:\/\//i.test(rawUrl) ? rawUrl : `https://${rawUrl}`);
  const basePath = target.pathname.endsWith('/') ? target.pathname : `${target.pathname.replace(/\/[^/]*$/, '')}/`;
  const [pageRes, robotsRes, rootLlms, scopedLlms] = await Promise.all([
    fetchText(target.href),
    fetchText(`${target.origin}/robots.txt`),
    fetchText(`${target.origin}/llms.txt`),
    basePath !== '/' ? fetchText(`${target.origin}${basePath}llms.txt`) : Promise.resolve({ ok: false, status: 404, contentType: '', text: '' }),
  ]);

  const issues = [];
  let score = 0;

  if (!pageRes.ok) {
    return { url: target.href, httpStatus: pageRes.status, geoAeoScore: 0, passed: false, issues: [`Page returned HTTP ${pageRes.status}`] };
  }

  const hasTitle = /<title[^>]*>[^<]+<\/title>/i.test(pageRes.text);
  const hasMetaDesc = /<meta[^>]+name=["']description["'][^>]+content=["'][^"']+["']/i.test(pageRes.text) ||
    /<meta[^>]+content=["'][^"']+["'][^>]+name=["']description["']/i.test(pageRes.text);
  const hasCanonical = /<link[^>]+rel=["']canonical["']/i.test(pageRes.text);
  const hasJsonLd = /<script[^>]+type=["']application\/ld\+json["']/i.test(pageRes.text);

  if (hasTitle) score += 15; else issues.push('Missing <title>');
  if (hasMetaDesc) score += 15; else issues.push('Missing meta description');
  if (hasCanonical) score += 15; else issues.push('Missing canonical link');
  if (hasJsonLd) score += 15; else issues.push('Missing JSON-LD structured data');

  const robots = robotsRes.ok ? checkRobots(robotsRes.text) : { blockedBots: [], sitemaps: [] };
  if (robots.blockedBots.length === 0) score += 20;
  else issues.push(`AI bots blocked in robots.txt: ${robots.blockedBots.join(', ')}`);

  const llmsRoot = isValidLlmsTxt(rootLlms);
  const llmsScoped = isValidLlmsTxt(scopedLlms);
  const llmsPresent = llmsRoot.present || llmsScoped.present;
  if (llmsPresent) score += 20;
  else issues.push(llmsRoot.soft404HtmlTrap ? '/llms.txt returns HTML soft-404 trap' : 'Missing /llms.txt');

  return {
    url: target.href,
    httpStatus: pageRes.status,
    geoAeoScore: score,
    passed: score >= minScore,
    checks: {
      hasTitle,
      hasMetaDesc,
      hasCanonical,
      hasJsonLd,
      aiBotsBlockedCount: robots.blockedBots.length,
      llmsTxtPresent: llmsPresent,
      sitemapsFound: robots.sitemaps.length,
    },
    issues,
  };
}

async function main() {
  const audits = await Promise.all(urls.map((u) => auditUrl(u)));
  const allPassed = audits.every((a) => a.passed);

  console.log(
    JSON.stringify(
      {
        recipe: 'llms-txt-geo-aeo-ci-auditor',
        mode: 'zero-auth-local-ci-recipe',
        minScore,
        allPassed,
        audits,
        scaleWithHostedMcp: {
          endpoint: 'https://mcp.apify.com/?tools=salmon_chaparral/seo-llms-auditor',
          claudeCodeInstall:
            'claude mcp add --transport http seo-llms-auditor "https://mcp.apify.com/?tools=salmon_chaparral/seo-llms-auditor"',
          freeTier: '$0 start — $5/mo free Apify credits; adds recursive .xml.gz sitemaps, broken-link checks & bulk scoring',
        },
      },
      null,
      2,
    ),
  );

  if (!allPassed) process.exit(1);
}

main().catch((err) => {
  console.error(err instanceof Error ? err.message : String(err));
  process.exit(1);
});
