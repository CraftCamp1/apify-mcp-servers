# Google News & RSS Feed Scraper: Articles to Markdown + MCP Starter

Scrape live Google News RSS headlines and Hacker News Algolia stories with zero API keys, then scale to multi-feed RSS/Atom/JSON Feed aggregation and clean Markdown article bodies (`search_google_news`, `read_rss_feeds`, `search_hacker_news`, `extract_article_markdown`) in **Claude Desktop**, **Cursor**, **Windsurf**, **VS Code**, **Cline**, **Claude Code**, **n8n**, or **LangChain**. $0 start, $0.50/1K news items.

## 1. Run Immediately (Zero Auth, Zero Dependencies)

Requires Node.js >= 20:

```bash
node templates/news-rss-article-mcp/demo.mjs --limit 5
node templates/news-rss-article-mcp/demo.mjs --query "Model Context Protocol" --limit 5
```

## 2. Connect Hosted News, RSS & Article Extractor MCP

- **Apify Store:** https://apify.com/salmon_chaparral/news-rss-article-mcp
- **Remote Streamable HTTP Endpoint:** `https://mcp.apify.com/?tools=salmon_chaparral/news-rss-article-mcp`
- **Synchronous RUN REST API:** `https://api.apify.com/v2/acts/salmon_chaparral~news-rss-article-mcp/run-sync-get-dataset-items`
- **Glama Connector:** https://glama.ai/mcp/connectors/io.github.CraftCamp1/news-rss-article-mcp
- **Official MCP Registry:** `io.github.CraftCamp1/news-rss-article-mcp`
- **1-Click Client Config Generator:** https://craftcamp1.github.io/apify-mcp-servers/templates/news-rss-article-mcp-starter.html#config-generator

### Claude Code

```bash
bash templates/news-rss-article-mcp/claude-code.sh
```

### Claude Desktop (`claude_desktop_config.json`)

```json
{
  "mcpServers": {
    "news-rss-article-mcp": {
      "command": "npx",
      "args": [
        "-y",
        "mcp-remote",
        "https://mcp.apify.com/?tools=salmon_chaparral/news-rss-article-mcp",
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
    "news-rss-article-mcp": {
      "serverUrl": "https://mcp.apify.com/?tools=salmon_chaparral/news-rss-article-mcp",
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
    "news-rss-article-mcp": {
      "type": "http",
      "url": "https://mcp.apify.com/?tools=salmon_chaparral/news-rss-article-mcp",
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
    "news-rss-article-mcp": {
      "type": "streamableHttp",
      "url": "https://mcp.apify.com/?tools=salmon_chaparral/news-rss-article-mcp",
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
APIFY_TOKEN=apify_api_... python templates/news-rss-article-mcp/langchain_agent.py
```

### CrewAI (Python)

```bash
pip install crewai "crewai-tools[mcp]"
APIFY_TOKEN=apify_api_... OPENAI_API_KEY=sk-... python templates/news-rss-article-mcp/crewai_agent.py
```

### OpenAI Agents SDK (Python)

```bash
pip install openai-agents
APIFY_TOKEN=apify_api_... OPENAI_API_KEY=sk-... python templates/news-rss-article-mcp/openai_agents_sdk.py
```

## Why Upgrade from the Local Script to the Hosted MCP Server

| Capability | Local `demo.mjs` | Hosted `news-rss-article-mcp` |
| :--- | :--- | :--- |
| News & community search | Google News RSS + Hacker News Algolia | Google News topics/countries/recency + HN Algolia + multi-feed RSS/Atom/JSON Feed auto-discovery |
| Full article extraction | Headline & URL only | `extract_article_markdown` converts full articles into clean LLM-ready Markdown |
| Deduplication & recency | Basic top-N slice | Cross-feed deduplication + `sinceHours` filtering across up to 100 items per feed |
| Billing | Free | $5/mo free Apify credits; Pay-Per-Event on extracted results only |
