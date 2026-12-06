# Chrome Extension Scraper — Firefox, VS Code & WP + MCP Starter

Scrape Firefox Add-ons (AMO) and WordPress.org plugins with zero API keys, then scale to Chrome Web Store extensions, VS Code Marketplace, written user reviews, and niche opportunity scoring (`search_extensions_plugins`, `get_extension_details`, `get_extension_reviews`, `compare_niche_opportunities`) in **Claude Desktop**, **Cursor**, **Windsurf**, **VS Code**, **Cline**, **Claude Code**, **n8n**, or **LangChain**. $0 start, $0.30/1K reviews.

## 1. Run Immediately (Zero Auth, Zero Dependencies)

Requires Node.js >= 20:

```bash
node templates/extension-plugin-intel/demo.mjs --limit 5
node templates/extension-plugin-intel/demo.mjs --query seo --limit 5
```

## 2. Connect Hosted Extension & Plugin Intel MCP

- **Apify Store:** https://apify.com/salmon_chaparral/extension-plugin-intel
- **Remote Streamable HTTP Endpoint:** `https://mcp.apify.com/?tools=salmon_chaparral/extension-plugin-intel`
- **Synchronous RUN REST API:** `https://api.apify.com/v2/acts/salmon_chaparral~extension-plugin-intel/run-sync-get-dataset-items`
- **Glama Connector:** https://glama.ai/mcp/connectors/io.github.CraftCamp1/extension-plugin-intel
- **Official MCP Registry:** `io.github.CraftCamp1/extension-plugin-intel`
- **1-Click Client Config Generator:** https://craftcamp1.github.io/apify-mcp-servers/templates/extension-plugin-intel-starter.html#config-generator

### Claude Code

```bash
bash templates/extension-plugin-intel/claude-code.sh
```

### Claude Desktop (`claude_desktop_config.json`)

```json
{
  "mcpServers": {
    "extension-plugin-intel": {
      "command": "npx",
      "args": [
        "-y",
        "mcp-remote",
        "https://mcp.apify.com/?tools=salmon_chaparral/extension-plugin-intel",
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
    "extension-plugin-intel": {
      "serverUrl": "https://mcp.apify.com/?tools=salmon_chaparral/extension-plugin-intel",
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
    "extension-plugin-intel": {
      "type": "http",
      "url": "https://mcp.apify.com/?tools=salmon_chaparral/extension-plugin-intel",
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
    "extension-plugin-intel": {
      "type": "streamableHttp",
      "url": "https://mcp.apify.com/?tools=salmon_chaparral/extension-plugin-intel",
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
APIFY_TOKEN=apify_api_... python templates/extension-plugin-intel/langchain_agent.py
```

### CrewAI (Python)

```bash
pip install crewai "crewai-tools[mcp]"
APIFY_TOKEN=apify_api_... OPENAI_API_KEY=sk-... python templates/extension-plugin-intel/crewai_agent.py
```

### OpenAI Agents SDK (Python)

```bash
pip install openai-agents
APIFY_TOKEN=apify_api_... OPENAI_API_KEY=sk-... python templates/extension-plugin-intel/openai_agents_sdk.py
```

## Why Upgrade from the Local Script to the Hosted MCP Server

| Capability | Local `demo.mjs` | Hosted `extension-plugin-intel` |
| :--- | :--- | :--- |
| Marketplace coverage | Firefox AMO + WordPress.org Plugins | Chrome Web Store + Firefox AMO + VS Code Marketplace + WordPress.org Plugins & Themes |
| User review mining | Summary ratings only | `get_extension_reviews` extracts structured written reviews from Chrome Web Store & Firefox AMO |
| Niche opportunity scoring | Sorted by users locally | `compare_niche_opportunities` scores high-install / low-rating & stale incumbents across stores |
| Billing | Free | $5/mo free Apify credits; Pay-Per-Event (404/not-found IDs never billed) |
