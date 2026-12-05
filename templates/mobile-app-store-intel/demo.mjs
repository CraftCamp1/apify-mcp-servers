#!/usr/bin/env node
/**
 * Zero-auth live demo: search Apple App Store apps via the public iTunes Search API
 * and pull live country Top Free/Paid/Grossing leaderboard charts via Apple RSS JSON.
 * Requires Node.js >= 20 and zero external dependencies.
 *
 * Usage:
 *   node templates/mobile-app-store-intel/demo.mjs
 *   node templates/mobile-app-store-intel/demo.mjs --query "habit tracker" --country us --limit 5
 *   node templates/mobile-app-store-intel/demo.mjs --chart topgrossing --country gb --limit 5
 */

const args = process.argv.slice(2);
const getFlag = (name, fallback = '') => {
  const idx = args.indexOf(`--${name}`);
  return idx !== -1 && args[idx + 1] && !args[idx + 1].startsWith('--') ? args[idx + 1] : fallback;
};

const query = getFlag('query', 'habit tracker');
const country = (getFlag('country', 'us').trim().toLowerCase() || 'us').replace(/[^a-z]/g, '').slice(0, 2) || 'us';
const rawChart = getFlag('chart', 'topfree').trim().toLowerCase();
const limit = Math.max(1, Math.min(25, Number(getFlag('limit', '5')) || 5));

const CHART_FEEDS = {
  topfree: 'topfreeapplications',
  toppaid: 'toppaidapplications',
  topgrossing: 'topgrossingapplications',
};
const chartType = CHART_FEEDS[rawChart] ? rawChart : 'topfree';

async function fetchJson(url, timeoutMs = 10000) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const res = await fetch(url, {
      signal: controller.signal,
      headers: {
        Accept: 'application/json',
        'User-Agent': 'apify-mcp-servers-starter/1.0',
      },
    });
    if (!res.ok) throw new Error(`HTTP ${res.status} from ${url}`);
    return await res.json();
  } finally {
    clearTimeout(timer);
  }
}

async function searchAppleApps(term, countryCode, maxItems) {
  const url = `https://itunes.apple.com/search?term=${encodeURIComponent(term)}&entity=software&country=${countryCode}&limit=${maxItems}`;
  const data = await fetchJson(url);
  return (Array.isArray(data.results) ? data.results : []).slice(0, maxItems).map((rec, i) => ({
    rank: i + 1,
    store: 'apple',
    appId: String(rec.trackId || ''),
    bundleId: rec.bundleId || null,
    title: rec.trackName || '',
    developer: rec.artistName || rec.sellerName || null,
    category: rec.primaryGenreName || null,
    rating: typeof rec.averageUserRating === 'number' ? Number(rec.averageUserRating.toFixed(2)) : null,
    ratingCount: typeof rec.userRatingCount === 'number' ? rec.userRatingCount : null,
    formattedPrice: rec.formattedPrice || (rec.price === 0 ? 'Free' : String(rec.price ?? '')),
    version: rec.version || null,
    storeUrl: rec.trackViewUrl || (rec.trackId ? `https://apps.apple.com/${countryCode}/app/id${rec.trackId}` : null),
  }));
}

async function fetchAppleTopCharts(type, countryCode, maxItems) {
  const feedSlug = CHART_FEEDS[type];
  const url = `https://itunes.apple.com/${countryCode}/rss/${feedSlug}/limit=${maxItems}/json`;
  const data = await fetchJson(url);
  const rawEntries = data?.feed?.entry;
  const entries = Array.isArray(rawEntries) ? rawEntries : rawEntries ? [rawEntries] : [];
  return entries.slice(0, maxItems).map((entry, i) => {
    const links = Array.isArray(entry.link) ? entry.link : entry.link ? [entry.link] : [];
    const altLink = links.find((l) => l?.attributes?.rel === 'alternate')?.attributes?.href || links[0]?.attributes?.href || null;
    return {
      rank: i + 1,
      chartType: type,
      country: countryCode,
      appId: entry?.id?.attributes?.['im:id'] || null,
      bundleId: entry?.id?.attributes?.['im:bundleId'] || null,
      title: entry?.['im:name']?.label || '',
      developer: entry?.['im:artist']?.label || null,
      category: entry?.category?.attributes?.label || null,
      formattedPrice: entry?.['im:price']?.label || null,
      releaseDate: entry?.['im:releaseDate']?.label || null,
      storeUrl: altLink,
    };
  });
}

async function main() {
  const [searchRes, chartsRes] = await Promise.allSettled([
    searchAppleApps(query, country, limit),
    fetchAppleTopCharts(chartType, country, limit),
  ]);

  const searchResults = searchRes.status === 'fulfilled' ? searchRes.value : [];
  const topCharts = chartsRes.status === 'fulfilled' ? chartsRes.value : [];

  if (searchResults.length === 0 && topCharts.length === 0) {
    throw new Error('Both Apple App Store search and Top Charts queries failed');
  }

  console.log(
    JSON.stringify(
      {
        mode: 'zero-auth-direct-mobile-app-store-demo',
        query,
        country,
        chartType,
        limit,
        searchResultsCount: searchResults.length,
        searchResults,
        searchError: searchRes.status === 'rejected' ? String(searchRes.reason?.message || searchRes.reason) : null,
        topChartsCount: topCharts.length,
        topCharts,
        chartsError: chartsRes.status === 'rejected' ? String(chartsRes.reason?.message || chartsRes.reason) : null,
        scaleWithMcp: {
          endpoint: 'https://mcp.apify.com/?tools=salmon_chaparral/mobile-app-store-intel',
          apifyStore: 'https://apify.com/salmon_chaparral/mobile-app-store-intel',
          tools: ['search_mobile_apps', 'get_app_profile', 'get_app_reviews', 'get_app_store_charts'],
          whyUpgrade:
            'Adds Google Play search, full cross-store ASO profiles (installs, IAP, release notes), and cursor-paginated user reviews with star-rating filters across both iOS and Android.',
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
