# Buyer Cookbook Recipes (Zero-Auth Local + Hosted MCP)

Three production-ready, zero-dependency Node.js (>= 20) workflow scripts you can run right now with **$0 spend and no API key**, then scale in Claude Desktop, Cursor, Windsurf, VS Code, Cline, or Claude Code using **$5/mo free Apify credits** ($0 start, Pay-Per-Event on returned records only).

| Recipe | Instant Zero-Auth Run | Hosted MCP Server(s) |
| :--- | :--- | :--- |
| **[Shopify + Domain B2B Lead Enrichment](./shopify-domain-b2b-enrichment.mjs)** | `node recipes/shopify-domain-b2b-enrichment.mjs` | `shopify-store-intel` + `domain-contact-tech-enricher` |
| **[Polymarket vs Kalshi Live Odds Arb Monitor](./polymarket-kalshi-arb-monitor.mjs)** | `node recipes/polymarket-kalshi-arb-monitor.mjs` | `prediction-markets-mcp` |
| **[`llms.txt` + GEO/AEO CI Readiness Auditor](./llms-txt-geo-aeo-ci-auditor.mjs)** | `node recipes/llms-txt-geo-aeo-ci-auditor.mjs --min-score 70` | `seo-llms-auditor` |

## Upgrade Any Recipe to Hosted MCP ($0 Start / $5 Free Credits)

```bash
# 1. Shopify + Domain B2B Lead Enrichment bundle
claude mcp add --transport http shopify-b2b-leads \
  "https://mcp.apify.com/?tools=salmon_chaparral/shopify-store-intel,salmon_chaparral/domain-contact-tech-enricher"

# 2. Polymarket + Kalshi + Manifold + Metaculus Odds & L2 Orderbooks
claude mcp add --transport http prediction-markets \
  "https://mcp.apify.com/?tools=salmon_chaparral/prediction-markets-mcp"

# 3. Technical SEO, XML Sitemaps & llms.txt GEO/AEO Auditor
claude mcp add --transport http seo-llms-auditor \
  "https://mcp.apify.com/?tools=salmon_chaparral/seo-llms-auditor"
```

