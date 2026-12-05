#!/usr/bin/env node
/**
 * Zero-auth live demo: fetch active prediction market odds from Polymarket Gamma API
 * and Kalshi public Trade API v2 with zero API keys or dependencies.
 * Requires Node.js >= 20.
 *
 * Usage:
 *   node templates/polymarket-kalshi-prediction-markets-mcp/demo.mjs
 *   node templates/polymarket-kalshi-prediction-markets-mcp/demo.mjs --query fed --limit 5
 */

const args = process.argv.slice(2);
const getFlag = (name, fallback = '') => {
  const idx = args.indexOf(`--${name}`);
  return idx !== -1 && args[idx + 1] && !args[idx + 1].startsWith('--') ? args[idx + 1] : fallback;
};

const query = getFlag('query', '').toLowerCase();
const limit = Math.max(1, Math.min(25, Number(getFlag('limit', '5')) || 5));

async function fetchJson(url) {
  const res = await fetch(url, {
    headers: { Accept: 'application/json', 'User-Agent': 'apify-mcp-servers-starter/1.0' },
  });
  if (!res.ok) {
    throw new Error(`HTTP ${res.status} from ${url}`);
  }
  return res.json();
}

function parseYesPrice(outcomePrices) {
  try {
    const arr = typeof outcomePrices === 'string' ? JSON.parse(outcomePrices) : outcomePrices;
    if (Array.isArray(arr) && arr.length > 0) {
      const val = Number(arr[0]);
      return Number.isFinite(val) ? Number((val * 100).toFixed(2)) : null;
    }
  } catch {}
  return null;
}

async function fetchPolymarket() {
  const data = await fetchJson(
    'https://gamma-api.polymarket.com/markets?active=true&closed=false&limit=30&order=volume24hr&ascending=false',
  );
  return (Array.isArray(data) ? data : []).map((m) => ({
    venue: 'polymarket',
    id: String(m.id || m.conditionId || ''),
    question: m.question || '',
    yesProbPct: parseYesPrice(m.outcomePrices),
    volume24hUsd: Number(m.volume24hr || 0),
    liquidityUsd: Number(m.liquidityNum || m.liquidity || 0),
    url: m.slug ? `https://polymarket.com/event/${m.slug}` : 'https://polymarket.com',
  }));
}

async function fetchKalshi() {
  const data = await fetchJson(
    'https://api.elections.kalshi.com/trade-api/v2/markets?limit=50&status=open&mve_filter=exclude',
  );
  return (data.markets || [])
    .map((m) => {
      const yesBid = m.yes_bid_dollars != null ? Number(m.yes_bid_dollars) : (m.yes_bid != null ? Number(m.yes_bid) / 100 : null);
      const yesAsk = m.yes_ask_dollars != null ? Number(m.yes_ask_dollars) : (m.yes_ask != null ? Number(m.yes_ask) / 100 : null);
      const lastPrice = m.last_price_dollars != null ? Number(m.last_price_dollars) : (m.last_price != null ? Number(m.last_price) / 100 : null);
      const mid = yesBid != null && yesAsk != null && (yesBid > 0 || yesAsk > 0)
        ? Number((((yesBid + yesAsk) / 2) * 100).toFixed(2))
        : (lastPrice != null && lastPrice > 0 ? Number((lastPrice * 100).toFixed(2)) : null);
      return {
        venue: 'kalshi',
        ticker: m.ticker || '',
        question: m.title || m.subtitle || m.ticker || '',
        yesProbPct: mid,
        yesBid,
        yesAsk,
        volume24h: Number(m.volume_24h || m.volume || 0),
        url: m.event_ticker ? `https://kalshi.com/markets/${String(m.event_ticker).toLowerCase()}` : 'https://kalshi.com',
      };
    })
    .sort((a, b) => b.volume24h - a.volume24h);
}

async function main() {
  const [polyRes, kalshiRes] = await Promise.allSettled([fetchPolymarket(), fetchKalshi()]);

  const filterList = (items) =>
    items
      .filter((item) => (!query ? true : item.question.toLowerCase().includes(query)))
      .slice(0, limit);

  const polymarket =
    polyRes.status === 'fulfilled'
      ? { fetched: polyRes.value.length, markets: filterList(polyRes.value) }
      : { error: polyRes.reason?.message || String(polyRes.reason) };

  const kalshi =
    kalshiRes.status === 'fulfilled'
      ? { fetched: kalshiRes.value.length, markets: filterList(kalshiRes.value) }
      : { error: kalshiRes.reason?.message || String(kalshiRes.reason) };

  console.log(
    JSON.stringify(
      {
        mode: 'zero-auth-live-prediction-markets-demo',
        query: query || null,
        polymarket,
        kalshi,
        scaleWithMcp: {
          endpoint: 'https://mcp.apify.com/?tools=salmon_chaparral/prediction-markets-mcp',
          registryId: 'io.github.CraftCamp1/prediction-markets-mcp',
          glamaConnector: 'https://glama.ai/mcp/connectors/io.github.CraftCamp1/prediction-markets-mcp',
          tools: [
            'search_prediction_markets',
            'get_market_orderbook',
            'compare_cross_venue_odds',
            'get_top_movers_and_volume',
          ],
          whyUpgrade: 'Adds cross-venue contract matching & grossArbBps spread calculation, live L2 CLOB/Kalshi orderbook depth, plus Manifold and Metaculus in one MCP toolset.',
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
