# Substack Scraper & Apple Podcasts: Posts, RSS & Emails + MCP Starter

Scrape Apple Podcasts and live podcast RSS feeds for verified host `<itunes:email>` contacts with zero API keys, then scale to Substack newsletters, full Markdown posts, and Apple Podcasts top charts & listener reviews (`search_substack_publications`, `get_substack_posts`, `search_podcasts_with_contacts`, `get_podcast_reviews_and_charts`) in **Claude Desktop**, **Cursor**, **Windsurf**, **VS Code**, **Cline**, **Claude Code**, **n8n**, or **LangChain**. $0 start, $0.80/1K posts.

## 1. Run Immediately (Zero Auth, Zero Dependencies)

Requires Node.js >= 20:

```bash
node templates/substack-podcast-intel/demo.mjs --limit 5
node templates/substack-podcast-intel/demo.mjs --query "saas marketing" --limit 5
```

## 2. Connect Hosted Substack & Podcast Creator Intel MCP

- **Apify Store:** https://apify.com/salmon_chaparral/substack-podcast-intel
- **Remote Streamable HTTP Endpoint:** `https://mcp.apify.com/?tools=salmon_chaparral/substack-podcast-intel`
- **Synchronous RUN REST API:** `https://api.apify.com/v2/acts/salmon_chaparral~substack-podcast-intel/run-sync-get-dataset-items`
- **Glama Connector:** https://glama.ai/mcp/connectors/io.github.CraftCamp1/substack-podcast-intel
- **Official MCP Registry:** `io.github.CraftCamp1/substack-podcast-intel`
- **1-Click Client Config Generator:** https://craftcamp1.github.io/apify-mcp-servers/templates/substack-podcast-intel-starter.html#config-generator

### Claude Code

```bash
bash templates/substack-podcast-intel/claude-code.sh
```

### Claude Desktop (`claude_desktop_config.json`)

```json
{
  "mcpServers": {
    "substack-podcast-intel": {
      "command": "npx",
      "args": [
        "-y",
        "mcp-remote",
        "https://mcp.apify.com/?tools=salmon_chaparral/substack-podcast-intel",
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
    "substack-podcast-intel": {
      "serverUrl": "https://mcp.apify.com/?tools=salmon_chaparral/substack-podcast-intel",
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
    "substack-podcast-intel": {
      "type": "http",
      "url": "https://mcp.apify.com/?tools=salmon_chaparral/substack-podcast-intel",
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
    "substack-podcast-intel": {
      "type": "streamableHttp",
      "url": "https://mcp.apify.com/?tools=salmon_chaparral/substack-podcast-intel",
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
APIFY_TOKEN=apify_api_... python templates/substack-podcast-intel/langchain_agent.py
```

### CrewAI (Python)

```bash
pip install crewai "crewai-tools[mcp]"
APIFY_TOKEN=apify_api_... OPENAI_API_KEY=sk-... python templates/substack-podcast-intel/crewai_agent.py
```

### OpenAI Agents SDK (Python)

```bash
pip install openai-agents
APIFY_TOKEN=apify_api_... OPENAI_API_KEY=sk-... python templates/substack-podcast-intel/openai_agents_sdk.py
```

## Why Upgrade from the Local Script to the Hosted MCP Server

| Capability | Local `demo.mjs` | Hosted `substack-podcast-intel` |
| :--- | :--- | :--- |
| Podcast host outreach | iTunes Search + RSS `<itunes:email>` & latest episode | Enriched cadence, transcript links, audio URLs, up to 25 shows + 20 episodes/show |
| Substack newsletter intel | Not included | `search_substack_publications` + `get_substack_posts` full post metadata & archives |
| Reviews & top charts | Not included | `get_podcast_reviews_and_charts` for Apple Podcasts country top charts & listener reviews |
| Billing | Free | $5/mo free Apify credits; Pay-Per-Event on extracted creators/posts only |
