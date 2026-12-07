# Production Web Scrapers & Remote MCP Servers (Apify)

Direct, zero-browser **Web Scrapers + Streamable HTTP MCP Servers** (**15/15** live on [Apify](https://apify.com/salmon_chaparral) and the [Official MCP Registry](https://registry.modelcontextprotocol.io/v0/servers?search=CraftCamp1) under `io.github.CraftCamp1/*`). Run any workflow in **1 click on Apify Console**, call it synchronously via **`curl` / Node.js / Python**, or attach any of the 15 Actors via RUN-mode Hosted MCP (`https://mcp.apify.com/?tools=salmon_chaparral/<slug>`) to **Claude Desktop, Cursor, Windsurf, VS Code, Cline, Claude Code, or n8n** — **$0 start / $5/mo free Apify credits** (no credit card required), tiered Pay-Per-Event on returned results only.

## 3 Fastest-Start Pure-HTTP Actors — Verified Live Benchmarks (2026-12-07 UTC)

Click any link below to run immediately in **Apify Console** with prefilled zero-config defaults (**$0 start / $5/mo free Apify credit**, no credit card required), or copy the `curl` / MCP snippets below:

| Actor | Verified Pure-HTTP Benchmark (2026-12-07 UTC) | Price | 1-Click Apify Console | Store & Docs |
| :--- | :--- | :--- | :--- | :--- |
| **llms.txt & AI Crawler Checker** (`seo-llms-auditor`) | **25 AI/dev root domains in 8.3s**: 20/25 valid `/llms.txt`, 10/25 valid `/llms-full.txt`, 2/25 HTML soft-404s (`linear.app`, `cursor.com`), 1/25 blocks `GPTBot`/`ClaudeBot` (`figma.com`), avg score **87/100** | `$4.00/1K pages` | [**Try free on Apify ($5/mo credit) →**](https://console.apify.com/actors/W564ZQxxanExzD14D/input) | [Store](https://apify.com/salmon_chaparral/seo-llms-auditor) · [Benchmarks](https://craftcamp1.github.io/apify-mcp-servers/servers/seo-llms-auditor.html) |
| **Polymarket & Kalshi Odds API** (`prediction-markets-mcp`) | **120 live markets in 2.0s (no API key)**: Polymarket top 24h `$5.06M` (Satoshi BTC 2026 at 4.45% YES, 20 bps L2 book); Kalshi Speaker HJEF 99.55% YES (`$1.71M` total, 10 bps L2, `$33.0K` top book) | `$1.00/1K markets` | [**Try free on Apify ($5/mo credit) →**](https://console.apify.com/actors/SrOg1wbukRC3KGGaz/input) | [Store](https://apify.com/salmon_chaparral/prediction-markets-mcp) · [Benchmarks](https://craftcamp1.github.io/apify-mcp-servers/servers/prediction-markets-mcp.html) |
| **B2B Domain Contacts, DNS & Tech** (`domain-contact-tech-enricher`) | **10 dev-tool domains in 4.0s (30 pages)**: 10/10 HTTP 200, 10/10 SPF+DMARC (7 `reject`, 3 `quarantine`, avg **97.7/100**), 34 tech detections (7/10 Next.js, 5/10 Vercel, 2/10 Astro), 96 social links | `$2.50/1K domains` | [**Try free on Apify ($5/mo credit) →**](https://console.apify.com/actors/ueoAuiJgX2e8HRrfR/input) | [Store](https://apify.com/salmon_chaparral/domain-contact-tech-enricher) · [Benchmarks](https://craftcamp1.github.io/apify-mcp-servers/servers/domain-contact-tech-enricher.html) |

### Copy-Paste `curl` & MCP Configs (3 Featured Actors)

```bash
# 1. SEO & llms.txt Auditor — sync REST run
curl -sS -X POST \
  "https://api.apify.com/v2/acts/salmon_chaparral~seo-llms-auditor/run-sync-get-dataset-items" \
  -H "Authorization: Bearer $APIFY_TOKEN" -H "Content-Type: application/json" \
  -d '{"startUrls":["https://supabase.com","https://stripe.com","https://figma.com"],"maxPages":5,"includeAiReadiness":true,"discoverFromSitemap":true}'

# 2. Polymarket & Kalshi Odds API — sync REST run
curl -sS -X POST \
  "https://api.apify.com/v2/acts/salmon_chaparral~prediction-markets-mcp/run-sync-get-dataset-items" \
  -H "Authorization: Bearer $APIFY_TOKEN" -H "Content-Type: application/json" \
  -d '{"mode":"markets","venues":["polymarket","kalshi"],"query":"Fed","maxMarketsPerVenue":15}'

# 3. B2B Domain Contacts, DNS & Tech Enricher — sync REST run
curl -sS -X POST \
  "https://api.apify.com/v2/acts/salmon_chaparral~domain-contact-tech-enricher/run-sync-get-dataset-items" \
  -H "Authorization: Bearer $APIFY_TOKEN" -H "Content-Type: application/json" \
  -d '{"domains":["stripe.com","linear.app","supabase.com"],"maxPagesPerDomain":3,"includeDns":true,"includeTechStack":true}'
```

```json
{
  "mcpServers": {
    "seo-llms-auditor": {
      "url": "https://mcp.apify.com/?tools=salmon_chaparral/seo-llms-auditor",
      "headers": { "Authorization": "Bearer YOUR_APIFY_TOKEN" }
    },
    "prediction-markets-mcp": {
      "url": "https://mcp.apify.com/?tools=salmon_chaparral/prediction-markets-mcp",
      "headers": { "Authorization": "Bearer YOUR_APIFY_TOKEN" }
    },
    "domain-contact-tech-enricher": {
      "url": "https://mcp.apify.com/?tools=salmon_chaparral/domain-contact-tech-enricher",
      "headers": { "Authorization": "Bearer YOUR_APIFY_TOKEN" }
    }
  }
}
```

## Ready-to-Run Buyer Scraper Workflows (1-Click Console + API)

Pick a workflow below to launch in **Apify Console** (zero-config defaults return structured JSON/CSV in <5s) or copy-paste directly into your script:

| Workflow | Output & Price | 1-Click Apify Console Run | Store Page |
| :--- | :--- | :--- | :--- |
| **Technical SEO & `llms.txt` Auditor** (GPTBot, ClaudeBot, Sitemaps) | Page SEO score, AI crawler rules & `llms.txt` · `$4.00/1K pages` | [**Try free on Apify ($5/mo credit) →**](https://console.apify.com/actors/W564ZQxxanExzD14D/input) | [Store](https://apify.com/salmon_chaparral/seo-llms-auditor) |
| **Polymarket & Kalshi Prediction Markets** (Odds, Volume, L2 Books) | Live YES/NO probs, spreads & L2 orderbooks · `$1.00/1K markets` | [**Try free on Apify ($5/mo credit) →**](https://console.apify.com/actors/SrOg1wbukRC3KGGaz/input) | [Store](https://apify.com/salmon_chaparral/prediction-markets-mcp) |
| **B2B Domain Contacts & Tech** (Emails, MX/SPF/DMARC, 70+ Tech) | Verified contacts, DNS hygiene & tech stack · `$2.50/1K domains` | [**Try free on Apify ($5/mo credit) →**](https://console.apify.com/actors/ueoAuiJgX2e8HRrfR/input) | [Store](https://apify.com/salmon_chaparral/domain-contact-tech-enricher) |
| **ATS Career Jobs** (Greenhouse, Lever, Ashby, Workable) | Normalized open roles & ATS detection · `$1.50/1K jobs` | [**Try free on Apify ($5/mo credit) →**](https://console.apify.com/actors/aD85ep1wmsQuhOzfv/input) | [Store](https://apify.com/salmon_chaparral/ats-career-jobs-mcp) |
| **Shopify Store Leads & Apps** (Contacts, Catalog, 130+ Apps) | Store emails, socials, prices & app stack · `$0.50/1K products` | [**Try free on Apify ($5/mo credit) →**](https://console.apify.com/actors/BQjxwAVGyzqRGfzzz/input) | [Store](https://apify.com/salmon_chaparral/shopify-store-intel) |

### 1. Scrape Live ATS Jobs (`curl` · Node.js · Python)

```bash
# curl — returns JSON array of normalized open roles
curl -sS -X POST \
  "https://api.apify.com/v2/acts/salmon_chaparral~ats-career-jobs-mcp/run-sync-get-dataset-items" \
  -H "Authorization: Bearer $APIFY_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"targets":["https://jobs.ashbyhq.com/linear","https://boards.greenhouse.io/figma"],"maxJobsPerCompany":10,"maxTotalJobs":25}'
```

```javascript
// Node.js (>=20, zero dependencies)
const res = await fetch(
  "https://api.apify.com/v2/acts/salmon_chaparral~ats-career-jobs-mcp/run-sync-get-dataset-items",
  {
    method: "POST",
    headers: { Authorization: `Bearer ${process.env.APIFY_TOKEN}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      targets: ["https://jobs.ashbyhq.com/linear", "https://boards.greenhouse.io/figma"],
      maxJobsPerCompany: 10,
      maxTotalJobs: 25,
    }),
  },
);
const jobs = await res.json();
console.log(jobs.length, jobs[0]);
```

```python
# Python (requests)
import os, requests

jobs = requests.post(
    "https://api.apify.com/v2/acts/salmon_chaparral~ats-career-jobs-mcp/run-sync-get-dataset-items",
    headers={"Authorization": f"Bearer {os.environ['APIFY_TOKEN']}"},
    json={"targets": ["https://jobs.ashbyhq.com/linear", "https://boards.greenhouse.io/figma"], "maxJobsPerCompany": 10, "maxTotalJobs": 25},
    timeout=120,
).json()
print(len(jobs), jobs[0])
```

### 2. Extract Shopify Store Leads, Contacts & Installed Apps (`curl` · Node.js · Python)

```bash
curl -sS -X POST \
  "https://api.apify.com/v2/acts/salmon_chaparral~shopify-store-intel/run-sync-get-dataset-items" \
  -H "Authorization: Bearer $APIFY_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"storeUrls":["https://www.allbirds.com","https://www.deathwishcoffee.com"],"outputMode":"store_profiles","includeContacts":true,"includeCatalogAnalytics":true}'
```

```javascript
const res = await fetch(
  "https://api.apify.com/v2/acts/salmon_chaparral~shopify-store-intel/run-sync-get-dataset-items",
  {
    method: "POST",
    headers: { Authorization: `Bearer ${process.env.APIFY_TOKEN}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      storeUrls: ["https://www.allbirds.com", "https://www.deathwishcoffee.com"],
      outputMode: "store_profiles",
      includeContacts: true,
      includeCatalogAnalytics: true,
    }),
  },
);
const stores = await res.json();
console.log(stores[0]?.contacts, stores[0]?.detectedApps?.slice(0, 5));
```

```python
import os, requests

stores = requests.post(
    "https://api.apify.com/v2/acts/salmon_chaparral~shopify-store-intel/run-sync-get-dataset-items",
    headers={"Authorization": f"Bearer {os.environ['APIFY_TOKEN']}"},
    json={"storeUrls": ["https://www.allbirds.com", "https://www.deathwishcoffee.com"], "outputMode": "store_profiles", "includeContacts": True, "includeCatalogAnalytics": True},
    timeout=120,
).json()
print(len(stores), stores[0].get("domain"))
```

### 3. Enrich B2B Domain Contacts, DNS Hygiene & Tech Stack (`curl` · Node.js · Python)

```bash
curl -sS -X POST \
  "https://api.apify.com/v2/acts/salmon_chaparral~domain-contact-tech-enricher/run-sync-get-dataset-items" \
  -H "Authorization: Bearer $APIFY_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"domains":["stripe.com","linear.app"],"maxPagesPerDomain":4,"includeDns":true,"includeTechStack":true}'
```

```javascript
const res = await fetch(
  "https://api.apify.com/v2/acts/salmon_chaparral~domain-contact-tech-enricher/run-sync-get-dataset-items",
  {
    method: "POST",
    headers: { Authorization: `Bearer ${process.env.APIFY_TOKEN}`, "Content-Type": "application/json" },
    body: JSON.stringify({ domains: ["stripe.com", "linear.app"], maxPagesPerDomain: 4, includeDns: true, includeTechStack: true }),
  },
);
const leads = await res.json();
console.log(leads[0]?.domain, leads[0]?.emails, leads[0]?.technologies?.slice(0, 5));
```

```python
import os, requests

leads = requests.post(
    "https://api.apify.com/v2/acts/salmon_chaparral~domain-contact-tech-enricher/run-sync-get-dataset-items",
    headers={"Authorization": f"Bearer {os.environ['APIFY_TOKEN']}"},
    json={"domains": ["stripe.com", "linear.app"], "maxPagesPerDomain": 4, "includeDns": True, "includeTechStack": True},
    timeout=120,
).json()
print(len(leads), leads[0].get("domain"))
```

### 4. Audit Technical SEO, `llms.txt` & AI Crawler Access (`curl` · Node.js · Python)

```bash
curl -sS -X POST \
  "https://api.apify.com/v2/acts/salmon_chaparral~seo-llms-auditor/run-sync-get-dataset-items" \
  -H "Authorization: Bearer $APIFY_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"startUrls":["https://docs.apify.com"],"maxPages":5,"includeAiReadiness":true,"discoverFromSitemap":true}'
```

```javascript
const res = await fetch(
  "https://api.apify.com/v2/acts/salmon_chaparral~seo-llms-auditor/run-sync-get-dataset-items",
  {
    method: "POST",
    headers: { Authorization: `Bearer ${process.env.APIFY_TOKEN}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      startUrls: ["https://docs.apify.com"],
      maxPages: 5,
      includeAiReadiness: true,
      discoverFromSitemap: true,
    }),
  },
);
const pages = await res.json();
console.log(pages.length, pages[0]);
```

```python
import os, requests

pages = requests.post(
    "https://api.apify.com/v2/acts/salmon_chaparral~seo-llms-auditor/run-sync-get-dataset-items",
    headers={"Authorization": f"Bearer {os.environ['APIFY_TOKEN']}"},
    json={"startUrls": ["https://docs.apify.com"], "maxPages": 5, "includeAiReadiness": True, "discoverFromSitemap": True},
    timeout=120,
).json()
print(len(pages), pages[0])
```

---

### Install MCP in 10 Seconds (`$0` Start · `$5/mo` Free Apify Credits)

```bash
# Claude Code — install any server (or replace slug with any of the 15 below)
claude mcp add --transport http shopify-store-intel \
  "https://mcp.apify.com/?tools=salmon_chaparral/shopify-store-intel"
```

- **1-Click Install (All 6 Clients + Cursor Deep-Link):** [Open Interactive Config Generator](https://craftcamp1.github.io/apify-mcp-servers/#config-generator) (`Claude Desktop`, `Cursor`, `Windsurf`, `VS Code Copilot`, `Cline`, `Claude Code`)
- **All-in-One 15-Actor Official MCP Registry Bundle:** `claude mcp add --transport http craftcamp1-all "https://mcp.apify.com/?tools=salmon_chaparral/ats-career-jobs-mcp,salmon_chaparral/domain-contact-tech-enricher,salmon_chaparral/shopify-store-intel,salmon_chaparral/seo-llms-auditor,salmon_chaparral/mobile-app-store-intel,salmon_chaparral/news-rss-article-mcp,salmon_chaparral/prediction-markets-mcp,salmon_chaparral/sec-edgar-filings-mcp,salmon_chaparral/substack-podcast-intel,salmon_chaparral/extension-plugin-intel,salmon_chaparral/youtube-transcript-scraper,salmon_chaparral/website-markdown-rag-crawler,salmon_chaparral/youtube-channel-video-scraper,salmon_chaparral/google-trends-fast-scraper,salmon_chaparral/keyword-autocomplete-scraper"`
- **Try Live on Apify Store ($5 Free Monthly Credits):** [apify.com/salmon_chaparral](https://apify.com/salmon_chaparral)

**Docs & Directory Hub:** [craftcamp1.github.io/apify-mcp-servers](https://craftcamp1.github.io/apify-mcp-servers/) · **Runnable Starters:** [Greenhouse/Lever/Ashby ATS Jobs](https://craftcamp1.github.io/apify-mcp-servers/templates/greenhouse-lever-ashby-ats-jobs-starter.html) · [Polymarket + Kalshi Prediction Markets](https://craftcamp1.github.io/apify-mcp-servers/templates/polymarket-kalshi-prediction-markets-mcp-starter.html) · [SEC EDGAR 10-K/8-K Filings](https://craftcamp1.github.io/apify-mcp-servers/templates/sec-edgar-10k-8k-filings-mcp-starter.html) · [Shopify Store Intel](https://craftcamp1.github.io/apify-mcp-servers/templates/shopify-store-intel-starter.html) · [Technical SEO & llms.txt Auditor](https://craftcamp1.github.io/apify-mcp-servers/templates/seo-llms-auditor-starter.html) · [B2B Domain Contact & Tech Enricher](https://craftcamp1.github.io/apify-mcp-servers/templates/domain-contact-tech-enricher-starter.html) · [App Store Scraper & Google Play API: Reviews, Charts & ASO](https://craftcamp1.github.io/apify-mcp-servers/templates/mobile-app-store-intel-starter.html) · [Google News & RSS Markdown Extractor](https://craftcamp1.github.io/apify-mcp-servers/templates/news-rss-article-mcp-starter.html) · [Substack & Podcast Host Email Finder](https://craftcamp1.github.io/apify-mcp-servers/templates/substack-podcast-intel-starter.html) · [Extension & Plugin Intel](https://craftcamp1.github.io/apify-mcp-servers/templates/extension-plugin-intel-starter.html) · **Cookbook Recipes:** [`recipes/`](./recipes/) · **Guides:** [ATS Jobs API MCP](https://craftcamp1.github.io/apify-mcp-servers/guides/ats-jobs-api-claude-cursor-mcp-comparison.html) · [Shopify Catalog & App Intel MCP](https://craftcamp1.github.io/apify-mcp-servers/guides/shopify-catalog-pricing-intelligence-mcp-guide.html) · [B2B Domain Enrichment MCP](https://craftcamp1.github.io/apify-mcp-servers/guides/b2b-domain-enrichment-tech-stack-mcp-guide.html) · [Technical SEO & llms.txt MCP](https://craftcamp1.github.io/apify-mcp-servers/guides/llms-txt-ai-seo-readiness-audit-mcp-guide.html) · [App Store & Google Play ASO MCP](https://craftcamp1.github.io/apify-mcp-servers/guides/app-store-google-play-aso-intel-mcp-guide.html)

## Runnable Buyer Cookbook Recipes (Zero-Auth Local + Hosted MCP)

Run end-to-end workflows locally with zero dependencies (`Node.js >= 20`, `$0`), then connect the hosted MCP servers for bulk scale:

| Buyer Recipe | Instant Zero-Auth Run | Hosted MCP Server(s) |
| :--- | :--- | :--- |
| **[Shopify + Domain B2B Lead Enrichment](./recipes/shopify-domain-b2b-enrichment.mjs)** | `node recipes/shopify-domain-b2b-enrichment.mjs` | `shopify-store-intel` + `domain-contact-tech-enricher` |
| **[Polymarket vs Kalshi Live Odds Arb Monitor](./recipes/polymarket-kalshi-arb-monitor.mjs)** | `node recipes/polymarket-kalshi-arb-monitor.mjs` | `prediction-markets-mcp` |
| **[`llms.txt` + GEO/AEO CI Readiness Auditor](./recipes/llms-txt-geo-aeo-ci-auditor.mjs)** | `node recipes/llms-txt-geo-aeo-ci-auditor.mjs --min-score 70` | `seo-llms-auditor` |

## Zero-Auth Runnable Starter Templates (Claude Desktop, Cursor, Windsurf, VS Code, Cline, Claude Code, n8n, LangChain)

Run live against public APIs with zero dependencies (`Node.js >= 20`), then copy-paste 1-click configs for **Claude Desktop**, **Cursor**, **Windsurf**, **VS Code**, **Cline**, **Claude Code**, **n8n**, or **LangChain** to scale with our hosted Streamable HTTP MCP endpoints:

| Starter Template | Instant Zero-Auth Run | Hosted MCP Endpoint | Solution Page |
| :--- | :--- | :--- | :--- |
| **[Greenhouse, Lever & Ashby ATS Jobs](./templates/greenhouse-lever-ashby-ats-jobs/)** | `node templates/greenhouse-lever-ashby-ats-jobs/demo.mjs --limit 5` | `salmon_chaparral/ats-career-jobs-mcp` | [Setup Guide](https://craftcamp1.github.io/apify-mcp-servers/templates/greenhouse-lever-ashby-ats-jobs-starter.html) |
| **[Polymarket + Kalshi Prediction Markets](./templates/polymarket-kalshi-prediction-markets-mcp/)** | `node templates/polymarket-kalshi-prediction-markets-mcp/demo.mjs --limit 5` | `salmon_chaparral/prediction-markets-mcp` | [Setup Guide](https://craftcamp1.github.io/apify-mcp-servers/templates/polymarket-kalshi-prediction-markets-mcp-starter.html) |
| **[SEC EDGAR 10-K / 8-K Filings & XBRL](./templates/sec-edgar-10k-8k-filings-mcp/)** | `node templates/sec-edgar-10k-8k-filings-mcp/demo.mjs --limit 5` | `salmon_chaparral/sec-edgar-filings-mcp` | [Setup Guide](https://craftcamp1.github.io/apify-mcp-servers/templates/sec-edgar-10k-8k-filings-mcp-starter.html) |
| **[Shopify Store Intel, App Stack & Catalog](./templates/shopify-store-intel/)** | `node templates/shopify-store-intel/demo.mjs --limit 5` | `salmon_chaparral/shopify-store-intel` | [Setup Guide](https://craftcamp1.github.io/apify-mcp-servers/templates/shopify-store-intel-starter.html) |
| **[Technical SEO, XML Sitemap & llms.txt Auditor](./templates/seo-llms-auditor/)** | `node templates/seo-llms-auditor/demo.mjs` | `salmon_chaparral/seo-llms-auditor` | [Setup Guide](https://craftcamp1.github.io/apify-mcp-servers/templates/seo-llms-auditor-starter.html) |
| **[B2B Domain Contact, DNS Hygiene & Tech Enricher](./templates/domain-contact-tech-enricher/)** | `node templates/domain-contact-tech-enricher/demo.mjs` | `salmon_chaparral/domain-contact-tech-enricher` | [Setup Guide](https://craftcamp1.github.io/apify-mcp-servers/templates/domain-contact-tech-enricher-starter.html) |
| **[Apple App Store & Google Play Intel, Charts & Reviews](./templates/mobile-app-store-intel/)** | `node templates/mobile-app-store-intel/demo.mjs --limit 5` | `salmon_chaparral/mobile-app-store-intel` | [Setup Guide](https://craftcamp1.github.io/apify-mcp-servers/templates/mobile-app-store-intel-starter.html) |
| **[Google News RSS, Feeds & Hacker News Extractor](./templates/news-rss-article-mcp/)** | `node templates/news-rss-article-mcp/demo.mjs --limit 5` | `salmon_chaparral/news-rss-article-mcp` | [Setup Guide](https://craftcamp1.github.io/apify-mcp-servers/templates/news-rss-article-mcp-starter.html) |
| **[Substack Newsletters & Podcast Host Email Finder](./templates/substack-podcast-intel/)** | `node templates/substack-podcast-intel/demo.mjs --limit 5` | `salmon_chaparral/substack-podcast-intel` | [Setup Guide](https://craftcamp1.github.io/apify-mcp-servers/templates/substack-podcast-intel-starter.html) |
| **[Chrome, Firefox, VS Code & WordPress Plugin Intel](./templates/extension-plugin-intel/)** | `node templates/extension-plugin-intel/demo.mjs --limit 5` | `salmon_chaparral/extension-plugin-intel` | [Setup Guide](https://craftcamp1.github.io/apify-mcp-servers/templates/extension-plugin-intel-starter.html) |

## Live Remote MCP Servers

| Server | Tools | Remote MCP Endpoint (OAuth / Bearer) | 1-Click Console Run | Registry & Store |
| :--- | :--- | :--- | :--- | :--- |
| **ATS Jobs Scraper & API — Greenhouse, Lever, Ashby & Workable** | `extract_company_jobs`, `detect_company_ats`, `search_jobs_across_companies` | `https://mcp.apify.com/?tools=salmon_chaparral/ats-career-jobs-mcp` | [**Run in Console →**](https://console.apify.com/actors/aD85ep1wmsQuhOzfv/input) | [Glama](https://glama.ai/mcp/connectors/io.github.CraftCamp1/ats-career-jobs-mcp) · [Store](https://apify.com/salmon_chaparral/ats-career-jobs-mcp) |
| **Domain Enricher & Email Finder: Leads, DNS & Tech Stack** | `enrich_domain`, `verify_email_hygiene`, `detect_tech_stack` | `https://mcp.apify.com/?tools=salmon_chaparral/domain-contact-tech-enricher` | [**Run in Console →**](https://console.apify.com/actors/ueoAuiJgX2e8HRrfR/input) | [Glama](https://glama.ai/mcp/connectors/io.github.CraftCamp1/domain-contact-tech-enricher) · [Store](https://apify.com/salmon_chaparral/domain-contact-tech-enricher) |
| **Shopify Store Leads Scraper: Products, Apps, Emails & API** | `profile_shopify_store`, `detect_shopify_apps`, `extract_shopify_products` | `https://mcp.apify.com/?tools=salmon_chaparral/shopify-store-intel` | [**Run in Console →**](https://console.apify.com/actors/BQjxwAVGyzqRGfzzz/input) | [Glama](https://glama.ai/mcp/connectors/io.github.CraftCamp1/shopify-store-intel) · [Store](https://apify.com/salmon_chaparral/shopify-store-intel) |
| **llms.txt & AI Crawler Checker: GPTBot, ClaudeBot & SEO Audit** | `audit_page_seo`, `audit_ai_readiness`, `extract_sitemap_urls` | `https://mcp.apify.com/?tools=salmon_chaparral/seo-llms-auditor` | [**Run in Console →**](https://console.apify.com/actors/W564ZQxxanExzD14D/input) | [Glama](https://glama.ai/mcp/connectors/io.github.CraftCamp1/seo-llms-auditor) · [Store](https://apify.com/salmon_chaparral/seo-llms-auditor) |
| **App Store Scraper & Google Play API: Reviews, Charts & ASO** | `search_mobile_apps`, `get_app_profile`, `get_app_reviews`, `get_app_store_charts` | `https://mcp.apify.com/?tools=salmon_chaparral/mobile-app-store-intel` | [**Run in Console →**](https://console.apify.com/actors/Btx9uMGL3PJlYNTKj/input) | [Glama](https://glama.ai/mcp/connectors/io.github.CraftCamp1/mobile-app-store-intel) · [Store](https://apify.com/salmon_chaparral/mobile-app-store-intel) |
| **Google News Scraper & RSS API: Feeds & Articles to Markdown** | `search_google_news`, `read_rss_feeds`, `search_hacker_news`, `extract_article_markdown` | `https://mcp.apify.com/?tools=salmon_chaparral/news-rss-article-mcp` | [**Run in Console →**](https://console.apify.com/actors/oBbjL4OeFidiDIYZQ/input) | [Glama](https://glama.ai/mcp/connectors/io.github.CraftCamp1/news-rss-article-mcp) · [Store](https://apify.com/salmon_chaparral/news-rss-article-mcp) |
| **Polymarket & Kalshi Scraper: Prediction Markets Odds & API** | `search_prediction_markets`, `get_market_orderbook`, `compare_cross_venue_odds`, `get_top_movers_and_volume` | `https://mcp.apify.com/?tools=salmon_chaparral/prediction-markets-mcp` | [**Run in Console →**](https://console.apify.com/actors/SrOg1wbukRC3KGGaz/input) | [Glama](https://glama.ai/mcp/connectors/io.github.CraftCamp1/prediction-markets-mcp) · [Store](https://apify.com/salmon_chaparral/prediction-markets-mcp) |
| **SEC EDGAR Filings Scraper: 10-K, 8-K, XBRL, Form 4 & Form D** | `get_company_filings`, `get_xbrl_financials`, `get_insider_form4_trades`, `search_formd_funding`, `search_sec_filings_fulltext` | `https://mcp.apify.com/?tools=salmon_chaparral/sec-edgar-filings-mcp` | [**Run in Console →**](https://console.apify.com/actors/MUnpYGUk252SXAgrV/input) | [Glama](https://glama.ai/mcp/connectors/io.github.CraftCamp1/sec-edgar-filings-mcp) · [Store](https://apify.com/salmon_chaparral/sec-edgar-filings-mcp) |
| **Substack Scraper & Podcast Scraper: Posts, RSS & Host Emails** | `search_substack_publications`, `get_substack_posts`, `search_podcasts_with_contacts`, `get_podcast_reviews_and_charts` | `https://mcp.apify.com/?tools=salmon_chaparral/substack-podcast-intel` | [**Run in Console →**](https://console.apify.com/actors/RbxjFNTfSaP4g1bPA/input) | [Glama](https://glama.ai/mcp/connectors/io.github.CraftCamp1/substack-podcast-intel) · [Store](https://apify.com/salmon_chaparral/substack-podcast-intel) |
| **Chrome Web Store Scraper: Extensions, Firefox, VS Code & WP** | `search_extensions_plugins`, `get_extension_details`, `get_extension_reviews`, `compare_niche_opportunities` | `https://mcp.apify.com/?tools=salmon_chaparral/extension-plugin-intel` | [**Run in Console →**](https://console.apify.com/actors/lqy7ad8dPDMPsAHWm/input) | [Glama](https://glama.ai/mcp/connectors/io.github.CraftCamp1/extension-plugin-intel) · [Store](https://apify.com/salmon_chaparral/extension-plugin-intel) |

> **Bundle all 15 Official MCP Registry actors in one MCP connection:**
> `https://mcp.apify.com/?tools=salmon_chaparral/ats-career-jobs-mcp,salmon_chaparral/domain-contact-tech-enricher,salmon_chaparral/shopify-store-intel,salmon_chaparral/seo-llms-auditor,salmon_chaparral/mobile-app-store-intel,salmon_chaparral/news-rss-article-mcp,salmon_chaparral/prediction-markets-mcp,salmon_chaparral/sec-edgar-filings-mcp,salmon_chaparral/substack-podcast-intel,salmon_chaparral/extension-plugin-intel,salmon_chaparral/youtube-transcript-scraper,salmon_chaparral/website-markdown-rag-crawler,salmon_chaparral/youtube-channel-video-scraper,salmon_chaparral/google-trends-fast-scraper,salmon_chaparral/keyword-autocomplete-scraper`

---

## Quick Connect

All endpoints use **Streamable HTTP** (`https://mcp.apify.com/?tools=salmon_chaparral/<slug>`) with native **Apify OAuth** (interactive sign-in in Claude Code / Cursor / VS Code) or a Bearer token (`Authorization: Bearer <APIFY_TOKEN>` from [Apify Integrations](https://console.apify.com/settings/integrations)).

All **15/15** public Actors execute in pure-HTTP Apify RUN mode (`actorStandby.isEnabled: false`) and are published on the **Official MCP Registry** (`io.github.CraftCamp1/*`); connect any of the 15 Actors via `https://mcp.apify.com/?tools=salmon_chaparral/<slug>` (OAuth 2.1 or Bearer token) or invoke any Actor over REST via `POST https://api.apify.com/v2/acts/salmon_chaparral~<slug>/run-sync-get-dataset-items`.

### Claude Desktop (`claude_desktop_config.json` or Native OAuth Connector)

In Claude Desktop **Settings -> Connectors -> Add custom connector**, paste `https://mcp.apify.com/?tools=salmon_chaparral/<slug>` for native Apify OAuth 2.1, or configure Bearer auth via `mcp-remote`:

```json
{
  "mcpServers": {
    "ats-career-jobs-mcp": {
      "command": "npx",
      "args": [
        "-y",
        "mcp-remote",
        "https://mcp.apify.com/?tools=salmon_chaparral/ats-career-jobs-mcp",
        "--header",
        "Authorization: Bearer YOUR_APIFY_TOKEN"
      ]
    }
  }
}
```

### Claude Code

```bash
# Add any single server (replace slug as needed)
claude mcp add --transport http ats-career-jobs \
  "https://mcp.apify.com/?tools=salmon_chaparral/ats-career-jobs-mcp"

claude mcp add --transport http domain-enricher \
  "https://mcp.apify.com/?tools=salmon_chaparral/domain-contact-tech-enricher"

claude mcp add --transport http shopify-intel \
  "https://mcp.apify.com/?tools=salmon_chaparral/shopify-store-intel"

claude mcp add --transport http seo-llms-auditor \
  "https://mcp.apify.com/?tools=salmon_chaparral/seo-llms-auditor"

claude mcp add --transport http mobile-app-intel \
  "https://mcp.apify.com/?tools=salmon_chaparral/mobile-app-store-intel"

claude mcp add --transport http news-rss-article \
  "https://mcp.apify.com/?tools=salmon_chaparral/news-rss-article-mcp"

claude mcp add --transport http prediction-markets \
  "https://mcp.apify.com/?tools=salmon_chaparral/prediction-markets-mcp"

claude mcp add --transport http sec-edgar-filings \
  "https://mcp.apify.com/?tools=salmon_chaparral/sec-edgar-filings-mcp"

claude mcp add --transport http substack-podcast-intel \
  "https://mcp.apify.com/?tools=salmon_chaparral/substack-podcast-intel"

claude mcp add --transport http extension-plugin-intel \
  "https://mcp.apify.com/?tools=salmon_chaparral/extension-plugin-intel"
```

### Cursor (`~/.cursor/mcp.json` or `.cursor/mcp.json`)

```json
{
  "mcpServers": {
    "ats-career-jobs": {
      "url": "https://mcp.apify.com/?tools=salmon_chaparral/ats-career-jobs-mcp",
      "headers": {
        "Authorization": "Bearer YOUR_APIFY_TOKEN"
      }
    },
    "shopify-store-intel": {
      "url": "https://mcp.apify.com/?tools=salmon_chaparral/shopify-store-intel",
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
    "seo-llms-auditor": {
      "type": "http",
      "url": "https://mcp.apify.com/?tools=salmon_chaparral/seo-llms-auditor",
      "headers": {
        "Authorization": "Bearer ${input:apify_token}"
      }
    },
    "domain-contact-tech-enricher": {
      "type": "http",
      "url": "https://mcp.apify.com/?tools=salmon_chaparral/domain-contact-tech-enricher",
      "headers": {
        "Authorization": "Bearer ${input:apify_token}"
      }
    }
  }
}
```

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

### Cline (`cline_mcp_settings.json`)

```json
{
  "mcpServers": {
    "shopify-store-intel": {
      "type": "streamableHttp",
      "url": "https://mcp.apify.com/?tools=salmon_chaparral/shopify-store-intel",
      "headers": {
        "Authorization": "Bearer YOUR_APIFY_TOKEN"
      }
    }
  }
}
```

### n8n (MCP Client Tool Node)

1. Add an **MCP Client Tool** node to your AI Agent workflow.
2. Set **Transport** to `HTTP Streamable`.
3. Set **Endpoint** to `https://mcp.apify.com/?tools=salmon_chaparral/<slug>`.
4. Set **Authentication** to `Header Auth` with `Authorization: Bearer YOUR_APIFY_TOKEN`.

### Local Stdio Bridge CLI (for stdio-only MCP clients)

Requires Node.js >= 20 (zero external dependencies):

```bash
# List all servers & tool names
npx -y github:CraftCamp1/apify-mcp-servers --list

# Print ready-to-paste config for claude, cursor, vscode, windsurf, or cline
npx -y github:CraftCamp1/apify-mcp-servers --config cursor shopify-store-intel
npx -y github:CraftCamp1/apify-mcp-servers --config cline shopify-store-intel

# Run stdio <-> Streamable HTTP MCP bridge for a single server or all 15 bundled
APIFY_TOKEN=apify_api_... npx -y github:CraftCamp1/apify-mcp-servers ats-career-jobs-mcp
APIFY_TOKEN=apify_api_... npx -y github:CraftCamp1/apify-mcp-servers all
```

---

## Server Reference

### 1. ATS Jobs Scraper & API — Greenhouse, Lever, Ashby & Workable

Scrape live open jobs from company career sites across Greenhouse, Lever, Ashby, Workable, SmartRecruiters, Recruitee, Teamtailor & JSON-LD — auto-detects ATS provider with no API key. Export normalized JSON/CSV or connect via Hosted Apify MCP (RUN mode). $0 start, $1.50/1K jobs.

- **1-Click Apify Console Run:** https://console.apify.com/actors/aD85ep1wmsQuhOzfv/input
- **Apify Store:** https://apify.com/salmon_chaparral/ats-career-jobs-mcp
- **Remote Endpoint:** `https://mcp.apify.com/?tools=salmon_chaparral/ats-career-jobs-mcp`
- **Synchronous RUN REST API:** `https://api.apify.com/v2/acts/salmon_chaparral~ats-career-jobs-mcp/run-sync-get-dataset-items`
- **Official Registry:** `io.github.CraftCamp1/ats-career-jobs-mcp`
- **Glama Connector:** [![ATS Jobs Scraper & API — Greenhouse, Lever, Ashby & Workable connector](https://glama.ai/mcp/connectors/io.github.CraftCamp1/ats-career-jobs-mcp/badges/score.svg)](https://glama.ai/mcp/connectors/io.github.CraftCamp1/ats-career-jobs-mcp)
- **Pricing (Pay-Per-Event):** `$0.0015`–`$0.0008` per job extracted, `$0.001` per ATS detected (free Apify tier includes $5/mo credit).

**Tools:**
- `extract_company_jobs` — Extract normalized open roles from domains, career URLs, ATS URLs, or `provider:slug` pairs (`targets`, `keywords`, `locationFilter`, `remoteOnly`, `departmentFilter`, `includeDescription`, `maxJobsPerCompany`, `maxTotalJobs`).
- `detect_company_ats` — Auto-detect which ATS platform and board slug a list of company domains uses (`targets`).
- `search_jobs_across_companies` — Search and filter open positions across multiple companies with a keyword query (`targets`, `query`, `remoteOnly`, `locationFilter`, `departmentFilter`).

**Example prompts:**
- *"Detect which ATS Linear, Figma, and Stripe use, then list their remote engineering roles."*
- *"Search across `greenhouse:airbnb` and `ashby:ramp` for staff backend jobs in New York."*

---

### 2. Domain Enricher & Email Finder: Leads, DNS & Tech Stack

Bulk domain & lead enrichment from any website or URL list: extract B2B emails, phone numbers, social profiles, DNS MX/SPF/DMARC deliverability hygiene & 70+ tech stack signals — no API key needed. Export JSON/CSV or connect via Hosted Apify MCP (RUN mode). $0 start, $2.50/1K domains.

- **1-Click Apify Console Run:** https://console.apify.com/actors/ueoAuiJgX2e8HRrfR/input
- **Apify Store:** https://apify.com/salmon_chaparral/domain-contact-tech-enricher
- **Remote Endpoint:** `https://mcp.apify.com/?tools=salmon_chaparral/domain-contact-tech-enricher`
- **Synchronous RUN REST API:** `https://api.apify.com/v2/acts/salmon_chaparral~domain-contact-tech-enricher/run-sync-get-dataset-items`
- **Official Registry:** `io.github.CraftCamp1/domain-contact-tech-enricher`
- **Glama Connector:** [![Domain Enricher & Email Finder: Leads, DNS & Tech Stack MCP connector](https://glama.ai/mcp/connectors/io.github.CraftCamp1/domain-contact-tech-enricher/badges/score.svg)](https://glama.ai/mcp/connectors/io.github.CraftCamp1/domain-contact-tech-enricher)
- **Pricing (Pay-Per-Event):** `$0.0025`–`$0.0012` per domain enriched (only charged on successful lookups).

**Tools:**
- `enrich_domain` — Crawl homepage + contact/about/team pages, resolve DNS/MX/SPF/DMARC, detect 70+ technologies, and optionally fetch RDAP (`domain`, `maxPagesPerDomain`, `includeDns`, `includeTechStack`, `includeRdap`).
- `verify_email_hygiene` — Validate syntax, MX records, email provider, SPF/DMARC policy, disposable/role flags, and 0–100 deliverability score without port-25 SMTP probing (`email`).
- `detect_tech_stack` — Fast single-request website tech fingerprinting across HTTP headers, cookies, HTML, meta tags, and scripts (`domain`).

**Example prompts:**
- *"Enrich `linear.app` with contacts, social links, DNS deliverability hygiene, and tech stack."*
- *"Check email deliverability hygiene and SPF/DMARC setup for `sales@stripe.com`."*

---

### 3. Shopify Store Leads Scraper: Products, Apps, Emails & API

Scrape any Shopify store for B2B leads, catalogs & competitive intel: extract products, variant prices, inventory, store emails & social links, plus detect 130+ installed Shopify apps & pixels — no API key. Export JSON/CSV or connect via Hosted Apify MCP (RUN mode). $0 start, $0.50/1K products.

- **1-Click Apify Console Run:** https://console.apify.com/actors/BQjxwAVGyzqRGfzzz/input
- **Apify Store:** https://apify.com/salmon_chaparral/shopify-store-intel
- **Remote Endpoint:** `https://mcp.apify.com/?tools=salmon_chaparral/shopify-store-intel`
- **Synchronous RUN REST API:** `https://api.apify.com/v2/acts/salmon_chaparral~shopify-store-intel/run-sync-get-dataset-items`
- **Official Registry:** `io.github.CraftCamp1/shopify-store-intel`
- **Glama Connector:** [![Shopify Store Intel MCP connector](https://glama.ai/mcp/connectors/io.github.CraftCamp1/shopify-store-intel/badges/score.svg)](https://glama.ai/mcp/connectors/io.github.CraftCamp1/shopify-store-intel)
- **Pricing (Pay-Per-Event):** `$0.003`–`$0.0015` per store profiled, `$0.0005`–`$0.0002` per product row extracted.

**Tools:**
- `profile_shopify_store` — Verify Shopify storefront, detect 120+ installed apps/pixels, compute catalog pricing & stock metrics from `/products.json` + `/collections.json` + `/sitemap.xml`, and extract store contacts (`storeUrl`, `includeProducts`, `maxProducts`, `includeContacts`, `includeCatalogAnalytics`).
- `detect_shopify_apps` — Single-request detection of 120+ Shopify apps across Email/SMS (Klaviyo, Attentive), Support (Gorgias), Reviews, Subscriptions, Loyalty, Analytics, and BNPL (`storeUrl`).
- `extract_shopify_products` — Paginated `/products.json` extraction with variants, prices, compare-at prices, stock availability, SKUs, tags, and images (`storeUrl`, `maxProducts`).

**Example prompts:**
- *"Profile `allbirds.com` and tell me which email/SMS, support, and review apps they run plus their median product price."*
- *"Export the first 50 products with SKU availability from `deathwishcoffee.com`."*

---

### 4. llms.txt & AI Crawler Checker: GPTBot, ClaudeBot & SEO Audit

Check if GPTBot, ClaudeBot, PerplexityBot & OAI-SearchBot can access your sites. Bulk-audit `llms.txt`, `llms-full.txt`, `robots.txt`, XML sitemaps, meta tags, canonicals & JSON-LD for technical SEO, GEO & AEO readiness — no API key. JSON/CSV or Hosted Apify MCP (RUN mode). $0 start, $4/1K pages.

- **1-Click Apify Console Run:** https://console.apify.com/actors/W564ZQxxanExzD14D/input
- **Apify Store:** https://apify.com/salmon_chaparral/seo-llms-auditor
- **Remote Endpoint:** `https://mcp.apify.com/?tools=salmon_chaparral/seo-llms-auditor`
- **Synchronous RUN REST API:** `https://api.apify.com/v2/acts/salmon_chaparral~seo-llms-auditor/run-sync-get-dataset-items`
- **Official Registry:** `io.github.CraftCamp1/seo-llms-auditor`
- **Glama Connector:** [![llms.txt & AI Crawler Checker: GPTBot, ClaudeBot & SEO Audit MCP connector](https://glama.ai/mcp/connectors/io.github.CraftCamp1/seo-llms-auditor/badges/score.svg)](https://glama.ai/mcp/connectors/io.github.CraftCamp1/seo-llms-auditor)
- **Pricing (Pay-Per-Event):** `$0.004`–`$0.0018` per page audited, `$0.005` per site AI-readiness audit.

**Tools:**
- `audit_page_seo` — Inspect HTTP status, redirect chains, TTFB, security/cache headers, meta/canonical/hreflang, OpenGraph/Twitter tags, heading hierarchy, image alt text, JSON-LD errors, optional broken-link sampling, and a 0–100 `seoScore` (`url`, `checkBrokenLinks`).
- `audit_ai_readiness` — Audit `/robots.txt` rules for `GPTBot`, `OAI-SearchBot`, `ChatGPT-User`, `ClaudeBot`, `Claude-SearchBot`, `PerplexityBot`, `Google-Extended`, `CCBot`, and `Applebot-Extended`, plus `/llms.txt` and `/llms-full.txt` validation (`url`, `maxSitemapUrls`).
- `extract_sitemap_urls` — Discover and parse XML sitemaps, recursive sitemap indexes, and `.xml.gz` files (`url`, `maxSitemapUrls`).

**Example prompts:**
- *"Audit `https://docs.apify.com` for AI-search readiness and check whether `ClaudeBot` and `PerplexityBot` are allowed."*
- *"Run a technical SEO audit with broken link checks on `https://example.com`."*

---

### 5. App Store Scraper & Google Play API: Reviews, Charts & ASO

Scrape Apple App Store & Google Play iOS and Android apps: keyword search rankings, ASO signals, top free/paid/grossing charts, app metadata, ratings & user reviews — no API key. Export JSON/CSV or connect via Hosted Apify MCP (RUN mode) at 256MB RAM. $0 start, $0.20/1K reviews.

- **1-Click Apify Console Run:** https://console.apify.com/actors/Btx9uMGL3PJlYNTKj/input
- **Apify Store:** https://apify.com/salmon_chaparral/mobile-app-store-intel
- **Remote Endpoint:** `https://mcp.apify.com/?tools=salmon_chaparral/mobile-app-store-intel`
- **Synchronous RUN REST API:** `https://api.apify.com/v2/acts/salmon_chaparral~mobile-app-store-intel/run-sync-get-dataset-items`
- **Official Registry:** `io.github.CraftCamp1/mobile-app-store-intel`
- **Glama Connector:** [![Mobile App Store Intel MCP connector](https://glama.ai/mcp/connectors/io.github.CraftCamp1/mobile-app-store-intel/badges/score.svg)](https://glama.ai/mcp/connectors/io.github.CraftCamp1/mobile-app-store-intel)
- **Pricing (Pay-Per-Event):** `$0.0015`–`$0.0006` per app profile/chart row, `$0.0002`–`$0.00008` per review extracted.

**Tools:**
- `search_mobile_apps` — Search Apple App Store and/or Google Play by keyword and country storefront (`query`, `store`, `country`, `limit`).
- `get_app_profile` — Fetch normalized metadata (ratings, version, developer, installs, release notes) by Apple track ID/URL or Google Play package ID/URL (`store`, `appId`, `country`).
- `get_app_reviews` — Extract paginated user reviews with star-rating filters (`minRating`/`maxRating`), sorting (`mostrecent`/`mosthelpful`), and cursor pagination (`store`, `appId`, `country`, `limit`, `cursor`).
- `get_app_store_charts` — Fetch live Apple App Store Top Free, Top Paid, or Top Grossing charts by country (`chartType`, `country`, `limit`).

**Example prompts:**
- *"Pull the 25 most recent 1-star and 2-star Google Play reviews for `notion.id` and summarize top complaints."*
- *"Compare the top 20 Apple App Store Top Grossing apps in `us` vs `gb`."*

---

### 6. Google News Scraper & RSS API: Feeds & Articles to Markdown

Scrape Google News by keyword, aggregate RSS/Atom/JSON feeds, search Hacker News & extract clean full-text Markdown article bodies — no API key, blocked or failed feeds never charged. Export JSON/CSV or connect via Hosted Apify MCP (RUN mode). $0 start, $0.50/1K news items.

- **1-Click Apify Console Run:** https://console.apify.com/actors/oBbjL4OeFidiDIYZQ/input
- **Apify Store:** https://apify.com/salmon_chaparral/news-rss-article-mcp
- **Remote Endpoint:** `https://mcp.apify.com/?tools=salmon_chaparral/news-rss-article-mcp`
- **Synchronous RUN REST API:** `https://api.apify.com/v2/acts/salmon_chaparral~news-rss-article-mcp/run-sync-get-dataset-items`
- **Official Registry:** `io.github.CraftCamp1/news-rss-article-mcp`
- **Glama Connector:** [![Google News, RSS/Atom Feeds & Article Extractor MCP connector](https://glama.ai/mcp/connectors/io.github.CraftCamp1/news-rss-article-mcp/badges/score.svg)](https://glama.ai/mcp/connectors/io.github.CraftCamp1/news-rss-article-mcp)
- **Pricing (Pay-Per-Event):** `$0.0005`–`$0.0002` per news/feed item extracted, `$0.002`–`$0.0008` per full article Markdown extracted.

**Tools:**
- `search_google_news` — Search live Google News RSS headlines by keyword, topic, country, language, and recency window (`query`, `topic`, `country`, `language`, `limit`, `sinceHours`).
- `read_rss_feeds` — Parse RSS 2.0, Atom 1.0, or JSON Feed 1.1 URLs (or auto-discover feeds from a website) with keyword/recency filters (`urls`, `keywordFilter`, `limitPerFeed`, `sinceHours`).
- `search_hacker_news` — Search Hacker News stories via Algolia sorted by relevance or recency with point/comment filters (`query`, `sortBy`, `minPoints`, `sinceHours`, `limit`).
- `extract_article_markdown` — Fetch an article URL over pure HTTP and return clean Markdown, author, publish date, reading time, and JSON-LD metadata (`url`, `maxChars`).

**Example prompts:**
- *"Find the highest-upvoted Hacker News threads about MCP in the last 72 hours and extract clean Markdown from the top 2 articles."*
- *"Monitor Google News for `Shopify checkout` over the last 24 hours in US English."*

---

### 7. Polymarket & Kalshi Scraper: Prediction Markets Odds & API

Get live prediction market odds from Polymarket, Kalshi, Manifold & Metaculus — no login or API key. Extract YES/NO prices, implied probability, L2 orderbooks, volume & cross-venue arbitrage spreads. Export JSON/CSV or connect via Hosted Apify MCP (RUN mode). $0 start, $1.00/1K markets.

- **1-Click Apify Console Run:** https://console.apify.com/actors/SrOg1wbukRC3KGGaz/input
- **Apify Store:** https://apify.com/salmon_chaparral/prediction-markets-mcp
- **Remote Endpoint:** `https://mcp.apify.com/?tools=salmon_chaparral/prediction-markets-mcp`
- **Synchronous RUN REST API:** `https://api.apify.com/v2/acts/salmon_chaparral~prediction-markets-mcp/run-sync-get-dataset-items`
- **Official Registry:** `io.github.CraftCamp1/prediction-markets-mcp`
- **Glama Connector:** [![Polymarket & Kalshi Scraper: Prediction Markets Odds & API connector](https://glama.ai/mcp/connectors/io.github.CraftCamp1/prediction-markets-mcp/badges/score.svg)](https://glama.ai/mcp/connectors/io.github.CraftCamp1/prediction-markets-mcp)
- **Pricing (Pay-Per-Event):** `$0.001`–`$0.0004` per normalized market, `$0.002`–`$0.0008` per L2 orderbook snapshot.

**Tools:**
- `search_prediction_markets` — Search and rank open markets across Polymarket, Kalshi, Manifold, and Metaculus with normalized YES/NO probabilities, spreads, and 24h volume (`query`, `venues`, `limitPerVenue`, `minVolumeUsd`).
- `get_market_orderbook` — Fetch live L2 orderbook bids, asks, mid-price, bid-ask spread (bps), and top-of-book liquidity for Polymarket or Kalshi (`venue`, `marketId`, `depth`).
- `compare_cross_venue_odds` — Match prediction market questions across venues and compute cross-venue probability spreads (`topic`, `venues`, `minSpreadPct`, `limit`).
- `get_top_movers_and_volume` — Return highest-volume active markets right now across venues (`venues`, `limit`).

**Example prompts:**
- *"Compare Polymarket vs Kalshi odds on Fed rate cuts and flag spreads wider than 2%."*
- *"Pull the top 10 highest-volume markets on Polymarket and inspect the L2 orderbook on the top macro market."*

---

### 8. SEC EDGAR Filings Scraper: 10-K, 8-K, XBRL, Form 4 & Form D

Scrape official SEC EDGAR 10-K, 10-Q & 8-K filings, normalized XBRL financial statements, Form 4 insider trades & Form D startup funding leads — no API key, unmatched tickers free. Export JSON/CSV or connect via Hosted Apify MCP (RUN mode). $0 start, $2.00/1K filings.

- **1-Click Apify Console Run:** https://console.apify.com/actors/MUnpYGUk252SXAgrV/input
- **Apify Store:** https://apify.com/salmon_chaparral/sec-edgar-filings-mcp
- **Remote Endpoint:** `https://mcp.apify.com/?tools=salmon_chaparral/sec-edgar-filings-mcp`
- **Synchronous RUN REST API:** `https://api.apify.com/v2/acts/salmon_chaparral~sec-edgar-filings-mcp/run-sync-get-dataset-items`
- **Official Registry:** `io.github.CraftCamp1/sec-edgar-filings-mcp`
- **Glama Connector:** [![SEC EDGAR Filings, XBRL, Form 4 & Form D Intel MCP connector](https://glama.ai/mcp/connectors/io.github.CraftCamp1/sec-edgar-filings-mcp/badges/score.svg)](https://glama.ai/mcp/connectors/io.github.CraftCamp1/sec-edgar-filings-mcp)
- **Pricing (Pay-Per-Event):** `$0.002`–`$0.0008` per SEC filing / Form 4 / Form D record, `$0.005`–`$0.002` per XBRL company financial statement bundle.

**Tools:**
- `get_company_filings` — Resolve ticker or CIK and list recent 10-K, 10-Q, 8-K, S-1, 13F-HR, and DEF 14A filings with direct EDGAR URLs (`tickerOrCik`, `forms`, `limit`).
- `get_xbrl_financials` — Extract normalized annual/quarterly XBRL fundamentals (revenue, operating income, net income, EPS, balance sheet, cash flows) (`tickerOrCik`, `period`, `years`).
- `get_insider_form4_trades` — Parse recent SEC Form 4 insider buys and sells with insider role, transaction code, shares, and dollar value (`tickerOrCik`, `days`, `limit`).
- `search_formd_funding` — Discover newly filed SEC Form D private startup and fund capital raises with offering size, amount sold, industry, and state (`query`, `days`, `minAmountUsd`, `limit`).
- `search_sec_filings_fulltext` — Full-text EFTS search across SEC EDGAR filings by query, form type, and date range (`query`, `forms`, `dateFrom`, `dateTo`, `limit`).

**Example prompts:**
- *"Pull NVDA's last 4 annual XBRL income statements and any Form 4 insider trades from the last 30 days."*
- *"Find SEC Form D startup funding rounds over $5M mentioning `AI` filed in the last 14 days."*

---

### 9. Substack Scraper & Podcast Scraper: Posts, RSS & Host Emails

Scrape Substack newsletters, publications & full Markdown posts plus Apple Podcasts top charts, listener reviews, RSS episodes & verified podcast host contact emails — no API key. Export JSON/CSV or connect via Hosted Apify MCP (RUN mode). $0 start, $0.80/1K posts.

- **1-Click Apify Console Run:** https://console.apify.com/actors/RbxjFNTfSaP4g1bPA/input
- **Apify Store:** https://apify.com/salmon_chaparral/substack-podcast-intel
- **Remote Endpoint:** `https://mcp.apify.com/?tools=salmon_chaparral/substack-podcast-intel`
- **Synchronous RUN REST API:** `https://api.apify.com/v2/acts/salmon_chaparral~substack-podcast-intel/run-sync-get-dataset-items`
- **Official Registry:** `io.github.CraftCamp1/substack-podcast-intel`
- **Glama Connector:** [![Substack Newsletters & Podcast Creator Intel MCP connector](https://glama.ai/mcp/connectors/io.github.CraftCamp1/substack-podcast-intel/badges/score.svg)](https://glama.ai/mcp/connectors/io.github.CraftCamp1/substack-podcast-intel)
- **Pricing (Pay-Per-Event):** `$0.0025`–`$0.001` per creator publication/podcast enriched, `$0.0008`–`$0.0003` per post/episode/review item.

**Tools:**
- `search_substack_publications` — Discover Substack newsletters by keyword with author, domain, subscriber tier badge, and description (`query`, `limit`).
- `get_substack_posts` — Fetch recent posts from any Substack publication (`*.substack.com` or custom domain) with reaction counts and optional full Markdown body (`publicationUrl`, `limit`, `includeBodyMarkdown`).
- `search_podcasts_with_contacts` — Search Apple Podcasts and parse each show's live RSS feed to extract host `<itunes:email>`, owner name, cadence, and recent episodes (`query`, `country`, `limit`, `episodesPerShow`).
- `get_podcast_reviews_and_charts` — Fetch Apple Podcasts Top Charts by country or extract recent listener reviews for a podcast ID (`action`, `podcastId`, `country`, `limit`).

**Example prompts:**
- *"Find 15 B2B SaaS podcasts with verified host RSS contact emails for sponsorship outreach."*
- *"Fetch the 5 latest posts in Markdown from a Substack publication and summarize recurring themes."*

---

### 10. Chrome Web Store Scraper: Extensions, Firefox, VS Code & WP

Scrape Chrome Web Store extensions, Firefox Add-ons (AMO), VS Code Marketplace & WordPress.org plugins: user counts, ratings, versions, metadata & user reviews — no API key. Export JSON/CSV or connect via Hosted Apify MCP (RUN mode). $0 start, $0.30/1K reviews.

- **1-Click Apify Console Run:** https://console.apify.com/actors/lqy7ad8dPDMPsAHWm/input
- **Apify Store:** https://apify.com/salmon_chaparral/extension-plugin-intel
- **Remote Endpoint:** `https://mcp.apify.com/?tools=salmon_chaparral/extension-plugin-intel`
- **Synchronous RUN REST API:** `https://api.apify.com/v2/acts/salmon_chaparral~extension-plugin-intel/run-sync-get-dataset-items`
- **Official Registry:** `io.github.CraftCamp1/extension-plugin-intel`
- **Glama Connector:** [![Chrome, Firefox, VS Code & WordPress Plugin Intel MCP connector](https://glama.ai/mcp/connectors/io.github.CraftCamp1/extension-plugin-intel/badges/score.svg)](https://glama.ai/mcp/connectors/io.github.CraftCamp1/extension-plugin-intel)
- **Pricing (Pay-Per-Event):** `$0.0015`–`$0.0006` per extension/plugin profiled, `$0.0003`–`$0.00012` per review extracted.

**Tools:**
- `search_extensions_plugins` — Search Chrome Web Store, Firefox AMO, VS Code Marketplace, and WordPress.org in one call with normalized installs, ratings, and version dates (`query`, `marketplaces`, `limitPerMarketplace`).
- `get_extension_details` — Fetch full normalized metadata for a specific Chrome, Firefox, VS Code, or WordPress extension/plugin ID or URL (`marketplace`, `idOrUrl`).
- `get_extension_reviews` — Extract structured written user reviews and star ratings from Chrome Web Store or Firefox AMO (`marketplace`, `idOrUrl`, `limit`).
- `compare_niche_opportunities` — Score market opportunities for a keyword by ranking high-install, low-rating, or stale-update incumbents (`query`, `marketplaces`, `minUsers`, `maxRating`, `limitPerMarketplace`).

**Example prompts:**
- *"Find Chrome Web Store extensions for `invoice` with over 10,000 users and ratings under 4.0, then extract their recent negative reviews."*
- *"Compare top `markdown` plugins across VS Code Marketplace and WordPress.org."*

---

<!-- PURE-HTTP-SCRAPER-ACTORS-START -->
## Pure-HTTP Apify Store Scrapers, Hosted MCP & Public Saved Tasks (5 Actors · 14 Saved Tasks)

In addition to the 10 dedicated multi-tool MCP Servers above, `salmon_chaparral` publishes **5 pure-HTTP Apify Store RUN scrapers** (`usesStandbyMode: false`, 256 MB RAM, zero headless browser, tiered PPE pricing) — all **5/5** are registered on the **Official MCP Registry** (`io.github.CraftCamp1/<slug>`) with RUN-mode Hosted MCP (`https://mcp.apify.com/?tools=salmon_chaparral/<slug>`), and can also be invoked via **1-Click Apify Console**, pre-configured **Public Saved Tasks**, or synchronous REST API (`POST https://api.apify.com/v2/acts/salmon_chaparral~<slug>/run-sync-get-dataset-items`):

| Scraper Actor | Tiered PPE Pricing ($0 Start) | Hosted MCP & Official Registry | 1-Click Console Run | Store | Public Saved Tasks (14) |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **[YouTube Transcript Scraper API: Subtitles, SRT & AI Markdown](https://craftcamp1.github.io/apify-mcp-servers/actors/youtube-transcript-scraper.html)** | from `$1/1K` transcripts (`$2 → $1/1K`, `$0.002–$0.001`) | `io.github.CraftCamp1/youtube-transcript-scraper`<br>`https://mcp.apify.com/?tools=salmon_chaparral/youtube-transcript-scraper` | [**Run in Console →**](https://console.apify.com/actors/CAXlffv2WMpuUDgdM/input) | [Store](https://apify.com/salmon_chaparral/youtube-transcript-scraper) | [YouTube Transcript to Clean AI Markdown & RAG Chunks API](https://apify.com/salmon_chaparral/youtube-transcript-scraper/examples/youtube-video-transcript-rag-markdown) · [Bulk YouTube SRT Subtitles & Timed Captions Scraper API](https://apify.com/salmon_chaparral/youtube-transcript-scraper/examples/youtube-bulk-srt-subtitles-extractor) |
| **[Website to Markdown Crawler: Docs, Sitemaps & LLM RAG](https://craftcamp1.github.io/apify-mcp-servers/actors/website-markdown-rag-crawler.html)** | from `$0.50/1K` pages (`$1 → $0.50/1K`, `$0.001–$0.0005`) | `io.github.CraftCamp1/website-markdown-rag-crawler`<br>`https://mcp.apify.com/?tools=salmon_chaparral/website-markdown-rag-crawler` | [**Run in Console →**](https://console.apify.com/actors/7IAeONVOMutndReP6/input) | [Store](https://apify.com/salmon_chaparral/website-markdown-rag-crawler) | [Docs & llms.txt to Clean Markdown & LLM RAG Chunker API](https://apify.com/salmon_chaparral/website-markdown-rag-crawler/examples/docs-llms-txt-to-rag-markdown-chunks) · [Sitemap.xml Website to Clean GFM Markdown Crawler API](https://apify.com/salmon_chaparral/website-markdown-rag-crawler/examples/sitemap-xml-website-to-markdown-crawler) · [Bulk Webpage URLs to Clean LLM Markdown & Metadata API](https://apify.com/salmon_chaparral/website-markdown-rag-crawler/examples/bulk-webpages-to-llm-markdown-extractor) |
| **[YouTube Channel Scraper: Videos, Playlists, Views & Stats](https://craftcamp1.github.io/apify-mcp-servers/actors/youtube-channel-video-scraper.html)** | from `$0.25/1K` videos (`$0.50 → $0.25/1K`, `$0.0005–$0.00025`) | `io.github.CraftCamp1/youtube-channel-video-scraper`<br>`https://mcp.apify.com/?tools=salmon_chaparral/youtube-channel-video-scraper` | [**Run in Console →**](https://console.apify.com/actors/kzc9EpOcsagyOVL92/input) | [Store](https://apify.com/salmon_chaparral/youtube-channel-video-scraper) | [YouTube Channel Latest Videos, Views & Likes Scraper API](https://apify.com/salmon_chaparral/youtube-channel-video-scraper/examples/youtube-channel-latest-videos-monitor) · [YouTube Playlist Video URLs, Views & Duration Scraper](https://apify.com/salmon_chaparral/youtube-channel-video-scraper/examples/youtube-playlist-videos-metadata-extractor) · [Bulk YouTube Video Metadata, Views & Duration Scraper](https://apify.com/salmon_chaparral/youtube-channel-video-scraper/examples/youtube-bulk-video-stats-metadata-api) |
| **[Google Trends Scraper: Daily Trending Searches & Keywords](https://craftcamp1.github.io/apify-mcp-servers/actors/google-trends-fast-scraper.html)** | from `$0.60/1K` records (`$1 → $0.60/1K`, `$0.001–$0.0006`) | `io.github.CraftCamp1/google-trends-fast-scraper`<br>`https://mcp.apify.com/?tools=salmon_chaparral/google-trends-fast-scraper` | [**Run in Console →**](https://console.apify.com/actors/6OEAOwIJVmIgVJnsk/input) | [Store](https://apify.com/salmon_chaparral/google-trends-fast-scraper) | [Google Trends US Daily Trending Searches & News JSON API](https://apify.com/salmon_chaparral/google-trends-fast-scraper/examples/google-trends-us-daily-trending-searches) · [Multi-Country Google Trends Daily Searches API (US/UK/DE)](https://apify.com/salmon_chaparral/google-trends-fast-scraper/examples/google-trends-multi-country-global-tracker) · [Keyword Velocity API: Google Autocomplete, HN & Wikipedia](https://apify.com/salmon_chaparral/google-trends-fast-scraper/examples/keyword-autocomplete-hn-wikipedia-velocity) |
| **[Keyword Autocomplete Scraper: Google, YouTube & Amazon SEO](https://craftcamp1.github.io/apify-mcp-servers/actors/keyword-autocomplete-scraper.html)** | from `$0.30/1K` suggestions (`$0.50 → $0.30/1K`, `$0.0005–$0.0003`) | `io.github.CraftCamp1/keyword-autocomplete-scraper`<br>`https://mcp.apify.com/?tools=salmon_chaparral/keyword-autocomplete-scraper` | [**Run in Console →**](https://console.apify.com/actors/NINMXuG3irrGyiGyq/input) | [Store](https://apify.com/salmon_chaparral/keyword-autocomplete-scraper) | [Multi-Engine SEO Keyword Autocomplete API (Google/Bing)](https://apify.com/salmon_chaparral/keyword-autocomplete-scraper/examples/multi-engine-seo-keyword-suggestions-api) · [Google & YouTube Question & Comparison Keywords Scraper](https://apify.com/salmon_chaparral/keyword-autocomplete-scraper/examples/google-youtube-questions-comparison-keywords) · [Amazon & Google A-Z Long-Tail Buyer Keywords Scraper API](https://apify.com/salmon_chaparral/keyword-autocomplete-scraper/examples/amazon-ecommerce-az-longtail-keywords-scraper) |

<!-- PURE-HTTP-SCRAPER-ACTORS-END -->

---

## Authentication & Billing

- Every server supports **Apify OAuth** at `https://mcp.apify.com/?tools=salmon_chaparral/<slug>` and **Bearer API tokens** (`Authorization: Bearer <APIFY_TOKEN>`).
- Apify's free plan includes **$5/month in platform credits**, enough for thousands of MCP tool calls before any paid plan is needed.
- **Pay-Per-Event only on successful results** — invalid inputs or unreachable targets are never charged.

## License

Documentation and client configuration snippets in this repository are licensed under the [MIT License](./LICENSE). Hosted Apify Actors are operated by [salmon_chaparral on Apify](https://apify.com/salmon_chaparral).
