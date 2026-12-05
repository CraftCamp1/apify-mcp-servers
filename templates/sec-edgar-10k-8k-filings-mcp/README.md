# SEC EDGAR 10-K / 8-K Filings, XBRL & Form 4 MCP Starter

Query official SEC EDGAR `10-K`, `10-Q`, and `8-K` filings directly from `data.sec.gov` with zero API keys, then connect **Claude Code**, **Cursor**, **n8n**, or **LangChain** to `salmon_chaparral/sec-edgar-filings-mcp` for normalized XBRL financial statements, Form 4 insider trades, Form D startup raises, and EFTS full-text search.

## 1. Run Immediately (Zero Auth, Zero Dependencies)

Requires Node.js >= 20:

```bash
node templates/sec-edgar-10k-8k-filings-mcp/demo.mjs --limit 5
node templates/sec-edgar-10k-8k-filings-mcp/demo.mjs --ticker MSFT --forms 10-K,8-K --limit 5
```

## 2. Connect Hosted SEC EDGAR Filings MCP

- **Remote Streamable HTTP Endpoint:** `https://mcp.apify.com/?tools=salmon_chaparral/sec-edgar-filings-mcp`
- **Glama Connector:** https://glama.ai/mcp/connectors/io.github.CraftCamp1/sec-edgar-filings-mcp
- **Official MCP Registry:** `io.github.CraftCamp1/sec-edgar-filings-mcp`

### Claude Code

```bash
bash templates/sec-edgar-10k-8k-filings-mcp/claude-code.sh
```

### Cursor

Copy [`cursor-mcp.json`](./cursor-mcp.json) into `.cursor/mcp.json` (or `~/.cursor/mcp.json`) and set your Apify API token.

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
