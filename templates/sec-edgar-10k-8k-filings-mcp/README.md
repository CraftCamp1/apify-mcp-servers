# SEC EDGAR Filings Scraper: 10-K, XBRL, Form 4 & D + MCP Starter

Scrape official SEC EDGAR `10-K`, `10-Q`, and `8-K` filings directly from `data.sec.gov` with no API key, then connect **Claude Desktop**, **Cursor**, **Windsurf**, **VS Code**, **Cline**, **Claude Code**, **n8n**, or **LangChain** to `salmon_chaparral/sec-edgar-filings-mcp` for normalized XBRL financial statements, Form 4 insider trades, Form D startup funding leads, and EFTS full-text search. $0 start, $2/1K filings.

## 1. Run Immediately (Zero Auth, Zero Dependencies)

Requires Node.js >= 20:

```bash
node templates/sec-edgar-10k-8k-filings-mcp/demo.mjs --limit 5
node templates/sec-edgar-10k-8k-filings-mcp/demo.mjs --ticker MSFT --forms 10-K,8-K --limit 5
```

## 2. Connect Hosted SEC EDGAR Filings MCP

- **Apify Store:** https://apify.com/salmon_chaparral/sec-edgar-filings-mcp
- **Remote Streamable HTTP Endpoint:** `https://mcp.apify.com/?tools=salmon_chaparral/sec-edgar-filings-mcp`
- **Synchronous RUN REST API:** `https://api.apify.com/v2/acts/salmon_chaparral~sec-edgar-filings-mcp/run-sync-get-dataset-items`
- **Glama Connector:** https://glama.ai/mcp/connectors/io.github.CraftCamp1/sec-edgar-filings-mcp
- **Official MCP Registry:** `io.github.CraftCamp1/sec-edgar-filings-mcp`
- **1-Click Client Config Generator:** https://craftcamp1.github.io/apify-mcp-servers/templates/sec-edgar-10k-8k-filings-mcp-starter.html#config-generator

### Claude Code

```bash
bash templates/sec-edgar-10k-8k-filings-mcp/claude-code.sh
```

### Claude Desktop (`claude_desktop_config.json`)

```json
{
  "mcpServers": {
    "sec-edgar-filings-mcp": {
      "command": "npx",
      "args": [
        "-y",
        "mcp-remote",
        "https://mcp.apify.com/?tools=salmon_chaparral/sec-edgar-filings-mcp",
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
    "sec-edgar-filings-mcp": {
      "serverUrl": "https://mcp.apify.com/?tools=salmon_chaparral/sec-edgar-filings-mcp",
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
    "sec-edgar-filings-mcp": {
      "type": "http",
      "url": "https://mcp.apify.com/?tools=salmon_chaparral/sec-edgar-filings-mcp",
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
    "sec-edgar-filings-mcp": {
      "type": "streamableHttp",
      "url": "https://mcp.apify.com/?tools=salmon_chaparral/sec-edgar-filings-mcp",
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
APIFY_TOKEN=apify_api_... python templates/sec-edgar-10k-8k-filings-mcp/langchain_agent.py
```

## Tools Included in the Hosted MCP Server

- `get_company_filings` — Resolve ticker/CIK and list 10-K, 10-Q, 8-K, S-1, DEF 14A, and 13F filings with direct archive links.
- `get_xbrl_financials` — Pull normalized GAAP XBRL revenue, net income, operating cash flow, and EPS time series.
- `get_insider_form4_trades` — Track Form 4 executive/director buys, sells, prices, and share counts.
- `search_formd_funding` — Query private Reg D / Form D startup funding notices.
- `search_sec_filings_fulltext` — Run SEC EFTS full-text queries across filings.

### CrewAI (Python)

```bash
pip install crewai "crewai-tools[mcp]"
APIFY_TOKEN=apify_api_... OPENAI_API_KEY=sk-... python templates/sec-edgar-10k-8k-filings-mcp/crewai_agent.py
```

### OpenAI Agents SDK (Python)

```bash
pip install openai-agents
APIFY_TOKEN=apify_api_... OPENAI_API_KEY=sk-... python templates/sec-edgar-10k-8k-filings-mcp/openai_agents_sdk.py
```
