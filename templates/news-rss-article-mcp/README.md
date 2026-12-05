# Google News RSS, Feeds & Hacker News Markdown Extractor + MCP Starter

Monitor live Google News RSS headlines and Hacker News Algolia stories with zero browser overhead, then scale to multi-feed RSS/Atom/JSON Feed parsing and clean article Markdown extraction (`search_google_news`, `read_rss_feeds`, `search_hacker_news`, `extract_article_markdown`) in **Claude Code**, **Cursor**, **n8n**, or **LangChain**.

## 1. Run Immediately (Zero Auth, Zero Dependencies)

Requires Node.js >= 20:

```bash
node templates/news-rss-article-mcp/demo.mjs --limit 5
node templates/news-rss-article-mcp/demo.mjs --query "Model Context Protocol" --limit 5
```

## 2. Connect Hosted News, RSS & Article Extractor MCP

- **Apify Store:** https://apify.com/salmon_chaparral/news-rss-article-mcp
- **Remote Streamable HTTP Endpoint:** `https://mcp.apify.com/?tools=salmon_chaparral/news-rss-article-mcp`
- **Glama Connector:** https://glama.ai/mcp/connectors/io.github.CraftCamp1/news-rss-article-mcp
- **Official MCP Registry:** `io.github.CraftCamp1/news-rss-article-mcp`

### Claude Code

```bash
bash templates/news-rss-article-mcp/claude-code.sh
```

### Cursor

Copy [`cursor-mcp.json`](./cursor-mcp.json) into `.cursor/mcp.json` (or `~/.cursor/mcp.json`) and set your Apify API token.

### n8n

Import [`n8n-workflow.json`](./n8n-workflow.json) in n8n (**Workflows -> Import from File**) and add a Header Auth credential (`Authorization: Bearer YOUR_APIFY_TOKEN`).

### LangChain (Python)

```bash
pip install langchain-mcp-adapters langgraph langchain-openai
APIFY_TOKEN=apify_api_... python templates/news-rss-article-mcp/langchain_agent.py
```

## Why Upgrade from the Local Script to the Hosted MCP Server

| Capability | Local `demo.mjs` | Hosted `news-rss-article-mcp` |
| :--- | :--- | :--- |
| News & community search | Google News RSS + Hacker News Algolia | Google News topics/countries/recency + HN Algolia + multi-feed RSS/Atom/JSON Feed auto-discovery |
| Full article extraction | Headline & URL only | `extract_article_markdown` converts full articles into clean LLM-ready Markdown |
| Deduplication & recency | Basic top-N slice | Cross-feed deduplication + `sinceHours` filtering across up to 100 items per feed |
| Billing | Free | $5/mo free Apify credits; Pay-Per-Event on extracted results only |
