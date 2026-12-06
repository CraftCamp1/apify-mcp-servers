# Apple App Store & Google Play Intel, Charts & Reviews + MCP Starter

Search live Apple App Store apps and pull country Top Free, Top Paid, or Top Grossing charts with zero browser overhead, then scale to cross-store iOS + Google Play ASO profiles and star-filtered paginated user reviews (`search_mobile_apps`, `get_app_profile`, `get_app_reviews`, `get_app_store_charts`) in **Claude Desktop**, **Cursor**, **Windsurf**, **VS Code**, **Cline**, **Claude Code**, **n8n**, or **LangChain**.

## 1. Run Immediately (Zero Auth, Zero Dependencies)

Requires Node.js >= 20:

```bash
node templates/mobile-app-store-intel/demo.mjs --limit 5
node templates/mobile-app-store-intel/demo.mjs --query "habit tracker" --country us --chart topfree --limit 5
```

## 2. Connect Hosted Mobile App Store Intel MCP

- **Apify Store:** https://apify.com/salmon_chaparral/mobile-app-store-intel
- **Remote Streamable HTTP Endpoint:** `https://mcp.apify.com/?tools=salmon_chaparral/mobile-app-store-intel`
- **Synchronous RUN REST API:** `https://api.apify.com/v2/acts/salmon_chaparral~mobile-app-store-intel/run-sync-get-dataset-items`
- **Glama Connector:** https://glama.ai/mcp/connectors/io.github.CraftCamp1/mobile-app-store-intel
- **Official MCP Registry:** `io.github.CraftCamp1/mobile-app-store-intel`
- **1-Click Client Config Generator:** https://craftcamp1.github.io/apify-mcp-servers/templates/mobile-app-store-intel-starter.html#config-generator

### Claude Code

```bash
bash templates/mobile-app-store-intel/claude-code.sh
```

### Claude Desktop (`claude_desktop_config.json`)

```json
{
  "mcpServers": {
    "mobile-app-store-intel": {
      "command": "npx",
      "args": [
        "-y",
        "mcp-remote",
        "https://mcp.apify.com/?tools=salmon_chaparral/mobile-app-store-intel",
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
    "mobile-app-store-intel": {
      "serverUrl": "https://mcp.apify.com/?tools=salmon_chaparral/mobile-app-store-intel",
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
    "mobile-app-store-intel": {
      "type": "http",
      "url": "https://mcp.apify.com/?tools=salmon_chaparral/mobile-app-store-intel",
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
    "mobile-app-store-intel": {
      "type": "streamableHttp",
      "url": "https://mcp.apify.com/?tools=salmon_chaparral/mobile-app-store-intel",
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
APIFY_TOKEN=apify_api_... python templates/mobile-app-store-intel/langchain_agent.py
```

### CrewAI (Python)

```bash
pip install crewai "crewai-tools[mcp]"
APIFY_TOKEN=apify_api_... OPENAI_API_KEY=sk-... python templates/mobile-app-store-intel/crewai_agent.py
```

### OpenAI Agents SDK (Python)

```bash
pip install openai-agents
APIFY_TOKEN=apify_api_... OPENAI_API_KEY=sk-... python templates/mobile-app-store-intel/openai_agents_sdk.py
```

## Why Upgrade from the Local Script to the Hosted MCP Server

| Capability | Local `demo.mjs` | Hosted `mobile-app-store-intel` |
| :--- | :--- | :--- |
| Store coverage | Apple App Store search & charts only | Both Apple App Store and Google Play normalized in one schema |
| User review mining | Not included | `get_app_reviews` with `minRating`/`maxRating` filters, sort modes, and cursor pagination |
| Full ASO profile | Basic search metadata | Full description, release notes, installs, IAP flags, version history, and developer metadata |
| Billing | Free | $5/mo free Apify credits; Pay-Per-Event (404s never billed) |
