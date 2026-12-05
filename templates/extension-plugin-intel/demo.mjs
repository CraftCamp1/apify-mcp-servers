#!/usr/bin/env node
/**
 * Zero-auth live demo: query public Firefox Add-ons (AMO) and WordPress.org Plugins APIs
 * to spot high-install extensions and plugins with ratings and update recency.
 * Requires Node.js >= 20 and zero external dependencies.
 *
 * Usage:
 *   node templates/extension-plugin-intel/demo.mjs
 *   node templates/extension-plugin-intel/demo.mjs --query seo --limit 5
 */

const args = process.argv.slice(2);
const getFlag = (name, fallback = '') => {
  const idx = args.indexOf(`--${name}`);
  return idx !== -1 && args[idx + 1] && !args[idx + 1].startsWith('--') ? args[idx + 1] : fallback;
};

const query = getFlag('query', 'seo');
const limit = Math.max(1, Math.min(20, Number(getFlag('limit', '5')) || 5));

async function fetchJson(url, timeoutMs = 10000) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const res = await fetch(url, {
      signal: controller.signal,
      headers: { Accept: 'application/json', 'User-Agent': 'apify-mcp-servers-starter/1.0' },
    });
    if (!res.ok) throw new Error(`HTTP ${res.status} from ${url}`);
    return res.json();
  } finally {
    clearTimeout(timer);
  }
}

async function fetchFirefoxAmo(q, maxItems) {
  const url = `https://addons.mozilla.org/api/v5/addons/search/?q=${encodeURIComponent(q)}&sort=users&page_size=${maxItems}`;
  const data = await fetchJson(url);
  return (data.results || []).slice(0, maxItems).map((a) => ({
    marketplace: 'firefox',
    slug: a.slug || '',
    name: typeof a.name === 'object' ? a.name['en-US'] || Object.values(a.name)[0] || '' : String(a.name || ''),
    users: Number(a.average_daily_users || 0),
    rating: a.ratings?.average != null ? Number(Number(a.ratings.average).toFixed(2)) : null,
    ratingCount: Number(a.ratings?.count || 0),
    lastUpdated: a.last_updated || null,
    url: a.url || '',
  }));
}

async function fetchWordPressPlugins(q, maxItems) {
  const url = `https://api.wordpress.org/plugins/info/1.2/?action=query_plugins&request[search]=${encodeURIComponent(q)}&request[per_page]=${maxItems}`;
  const data = await fetchJson(url);
  return (data.plugins || []).slice(0, maxItems).map((p) => ({
    marketplace: 'wordpress_plugins',
    slug: p.slug || '',
    name: p.name || '',
    activeInstalls: Number(p.active_installs || 0),
    rating: p.rating != null ? Number((Number(p.rating) / 20).toFixed(2)) : null,
    ratingCount: Number(p.num_ratings || 0),
    version: p.version || null,
    lastUpdated: p.last_updated || null,
    url: `https://wordpress.org/plugins/${p.slug}/`,
  }));
}

async function main() {
  const [ffRes, wpRes] = await Promise.allSettled([
    fetchFirefoxAmo(query, limit),
    fetchWordPressPlugins(query, limit),
  ]);

  const firefox = ffRes.status === 'fulfilled' ? ffRes.value : [];
  const wordpress = wpRes.status === 'fulfilled' ? wpRes.value : [];

  if (firefox.length === 0 && wordpress.length === 0) {
    throw new Error('Both Firefox AMO and WordPress.org plugin queries failed');
  }

  console.log(
    JSON.stringify(
      {
        mode: 'zero-auth-direct-extension-plugin-demo',
        query,
        limit,
        firefoxCount: firefox.length,
        firefox,
        firefoxError: ffRes.status === 'rejected' ? String(ffRes.reason?.message || ffRes.reason) : null,
        wordpressCount: wordpress.length,
        wordpress,
        wordpressError: wpRes.status === 'rejected' ? String(wpRes.reason?.message || wpRes.reason) : null,
        scaleWithMcp: {
          endpoint: 'https://mcp.apify.com/?tools=salmon_chaparral/extension-plugin-intel',
          apifyStore: 'https://apify.com/salmon_chaparral/extension-plugin-intel',
          tools: [
            'search_extensions_plugins',
            'get_extension_details',
            'get_extension_reviews',
            'compare_niche_opportunities',
          ],
          whyUpgrade:
            'Adds Chrome Web Store and VS Code Marketplace alongside Firefox AMO and WordPress.org, written user review mining, and automated high-install/low-rating opportunity scoring.',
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
