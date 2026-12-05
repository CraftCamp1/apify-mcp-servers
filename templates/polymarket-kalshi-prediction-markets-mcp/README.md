# Polymarket + Kalshi Prediction Markets Odds & Orderbooks MCP Starter

Stream live active prediction market odds from Polymarket and Kalshi with zero auth, then connect **Claude Code**, **Cursor**, **n8n**, or **LangChain** to `salmon_chaparral/prediction-markets-mcp` for cross-venue arbitrage spreads (`compare_cross_venue_odds`), L2 orderbooks (`get_market_orderbook`), Manifold, and Metaculus.

## 1. Run Immediately (Zero Auth, Zero Dependencies)

Requires Node.js >= 20:

```bash
node templates/polymarket-kalshi-prediction-markets-mcp/demo.mjs --limit 5
node templates/polymarket-kalshi-prediction-markets-mcp/demo.mjs --query bitcoin --limit 5
```

## 2. Connect Hosted Prediction Markets MCP

- **Remote Streamable HTTP Endpoint:** `https://mcp.apify.com/?tools=salmon_chaparral/prediction-markets-mcp`
- **Glama Connector:** https://glama.ai/mcp/connectors/io.github.CraftCamp1/prediction-markets-mcp
- **Official MCP Registry:** `io.github.CraftCamp1/prediction-markets-mcp`

### Claude Code

```bash
bash templates/polymarket-kalshi-prediction-markets-mcp/claude-code.sh
```

### Cursor

Copy [`cursor-mcp.json`](./cursor-mcp.json) into `.cursor/mcp.json` (or `~/.cursor/mcp.json`) and set your Apify API token.

### n8n

Import [`n8n-workflow.json`](./n8n-workflow.json) in n8n (**Workflows -> Import from File**) and configure Header Auth (`Authorization: Bearer YOUR_APIFY_TOKEN`).

### LangChain (Python)

```bash
pip install langchain-mcp-adapters langgraph langchain-openai
APIFY_TOKEN=apify_api_... python templates/polymarket-kalshi-prediction-markets-mcp/langchain_agent.py
```

## Tools Included in the Hosted MCP Server

- `search_prediction_markets` — Search active markets across Polymarket, Kalshi, Manifold, and Metaculus.
- `compare_cross_venue_odds` — Match equivalent markets across venues and compute `spreadPct` and `grossArbBps`.
- `get_market_orderbook` — Inspect live L2 bid/ask levels and top-of-book liquidity depth.
- `get_top_movers_and_volume` — Rank highest-volume and fastest-moving prediction markets.
