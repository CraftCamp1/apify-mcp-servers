# Chrome, Firefox, VS Code & WordPress Extension / Plugin Intel + MCP Starter

Mine high-install, low-rating browser extensions and WordPress plugins directly from public Firefox Add-ons (AMO) and WordPress.org APIs with zero browser overhead, then scale to Chrome Web Store + VS Code Marketplace search, written review mining, and niche opportunity scoring (`search_extensions_plugins`, `get_extension_details`, `get_extension_reviews`, `compare_niche_opportunities`) in **Claude Code**, **Cursor**, **n8n**, or **LangChain**.

## 1. Run Immediately (Zero Auth, Zero Dependencies)

Requires Node.js >= 20:

```bash
node templates/extension-plugin-intel/demo.mjs --limit 5
node templates/extension-plugin-intel/demo.mjs --query seo --limit 5
```

## 2. Connect Hosted Extension & Plugin Intel MCP

- **Apify Store:** https://apify.com/salmon_chaparral/extension-plugin-intel
- **Remote Streamable HTTP Endpoint:** `https://mcp.apify.com/?tools=salmon_chaparral/extension-plugin-intel`
- **Glama Connector:** https://glama.ai/mcp/connectors/io.github.CraftCamp1/extension-plugin-intel
- **Official MCP Registry:** `io.github.CraftCamp1/extension-plugin-intel`

### Claude Code

```bash
bash templates/extension-plugin-intel/claude-code.sh
```

### Cursor

Copy [`cursor-mcp.json`](./cursor-mcp.json) into `.cursor/mcp.json` (or `~/.cursor/mcp.json`) and set your Apify API token.

### n8n

Import [`n8n-workflow.json`](./n8n-workflow.json) in n8n (**Workflows -> Import from File**) and add a Header Auth credential (`Authorization: Bearer YOUR_APIFY_TOKEN`).

### LangChain (Python)

```bash
pip install langchain-mcp-adapters langgraph langchain-openai
APIFY_TOKEN=apify_api_... python templates/extension-plugin-intel/langchain_agent.py
```

## Why Upgrade from the Local Script to the Hosted MCP Server

| Capability | Local `demo.mjs` | Hosted `extension-plugin-intel` |
| :--- | :--- | :--- |
| Marketplace coverage | Firefox AMO + WordPress.org Plugins | Chrome Web Store + Firefox AMO + VS Code Marketplace + WordPress.org Plugins & Themes |
| User review mining | Summary ratings only | `get_extension_reviews` extracts structured written reviews from Chrome Web Store & Firefox AMO |
| Niche opportunity scoring | Sorted by users locally | `compare_niche_opportunities` scores high-install / low-rating & stale incumbents across stores |
| Billing | Free | $5/mo free Apify credits; Pay-Per-Event (404/not-found IDs never billed) |
