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
