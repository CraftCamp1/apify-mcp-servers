# Substack Newsletters & Podcast Host RSS Email Finder + MCP Starter

Search Apple Podcasts and parse live podcast RSS feeds to extract host `<itunes:email>` contacts, owner names, and recent episodes with zero browser overhead, then scale to Substack publication search, newsletter post extraction, and Apple Podcasts reviews/charts (`search_substack_publications`, `get_substack_posts`, `search_podcasts_with_contacts`, `get_podcast_reviews_and_charts`) in **Claude Code**, **Cursor**, **n8n**, or **LangChain**.

## 1. Run Immediately (Zero Auth, Zero Dependencies)

Requires Node.js >= 20:

```bash
node templates/substack-podcast-intel/demo.mjs --limit 5
node templates/substack-podcast-intel/demo.mjs --query "saas marketing" --limit 5
```

## 2. Connect Hosted Substack & Podcast Creator Intel MCP

- **Apify Store:** https://apify.com/salmon_chaparral/substack-podcast-intel
- **Remote Streamable HTTP Endpoint:** `https://mcp.apify.com/?tools=salmon_chaparral/substack-podcast-intel`
- **Glama Connector:** https://glama.ai/mcp/connectors/io.github.CraftCamp1/substack-podcast-intel
- **Official MCP Registry:** `io.github.CraftCamp1/substack-podcast-intel`

### Claude Code

```bash
bash templates/substack-podcast-intel/claude-code.sh
```

### Cursor

Copy [`cursor-mcp.json`](./cursor-mcp.json) into `.cursor/mcp.json` (or `~/.cursor/mcp.json`) and set your Apify API token.

### n8n

Import [`n8n-workflow.json`](./n8n-workflow.json) in n8n (**Workflows -> Import from File**) and add a Header Auth credential (`Authorization: Bearer YOUR_APIFY_TOKEN`).

### LangChain (Python)

```bash
pip install langchain-mcp-adapters langgraph langchain-openai
APIFY_TOKEN=apify_api_... python templates/substack-podcast-intel/langchain_agent.py
```

## Why Upgrade from the Local Script to the Hosted MCP Server

| Capability | Local `demo.mjs` | Hosted `substack-podcast-intel` |
| :--- | :--- | :--- |
| Podcast host outreach | iTunes Search + RSS `<itunes:email>` & latest episode | Enriched cadence, transcript links, audio URLs, up to 25 shows + 20 episodes/show |
| Substack newsletter intel | Not included | `search_substack_publications` + `get_substack_posts` full post metadata & archives |
| Reviews & top charts | Not included | `get_podcast_reviews_and_charts` for Apple Podcasts country top charts & listener reviews |
| Billing | Free | $5/mo free Apify credits; Pay-Per-Event on extracted creators/posts only |