Need 1-click JSON configs for **Claude Desktop**, **Cursor**, **Windsurf**, **VS Code Copilot**, or **Cline**? Open the [1-Click MCP Client Config Generator](https://craftcamp1.github.io/apify-mcp-servers/#config-generator).

## Framework Buyer Starters (All 10 Live Public Actors — 10×4 = 40 Starters)

Copy-paste **LangChain**, **CrewAI**, **n8n**, and **OpenAI Agents SDK** starter templates for all 10 live public Apify MCP Actors ($0 start, `$5/mo` free credits):

| Live Public Actor | LangChain | CrewAI | OpenAI Agents SDK | n8n Workflow | Live Starter Page |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **`ats-career-jobs-mcp`** | [`langchain_agent.py`](../templates/greenhouse-lever-ashby-ats-jobs/langchain_agent.py) | [`crewai_agent.py`](../templates/greenhouse-lever-ashby-ats-jobs/crewai_agent.py) | [`openai_agents_sdk.py`](../templates/greenhouse-lever-ashby-ats-jobs/openai_agents_sdk.py) | [`n8n-workflow.json`](../templates/greenhouse-lever-ashby-ats-jobs/n8n-workflow.json) | [Starter](https://craftcamp1.github.io/apify-mcp-servers/templates/greenhouse-lever-ashby-ats-jobs-starter.html) |
| **`domain-contact-tech-enricher`** | [`langchain_agent.py`](../templates/domain-contact-tech-enricher/langchain_agent.py) | [`crewai_agent.py`](../templates/domain-contact-tech-enricher/crewai_agent.py) | [`openai_agents_sdk.py`](../templates/domain-contact-tech-enricher/openai_agents_sdk.py) | [`n8n-workflow.json`](../templates/domain-contact-tech-enricher/n8n-workflow.json) | [Starter](https://craftcamp1.github.io/apify-mcp-servers/templates/domain-contact-tech-enricher-starter.html) |
| **`shopify-store-intel`** | [`langchain_agent.py`](../templates/shopify-store-intel/langchain_agent.py) | [`crewai_agent.py`](../templates/shopify-store-intel/crewai_agent.py) | [`openai_agents_sdk.py`](../templates/shopify-store-intel/openai_agents_sdk.py) | [`n8n-workflow.json`](../templates/shopify-store-intel/n8n-workflow.json) | [Starter](https://craftcamp1.github.io/apify-mcp-servers/templates/shopify-store-intel-starter.html) |
| **`seo-llms-auditor`** | [`langchain_agent.py`](../templates/seo-llms-auditor/langchain_agent.py) | [`crewai_agent.py`](../templates/seo-llms-auditor/crewai_agent.py) | [`openai_agents_sdk.py`](../templates/seo-llms-auditor/openai_agents_sdk.py) | [`n8n-workflow.json`](../templates/seo-llms-auditor/n8n-workflow.json) | [Starter](https://craftcamp1.github.io/apify-mcp-servers/templates/seo-llms-auditor-starter.html) |
| **`mobile-app-store-intel`** | [`langchain_agent.py`](../templates/mobile-app-store-intel/langchain_agent.py) | [`crewai_agent.py`](../templates/mobile-app-store-intel/crewai_agent.py) | [`openai_agents_sdk.py`](../templates/mobile-app-store-intel/openai_agents_sdk.py) | [`n8n-workflow.json`](../templates/mobile-app-store-intel/n8n-workflow.json) | [Starter](https://craftcamp1.github.io/apify-mcp-servers/templates/mobile-app-store-intel-starter.html) |
| **`news-rss-article-mcp`** | [`langchain_agent.py`](../templates/news-rss-article-mcp/langchain_agent.py) | [`crewai_agent.py`](../templates/news-rss-article-mcp/crewai_agent.py) | [`openai_agents_sdk.py`](../templates/news-rss-article-mcp/openai_agents_sdk.py) | [`n8n-workflow.json`](../templates/news-rss-article-mcp/n8n-workflow.json) | [Starter](https://craftcamp1.github.io/apify-mcp-servers/templates/news-rss-article-mcp-starter.html) |
| **`prediction-markets-mcp`** | [`langchain_agent.py`](../templates/polymarket-kalshi-prediction-markets-mcp/langchain_agent.py) | [`crewai_agent.py`](../templates/polymarket-kalshi-prediction-markets-mcp/crewai_agent.py) | [`openai_agents_sdk.py`](../templates/polymarket-kalshi-prediction-markets-mcp/openai_agents_sdk.py) | [`n8n-workflow.json`](../templates/polymarket-kalshi-prediction-markets-mcp/n8n-workflow.json) | [Starter](https://craftcamp1.github.io/apify-mcp-servers/templates/polymarket-kalshi-prediction-markets-mcp-starter.html) |
| **`sec-edgar-filings-mcp`** | [`langchain_agent.py`](../templates/sec-edgar-10k-8k-filings-mcp/langchain_agent.py) | [`crewai_agent.py`](../templates/sec-edgar-10k-8k-filings-mcp/crewai_agent.py) | [`openai_agents_sdk.py`](../templates/sec-edgar-10k-8k-filings-mcp/openai_agents_sdk.py) | [`n8n-workflow.json`](../templates/sec-edgar-10k-8k-filings-mcp/n8n-workflow.json) | [Starter](https://craftcamp1.github.io/apify-mcp-servers/templates/sec-edgar-10k-8k-filings-mcp-starter.html) |
| **`substack-podcast-intel`** | [`langchain_agent.py`](../templates/substack-podcast-intel/langchain_agent.py) | [`crewai_agent.py`](../templates/substack-podcast-intel/crewai_agent.py) | [`openai_agents_sdk.py`](../templates/substack-podcast-intel/openai_agents_sdk.py) | [`n8n-workflow.json`](../templates/substack-podcast-intel/n8n-workflow.json) | [Starter](https://craftcamp1.github.io/apify-mcp-servers/templates/substack-podcast-intel-starter.html) |
| **`extension-plugin-intel`** | [`langchain_agent.py`](../templates/extension-plugin-intel/langchain_agent.py) | [`crewai_agent.py`](../templates/extension-plugin-intel/crewai_agent.py) | [`openai_agents_sdk.py`](../templates/extension-plugin-intel/openai_agents_sdk.py) | [`n8n-workflow.json`](../templates/extension-plugin-intel/n8n-workflow.json) | [Starter](https://craftcamp1.github.io/apify-mcp-servers/templates/extension-plugin-intel-starter.html) |
