# Shopify Store Intel, App Stack & Catalog Scraper + MCP Starter

Verify Shopify storefronts, detect installed apps and pixels, and extract live product pricing and inventory directly from `/products.json` with zero browser overhead, then scale to 120+ Shopify app/pixel signatures (`profile_shopify_store`, `detect_shopify_apps`, `extract_shopify_products`) in **Claude Code**, **Cursor**, **n8n**, or **LangChain**.

## 1. Run Immediately (Zero Auth, Zero Dependencies)

Requires Node.js >= 20:

```bash
node templates/shopify-store-intel/demo.mjs --limit 5
node templates/shopify-store-intel/demo.mjs --store allbirds.com --limit 5
```

## 2. Connect Hosted Shopify Store Intel MCP

- **Apify Store:** https://apify.com/salmon_chaparral/shopify-store-intel
- **Remote Streamable HTTP Endpoint:** `https://mcp.apify.com/?tools=salmon_chaparral/shopify-store-intel`
- **Synchronous RUN REST API:** `https://api.apify.com/v2/acts/salmon_chaparral~shopify-store-intel/run-sync-get-dataset-items`
- **Glama Connector:** https://glama.ai/mcp/connectors/io.github.CraftCamp1/shopify-store-intel
- **Official MCP Registry:** `io.github.CraftCamp1/shopify-store-intel`
- **1-Click Client Config Generator:** https://craftcamp1.github.io/apify-mcp-servers/templates/shopify-store-intel-starter.html#config-generator

### Claude Code

```bash
bash templates/shopify-store-intel/claude-code.sh
```

### Claude Desktop (`claude_desktop_config.json`)

```json
{
  "mcpServers": {
    "shopify-store-intel": {
      "command": "npx",
      "args": [
        "-y",
        "mcp-remote",
        "https://mcp.apify.com/?tools=salmon_chaparral/shopify-store-intel",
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
    "shopify-store-intel": {
      "serverUrl": "https://mcp.apify.com/?tools=salmon_chaparral/shopify-store-intel",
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
    "shopify-store-intel": {
      "type": "http",
      "url": "https://mcp.apify.com/?tools=salmon_chaparral/shopify-store-intel",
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
    "shopify-store-intel": {
      "type": "streamableHttp",
      "url": "https://mcp.apify.com/?tools=salmon_chaparral/shopify-store-intel",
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
APIFY_TOKEN=apify_api_... python templates/shopify-store-intel/langchain_agent.py
```

### CrewAI (Python)

```bash
pip install crewai "crewai-tools[mcp]"
APIFY_TOKEN=apify_api_... OPENAI_API_KEY=sk-... python templates/shopify-store-intel/crewai_agent.py
```

### OpenAI Agents SDK (Python)

```bash
pip install openai-agents
APIFY_TOKEN=apify_api_... OPENAI_API_KEY=sk-... python templates/shopify-store-intel/openai_agents_sdk.py
```

## Why Upgrade from the Single-Store Script to the Hosted MCP Server

| Capability | Local `demo.mjs` | Hosted `shopify-store-intel` |
| :--- | :--- | :--- |
| App & pixel signatures | 15 common apps/pixels | 120+ Shopify ecosystem tools (Email/SMS, Reviews, Subscriptions, Loyalty, BNPL, Support, Ads) |
| Catalog pagination & analytics | First page of `/products.json` | Paginated up to 2,500 products + `/collections.json` + `/sitemap.xml` pricing/inventory metrics |
| Store contacts & metadata | Storefront HTML & currency | Theme, shopId, country, emails, phones, and social profiles |
| Billing | Free | $5/mo free Apify credits; Pay-Per-Event (non-Shopify/404 domains never billed) |
