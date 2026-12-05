#!/usr/bin/env node
/**
 * Buyer Cookbook Recipe 2: Polymarket vs Kalshi Live Odds & Cross-Venue Arbitrage Monitor
 * Zero-auth live local demo pulling active Polymarket Gamma and Kalshi markets,
 * normalizing YES/NO implied probabilities, and detecting cross-venue spreads.
 * Requires Node.js >= 20 and zero external dependencies.
 *
 * Usage:
 *   node recipes/polymarket-kalshi-arb-monitor.mjs
 *   node recipes/polymarket-kalshi-arb-monitor.mjs --query bitcoin --limit 10 --min-spread 1.5
 */

const args = process.argv.slice(2);
const getFlag = (name, fallback = '') => {
  const idx = args.indexOf(`--${name}`);
  return idx !== -1 && args[idx + 1] && !args[idx + 1].startsWith('--') ? args[idx + 1] : fallback;
};

const query = getFlag('query', '').trim().toLowerCase();
const limit = Math.max(1, Math.min(30, Number(getFlag('limit', '10')) || 10));
const minSpreadPct = Math.max(0, Number(getFlag('min-spread', '1')) || 1);

const STOPWORDS = new Set([
  'will', 'the', 'be', 'in', 'of', 'to', 'a', 'an', 'on', 'by', 'for', 'at', 'or', 'and', 'is', 'before', 'after',
]);

async function fetchJson(url, timeoutMs = 12000) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const res = await fetch(url, {
      signal: controller.signal,
      headers: { Accept: 'application/json', 'User-Agent': 'apify-mcp-servers-recipe/1.0' },
    });
    if (!res.ok) throw new Error(`HTTP ${res.status} from ${url}`);
    return await res.json();
  } finally {
    clearTimeout(timer);
  }
}

function tokenize(text) {
  return new Set(
    String(text || '')
      .toLowerCase()
      .replace(/[^a-z0-9\s]/g, ' ')
      .split(/\s+/)
      .filter((w) => w.length >= 3 && !STOPWORDS.has(w)),
  );
}

function jaccard(a, b) {
  if (a.size === 0 || b.size === 0) return 0;
  let inter = 0;
  for (const w of a) if (b.has(w)) inter++;
  return inter / (a.size + b.size - inter);
}

async function fetchPolymarket(maxItems) {
  const data = await fetchJson(
    `https://gamma-api.polymarket.com/markets?active=true&closed=false&order=volume24hr&ascending=false&limit=${Math.max(maxItems * 3, 30)}`,
  );
  const rows = Array.isArray(data) ? data : [];
  const parsed = rows
    .map((m) => {
      let prices = [];
      try {
        prices = typeof m.outcomePrices === 'string' ? JSON.parse(m.outcomePrices) : m.outcomePrices || [];
      } catch {
        prices = [];
      }
      const yesProb = Number(prices[0]);
      if (!Number.isFinite(yesProb)) return null;
      return {
        venue: 'polymarket',
        id: String(m.id || m.conditionId || ''),
        question: m.question || '',
        yesProbPct: Number((yesProb * 100).toFixed(2)),
        volume24hUsd: Math.round(Number(m.volume24hr || 0)),
        url: m.slug ? `https://polymarket.com/event/${m.slug}` : 'https://polymarket.com',
      };
    })
    .filter(Boolean);
  return (query ? parsed.filter((m) => m.question.toLowerCase().includes(query)) : parsed).slice(0, maxItems);
}

async function fetchKalshi(maxItems) {
  const data = await fetchJson(
    `https://api.elections.kalshi.com/trade-api/v2/markets?status=open&limit=${Math.max(maxItems * 5, 50)}`,
  );
  const rows = Array.isArray(data?.markets) ? data.markets : [];
  const parsed = rows
    .map((m) => {
      const bid = Number(m.yes_bid_dollars ?? (typeof m.yes_bid === 'number' ? m.yes_bid / 100 : NaN));
      const ask = Number(m.yes_ask_dollars ?? (typeof m.yes_ask === 'number' ? m.yes_ask / 100 : NaN));
      const last = Number(m.last_price_dollars ?? (typeof m.last_price === 'number' ? m.last_price / 100 : NaN));
      const mid =
        Number.isFinite(bid) && Number.isFinite(ask) && bid > 0 && ask > 0
          ? (bid + ask) / 2
          : Number.isFinite(last) && last > 0
            ? last
            : NaN;
      if (!Number.isFinite(mid)) return null;
      return {
        venue: 'kalshi',
        id: String(m.ticker || ''),
        question: m.title || m.subtitle || m.ticker || '',
        yesProbPct: Number((mid * 100).toFixed(2)),
        volume24hUsd: Math.round(Number(m.volume_24h || m.volume || 0)),
        url: m.event_ticker ? `https://kalshi.com/markets/${m.event_ticker}` : 'https://kalshi.com',
      };
    })
    .filter(Boolean);
  return (query ? parsed.filter((m) => m.question.toLowerCase().includes(query)) : parsed).slice(0, maxItems);
}

async function main() {
  const [polyRes, kalshiRes] = await Promise.allSettled([fetchPolymarket(limit), fetchKalshi(limit)]);
  const polymarket = polyRes.status === 'fulfilled' ? polyRes.value : [];
  const kalshi = kalshiRes.status === 'fulfilled' ? kalshiRes.value : [];

  if (polymarket.length === 0 && kalshi.length === 0) {
    throw new Error('Both Polymarket and Kalshi queries failed');
  }

  const candidateSpreads = [];
  for (const pm of polymarket) {
    const pmToks = tokenize(pm.question);
    for (const km of kalshi) {
      const sim = jaccard(pmToks, tokenize(km.question));
      if (sim >= 0.25) {
        const spreadPct = Number(Math.abs(pm.yesProbPct - km.yesProbPct).toFixed(2));
        if (spreadPct >= minSpreadPct) {
          candidateSpreads.push({
            similarity: Number(sim.toFixed(2)),
            spreadPct,
            grossArbBps: Math.round(spreadPct * 100),
            polymarket: { question: pm.question, yesProbPct: pm.yesProbPct, url: pm.url },
            kalshi: { question: km.question, yesProbPct: km.yesProbPct, url: km.url },
          });
        }
      }
    }
  }
  candidateSpreads.sort((a, b) => b.spreadPct - a.spreadPct);

  console.log(
    JSON.stringify(
      {
        recipe: 'polymarket-kalshi-arb-monitor',
        mode: 'zero-auth-local-recipe',
        query: query || null,
        minSpreadPct,
        polymarketCount: polymarket.length,
        kalshiCount: kalshi.length,
        topPolymarket: polymarket.slice(0, 5),
        topKalshi: kalshi.slice(0, 5),
        crossVenueCandidates: candidateSpreads.slice(0, 5),
        scaleWithHostedMcp: {
          endpoint: 'https://mcp.apify.com/?tools=salmon_chaparral/prediction-markets-mcp',
          claudeCodeInstall:
            'claude mcp add --transport http prediction-markets "https://mcp.apify.com/?tools=salmon_chaparral/prediction-markets-mcp"',
          freeTier: '$0 start — $5/mo free Apify credits; adds Manifold, Metaculus & live L2 orderbook depth',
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
