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

## Framework Buyer Starters (5 Store-Indexed Actors)

Copy-paste **LangChain**, **CrewAI**, **n8n**, and **OpenAI Agents SDK** starter templates for all 5 Apify Store-indexed Actors ($0 start, `$5/mo` free credits):

| Indexed Actor | LangChain | CrewAI | OpenAI Agents SDK | n8n Workflow | Live Starter Page |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **`shopify-store-intel`** | [`langchain_agent.py`](../templates/shopify-store-intel/langchain_agent.py) | [`crewai_agent.py`](../templates/shopify-store-intel/crewai_agent.py) | [`openai_agents_sdk.py`](../templates/shopify-store-intel/openai_agents_sdk.py) | [`n8n-workflow.json`](../templates/shopify-store-intel/n8n-workflow.json) | [Starter](https://craftcamp1.github.io/apify-mcp-servers/templates/shopify-store-intel-starter.html) |
| **`mobile-app-store-intel`** | [`langchain_agent.py`](../templates/mobile-app-store-intel/langchain_agent.py) | [`crewai_agent.py`](../templates/mobile-app-store-intel/crewai_agent.py) | [`openai_agents_sdk.py`](../templates/mobile-app-store-intel/openai_agents_sdk.py) | [`n8n-workflow.json`](../templates/mobile-app-store-intel/n8n-workflow.json) | [Starter](https://craftcamp1.github.io/apify-mcp-servers/templates/mobile-app-store-intel-starter.html) |
| **`seo-llms-auditor`** | [`langchain_agent.py`](../templates/seo-llms-auditor/langchain_agent.py) | [`crewai_agent.py`](../templates/seo-llms-auditor/crewai_agent.py) | [`openai_agents_sdk.py`](../templates/seo-llms-auditor/openai_agents_sdk.py) | [`n8n-workflow.json`](../templates/seo-llms-auditor/n8n-workflow.json) | [Starter](https://craftcamp1.github.io/apify-mcp-servers/templates/seo-llms-auditor-starter.html) |
| **`ats-career-jobs-mcp`** | [`langchain_agent.py`](../templates/greenhouse-lever-ashby-ats-jobs/langchain_agent.py) | [`crewai_agent.py`](../templates/greenhouse-lever-ashby-ats-jobs/crewai_agent.py) | [`openai_agents_sdk.py`](../templates/greenhouse-lever-ashby-ats-jobs/openai_agents_sdk.py) | [`n8n-workflow.json`](../templates/greenhouse-lever-ashby-ats-jobs/n8n-workflow.json) | [Starter](https://craftcamp1.github.io/apify-mcp-servers/templates/greenhouse-lever-ashby-ats-jobs-starter.html) |
| **`domain-contact-tech-enricher`** | [`langchain_agent.py`](../templates/domain-contact-tech-enricher/langchain_agent.py) | [`crewai_agent.py`](../templates/domain-contact-tech-enricher/crewai_agent.py) | [`openai_agents_sdk.py`](../templates/domain-contact-tech-enricher/openai_agents_sdk.py) | [`n8n-workflow.json`](../templates/domain-contact-tech-enricher/n8n-workflow.json) | [Starter](https://craftcamp1.github.io/apify-mcp-servers/templates/domain-contact-tech-enricher-starter.html) |
