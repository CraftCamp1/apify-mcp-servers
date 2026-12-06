# Technical SEO, XML Sitemap & llms.txt AI Readiness Auditor + MCP Starter

Audit live technical SEO tags, check `robots.txt` AI crawler directives (`GPTBot`, `ClaudeBot`, `PerplexityBot`, `OAI-SearchBot`, `Google-Extended`), and validate `/llms.txt` & `/llms-full.txt` against soft-404 HTML traps with zero browser overhead, then scale with `audit_page_seo`, `audit_ai_readiness`, and `extract_sitemap_urls` in **Claude Code**, **Cursor**, **n8n**, or **LangChain**.

## 1. Run Immediately (Zero Auth, Zero Dependencies)

Requires Node.js >= 20:

```bash
node templates/seo-llms-auditor/demo.mjs
node templates/seo-llms-auditor/demo.mjs --url https://docs.stripe.com
```

## 2. Connect Hosted Technical SEO & `llms.txt` AI Auditor MCP

- **Apify Store:** https://apify.com/salmon_chaparral/seo-llms-auditor
- **Remote Streamable HTTP Endpoint:** `https://mcp.apify.com/?tools=salmon_chaparral/seo-llms-auditor`
- **Synchronous RUN REST API:** `https://api.apify.com/v2/acts/salmon_chaparral~seo-llms-auditor/run-sync-get-dataset-items`
- **Glama Connector:** https://glama.ai/mcp/connectors/io.github.CraftCamp1/seo-llms-auditor
- **Official MCP Registry:** `io.github.CraftCamp1/seo-llms-auditor`
- **1-Click Client Config Generator:** https://craftcamp1.github.io/apify-mcp-servers/templates/seo-llms-auditor-starter.html#config-generator

### Claude Code

```bash
bash templates/seo-llms-auditor/claude-code.sh
```

### Claude Desktop (`claude_desktop_config.json`)

```json
{
  "mcpServers": {
    "seo-llms-auditor": {
      "command": "npx",
      "args": [
        "-y",
        "mcp-remote",
        "https://mcp.apify.com/?tools=salmon_chaparral/seo-llms-auditor",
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
    "seo-llms-auditor": {
      "serverUrl": "https://mcp.apify.com/?tools=salmon_chaparral/seo-llms-auditor",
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
    "seo-llms-auditor": {
      "type": "http",
      "url": "https://mcp.apify.com/?tools=salmon_chaparral/seo-llms-auditor",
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
    "seo-llms-auditor": {
      "type": "streamableHttp",
      "url": "https://mcp.apify.com/?tools=salmon_chaparral/seo-llms-auditor",
      "headers": {
        "Authorization": "Bearer YOUR_APIFY_TOKEN"
      }
    }
  }
}
```

### n8n

Import [`n8n-workflow.json`](./n8n-workflow.json) in n8n (**Workflows -> Import from File**) and add a Header Auth credential (`Authorization: Bearer YOUR_APIFY_TOKEN`).

### LangChain (Python)

```bash
pip install langchain-mcp-adapters langgraph langchain-openai
APIFY_TOKEN=apify_api_... python templates/seo-llms-auditor/langchain_agent.py
```

### CrewAI (Python)

```bash
pip install crewai "crewai-tools[mcp]"
APIFY_TOKEN=apify_api_... OPENAI_API_KEY=sk-... python templates/seo-llms-auditor/crewai_agent.py
```

### OpenAI Agents SDK (Python)

```bash
pip install openai-agents
APIFY_TOKEN=apify_api_... OPENAI_API_KEY=sk-... python templates/seo-llms-auditor/openai_agents_sdk.py
```

## Why Upgrade from the Single-Site Script to the Hosted MCP Server

| Capability | Local `demo.mjs` | Hosted `seo-llms-auditor` |
| :--- | :--- | :--- |
| Technical SEO checks | Title, meta description, canonical, H1, JSON-LD types | Redirect hops, TTFB, security/cache headers, hreflang, heading gaps, image alt audit, broken-link sampling, 0–100 `seoScore` |
| AI crawler & `llms.txt` audit | `robots.txt` rules + `/llms.txt` soft-404 check | Full 9-bot AI crawler matrix, Markdown section validation, 0–100 `aiReadinessScore` + `aiIssues` |
| XML sitemap extraction | `Sitemap:` URL list from `robots.txt` | Recursive sitemap index + gzipped `.xml.gz` extraction up to 5,000 URLs |
| Billing | Free | $5/mo free Apify credits; Pay-Per-Event (unreachable targets never billed) |
