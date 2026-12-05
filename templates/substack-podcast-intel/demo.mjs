#!/usr/bin/env node
/**
 * Zero-auth live demo: search public Apple Podcasts via iTunes Search API and parse
 * each show's live RSS feed to extract host <itunes:email>, owner name, and latest episodes.
 * Requires Node.js >= 20 and zero external dependencies.
 *
 * Usage:
 *   node templates/substack-podcast-intel/demo.mjs
 *   node templates/substack-podcast-intel/demo.mjs --query "saas founders" --limit 5
 */

const args = process.argv.slice(2);
const getFlag = (name, fallback = '') => {
  const idx = args.indexOf(`--${name}`);
  return idx !== -1 && args[idx + 1] && !args[idx + 1].startsWith('--') ? args[idx + 1] : fallback;
};

const query = getFlag('query', 'developer tools');
const country = getFlag('country', 'us').toLowerCase();
const limit = Math.max(1, Math.min(10, Number(getFlag('limit', '5')) || 5));

function decodeXml(str) {
  return str
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .trim();
}

async function fetchWithTimeout(url, accept, timeoutMs = 8000) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const res = await fetch(url, {
      redirect: 'follow',
      signal: controller.signal,
      headers: { Accept: accept, 'User-Agent': 'apify-mcp-servers-starter/1.0' },
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return res;
  } finally {
    clearTimeout(timer);
  }
}

async function enrichShow(item) {
  const base = {
    podcastId: String(item.collectionId || ''),
    name: item.collectionName || item.trackName || '',
    artist: item.artistName || null,
    primaryGenre: item.primaryGenreName || null,
    trackCount: item.trackCount ?? null,
    feedUrl: item.feedUrl || null,
    appleUrl: item.collectionViewUrl || null,
    hostEmail: null,
    ownerName: null,
    latestEpisodeTitle: null,
    latestEpisodeDate: null,
  };
  if (!base.feedUrl) return base;
  try {
    const xml = await (await fetchWithTimeout(base.feedUrl, 'application/rss+xml,application/xml,text/xml', 7000)).text();
    const emailMatch =
      xml.match(/<itunes:email>([\s\S]*?)<\/itunes:email>/i) ||
      xml.match(/<managingEditor>([\s\S]*?)<\/managingEditor>/i);
    const ownerMatch = xml.match(/<itunes:name>([\s\S]*?)<\/itunes:name>/i);
    const firstItem = (xml.match(/<item>([\s\S]*?)<\/item>/i) || [])[1] || '';
    const epTitle = (firstItem.match(/<title>([\s\S]*?)<\/title>/i) || [])[1] || '';
    const epDate = (firstItem.match(/<pubDate>([\s\S]*?)<\/pubDate>/i) || [])[1] || '';

    base.hostEmail = emailMatch ? decodeXml(emailMatch[1]) : null;
    base.ownerName = ownerMatch ? decodeXml(ownerMatch[1]) : null;
    base.latestEpisodeTitle = epTitle ? decodeXml(epTitle) : null;
    base.latestEpisodeDate = epDate ? decodeXml(epDate) : null;
  } catch (err) {
    base.feedError = err instanceof Error ? err.message : String(err);
  }
  return base;
}

async function main() {
  const searchUrl = `https://itunes.apple.com/search?media=podcast&entity=podcast&country=${encodeURIComponent(country)}&limit=${limit}&term=${encodeURIComponent(query)}`;
  const data = await (await fetchWithTimeout(searchUrl, 'application/json')).json();
  const rawResults = Array.isArray(data.results) ? data.results.slice(0, limit) : [];
  const shows = await Promise.all(rawResults.map(enrichShow));

  console.log(
    JSON.stringify(
      {
        mode: 'zero-auth-direct-podcast-rss-demo',
        query,
        country,
        showsCount: shows.length,
        showsWithHostEmail: shows.filter((s) => Boolean(s.hostEmail)).length,
        shows,
        scaleWithMcp: {
          endpoint: 'https://mcp.apify.com/?tools=salmon_chaparral/substack-podcast-intel',
          apifyStore: 'https://apify.com/salmon_chaparral/substack-podcast-intel',
          tools: [
            'search_substack_publications',
            'get_substack_posts',
            'search_podcasts_with_contacts',
            'get_podcast_reviews_and_charts',
          ],
          whyUpgrade:
            'Adds Substack newsletter discovery & post extraction, podcast cadence/transcript links, and Apple Podcasts listener reviews & country top charts.',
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
