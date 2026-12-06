# Polymarket & Kalshi Prediction Market Scraper: Odds + MCP Starter

Get live prediction market odds from Polymarket and Kalshi with no login or API key, then connect **Claude Desktop**, **Cursor**, **Windsurf**, **VS Code**, **Cline**, **Claude Code**, **n8n**, or **LangChain** to `salmon_chaparral/prediction-markets-mcp` for cross-venue arbitrage spreads (`compare_cross_venue_odds`), L2 orderbooks (`get_market_orderbook`), Manifold, and Metaculus. $0 start, $1/1K markets.

## 1. Run Immediately (Zero Auth, Zero Dependencies)

Requires Node.js >= 20:

```bash
node templates/polymarket-kalshi-prediction-markets-mcp/demo.mjs --limit 5
node templates/polymarket-kalshi-prediction-markets-mcp/demo.mjs --query bitcoin --limit 5
```

## 2. Connect Hosted Prediction Markets MCP

- **Apify Store:** https://apify.com/salmon_chaparral/prediction-markets-mcp
- **Remote Streamable HTTP Endpoint:** `https://mcp.apify.com/?tools=salmon_chaparral/prediction-markets-mcp`
- **Synchronous RUN REST API:** `https://api.apify.com/v2/acts/salmon_chaparral~prediction-markets-mcp/run-sync-get-dataset-items`
- **Glama Connector:** https://glama.ai/mcp/connectors/io.github.CraftCamp1/prediction-markets-mcp
- **Official MCP Registry:** `io.github.CraftCamp1/prediction-markets-mcp`
- **1-Click Client Config Generator:** https://craftcamp1.github.io/apify-mcp-servers/templates/polymarket-kalshi-prediction-markets-mcp-starter.html#config-generator

### Claude Code

```bash
bash templates/polymarket-kalshi-prediction-markets-mcp/claude-code.sh
```

### Claude Desktop (`claude_desktop_config.json`)

```json
{
  "mcpServers": {
    "prediction-markets-mcp": {
      "command": "npx",
      "args": [
        "-y",
        "mcp-remote",
        "https://mcp.apify.com/?tools=salmon_chaparral/prediction-markets-mcp",
        "--header",
        "Authorization: Bearer YOUR_APIFY_TOKEN"
      ]
    }
  }
}
```

### Cursor (`.cursor/mcp.json`)

Copy [`cursor-mcp.json`](./cursor-mcp.json) into `.cursor/mcp.json` (or `~/.cursor/mcp.json`) and set your Apify API token.

### Windsurf (`~/.codeium/windsurf/mcp_config.json`)

```json
{
  "mcpServers": {
    "prediction-markets-mcp": {
      "serverUrl": "https://mcp.apify.com/?tools=salmon_chaparral/prediction-markets-mcp",
      "headers": {
        "Authorization": "Bearer YOUR_APIFY_TOKEN"
      }
    }
  }
}
```

### VS Code (`.vscode/mcp.json`)

```json
{
  "inputs": [
    {
      "id": "apify_token",
      "type": "promptString",
      "description": "Apify API Token",
      "password": true
    }
  ],
  "servers": {
    "prediction-markets-mcp": {
      "type": "http",
      "url": "https://mcp.apify.com/?tools=salmon_chaparral/prediction-markets-mcp",
      "headers": {
        "Authorization": "Bearer ${input:apify_token}"
      }
    }
  }
}
```

### Cline (`cline_mcp_settings.json`)

```json
{
  "mcpServers": {
    "prediction-markets-mcp": {
      "type": "streamableHttp",
      "url": "https://mcp.apify.com/?tools=salmon_chaparral/prediction-markets-mcp",
      "headers": {
        "Authorization": "Bearer YOUR_APIFY_TOKEN"
      }
    }
  }
}
```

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

### CrewAI (Python)

```bash
pip install crewai "crewai-tools[mcp]"
APIFY_TOKEN=apify_api_... OPENAI_API_KEY=sk-... python templates/polymarket-kalshi-prediction-markets-mcp/crewai_agent.py
```

### OpenAI Agents SDK (Python)

```bash
pip install openai-agents
APIFY_TOKEN=apify_api_... OPENAI_API_KEY=sk-... python templates/polymarket-kalshi-prediction-markets-mcp/openai_agents_sdk.py
```
