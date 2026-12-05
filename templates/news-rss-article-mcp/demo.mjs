#!/usr/bin/env node
/**
 * Zero-auth live demo: fetch live Google News RSS headlines and Hacker News Algolia stories.
 * Requires Node.js >= 20 and zero external dependencies.
 *
 * Usage:
 *   node templates/news-rss-article-mcp/demo.mjs
 *   node templates/news-rss-article-mcp/demo.mjs --query "AI agents" --limit 5
 */

const args = process.argv.slice(2);
const getFlag = (name, fallback = '') => {
  const idx = args.indexOf(`--${name}`);
  return idx !== -1 && args[idx + 1] && !args[idx + 1].startsWith('--') ? args[idx + 1] : fallback;
};

const query = getFlag('query', 'artificial intelligence');
const limit = Math.max(1, Math.min(25, Number(getFlag('limit', '5')) || 5));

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

async function fetchWithTimeout(url, accept, timeoutMs = 10000) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const res = await fetch(url, {
      signal: controller.signal,
      headers: { Accept: accept, 'User-Agent': 'apify-mcp-servers-starter/1.0' },
    });
    if (!res.ok) throw new Error(`HTTP ${res.status} from ${url}`);
    return res;
  } finally {
    clearTimeout(timer);
  }
}

async function fetchGoogleNews(q, maxItems) {
  const url = `https://news.google.com/rss/search?q=${encodeURIComponent(q)}&hl=en-US&gl=US&ceid=US:en`;
  const xml = await (await fetchWithTimeout(url, 'application/rss+xml,application/xml,text/xml')).text();
  const items = [];
  for (const match of xml.matchAll(/<item>([\s\S]*?)<\/item>/gi)) {
    if (items.length >= maxItems) break;
    const block = match[1];
    const title = decodeXml((block.match(/<title>([\s\S]*?)<\/title>/i) || [])[1] || '');
    const link = decodeXml((block.match(/<link>([\s\S]*?)<\/link>/i) || [])[1] || '');
    const pubDate = decodeXml((block.match(/<pubDate>([\s\S]*?)<\/pubDate>/i) || [])[1] || '');
    const source = decodeXml((block.match(/<source[^>]*>([\s\S]*?)<\/source>/i) || [])[1] || '');
    items.push({ title, source: source || null, pubDate: pubDate || null, url: link });
  }
  return items;
}

async function fetchHackerNews(q, maxItems) {
  const url = `https://hn.algolia.com/api/v1/search?query=${encodeURIComponent(q)}&tags=story&hitsPerPage=${maxItems}`;
  const data = await (await fetchWithTimeout(url, 'application/json')).json();
  return (data.hits || []).slice(0, maxItems).map((hit) => ({
    objectId: String(hit.objectID || ''),
    title: hit.title || '',
    author: hit.author || null,
    points: hit.points ?? 0,
    comments: hit.num_comments ?? 0,
    createdAt: hit.created_at || null,
    url: hit.url || `https://news.ycombinator.com/item?id=${hit.objectID}`,
  }));
}

async function main() {
  const [gnewsRes, hnRes] = await Promise.allSettled([
    fetchGoogleNews(query, limit),
    fetchHackerNews(query, limit),
  ]);

  const googleNews = gnewsRes.status === 'fulfilled' ? gnewsRes.value : [];
  const hackerNews = hnRes.status === 'fulfilled' ? hnRes.value : [];

  if (googleNews.length === 0 && hackerNews.length === 0) {
    throw new Error('Both Google News RSS and Hacker News Algolia queries failed');
  }

  console.log(
    JSON.stringify(
      {
        mode: 'zero-auth-direct-news-rss-hn-demo',
        query,
        limit,
        googleNewsCount: googleNews.length,
        googleNews,
        googleNewsError: gnewsRes.status === 'rejected' ? String(gnewsRes.reason?.message || gnewsRes.reason) : null,
        hackerNewsCount: hackerNews.length,
        hackerNews,
        hackerNewsError: hnRes.status === 'rejected' ? String(hnRes.reason?.message || hnRes.reason) : null,
        scaleWithMcp: {
          endpoint: 'https://mcp.apify.com/?tools=salmon_chaparral/news-rss-article-mcp',
          apifyStore: 'https://apify.com/salmon_chaparral/news-rss-article-mcp',
          tools: ['search_google_news', 'read_rss_feeds', 'search_hacker_news', 'extract_article_markdown'],
          whyUpgrade:
            'Adds multi-feed RSS/Atom/JSON Feed auto-discovery, sinceHours recency filtering, deduplication, and clean LLM-ready Markdown article extraction.',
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
