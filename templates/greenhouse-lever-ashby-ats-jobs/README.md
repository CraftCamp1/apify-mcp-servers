# Greenhouse, Lever & Ashby ATS Jobs Scraper + MCP Starter

Pull structured open roles directly from public Greenhouse, Lever, and Ashby career APIs with zero browser overhead, then scale to 7 ATS platforms (`detect_company_ats`, `extract_company_jobs`, `search_jobs_across_companies`) in **Claude Code**, **Cursor**, **n8n**, or **LangChain**.

## 1. Run Immediately (Zero Auth, Zero Dependencies)

Requires Node.js >= 20:

```bash
node templates/greenhouse-lever-ashby-ats-jobs/demo.mjs --limit 5
node templates/greenhouse-lever-ashby-ats-jobs/demo.mjs --greenhouse airbnb --ashby linear --query engineer --remote --limit 5
```

## 2. Connect Hosted Multi-ATS Career Jobs MCP

- **Apify Store:** https://apify.com/salmon_chaparral/ats-career-jobs-mcp
- **Remote Streamable HTTP Endpoint:** `https://mcp.apify.com/?tools=salmon_chaparral/ats-career-jobs-mcp`
- **Glama Connector:** https://glama.ai/mcp/connectors/io.github.CraftCamp1/ats-career-jobs-mcp
- **Official MCP Registry:** `io.github.CraftCamp1/ats-career-jobs-mcp`

### Claude Code

```bash
bash templates/greenhouse-lever-ashby-ats-jobs/claude-code.sh
```

### Cursor

Copy [`cursor-mcp.json`](./cursor-mcp.json) into `.cursor/mcp.json` (or `~/.cursor/mcp.json`) and set your Apify API token.

### n8n

Import [`n8n-workflow.json`](./n8n-workflow.json) in n8n (**Workflows -> Import from File**) and add a Header Auth credential (`Authorization: Bearer YOUR_APIFY_TOKEN`).

### LangChain (Python)

```bash
pip install langchain-mcp-adapters langgraph langchain-openai
APIFY_TOKEN=apify_api_... python templates/greenhouse-lever-ashby-ats-jobs/langchain_agent.py
```

## Why Upgrade from the Single-Board Script to the Hosted MCP Server

| Capability | Local `demo.mjs` | Hosted `ats-career-jobs-mcp` |
| :--- | :--- | :--- |
| ATS coverage | Greenhouse, Ashby, Lever (manual slugs) | 7 ATS platforms + JSON-LD career pages |
| Auto-detect ATS from domain | No | `detect_company_ats` (`stripe.com` -> `greenhouse:stripe`) |
| Cross-company keyword search | Single-run local filter | `search_jobs_across_companies` with department/location/remote filters |
| Billing | Free | $5/mo free Apify credits; Pay-Per-Event on extracted jobs only |
