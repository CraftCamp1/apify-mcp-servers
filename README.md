# Apify MCP Servers

A Node.js launcher, configuration examples, and documentation for connecting hosted Apify tools to MCP clients. There are 10 dedicated multi-tool integrations and 5 additional scrapers.

Use this repository to explore the tools locally, configure an MCP client, or call the hosted actors from your own scripts. The launcher and examples are open source; the hosted actors run separately on Apify.

**[Documentation and config generator](https://craftcamp1.github.io/apify-mcp-servers/)** · [MCP Registry](https://registry.modelcontextprotocol.io/v0/servers?search=CraftCamp1) · [Apify Store](https://apify.com/salmon_chaparral)

## Quick start

### Inspect the launcher offline

Requires Node.js 20 or newer (CI tests 22 and 24). There are no runtime dependencies. Listing integrations and generating configuration do not require internet access, an Apify account, or a token.

```bash
git clone https://github.com/CraftCamp1/apify-mcp-servers.git
cd apify-mcp-servers
node bin/apify-mcp.mjs --list
node bin/apify-mcp.mjs --config cursor ats-career-jobs-mcp
```

`--list` prints JSON metadata for the 10 dedicated integrations. `--config` prints a client snippet pointing to `https://mcp.apify.com/?tools=salmon_chaparral/ats-career-jobs-mcp`; replace `YOUR_APIFY_TOKEN` before using that snippet. `--list-actors` lists the 5 additional scrapers.

### Try a live example

With internet access, this example reads publicly available ATS job data without an Apify account:

```bash
node templates/greenhouse-lever-ashby-ats-jobs/demo.mjs --limit 5
```

The JSON output includes per-board fetch results and sample jobs. Check `boards` for provider errors; a partial result is not proof that every board succeeded.

The [starter template](templates/greenhouse-lever-ashby-ats-jobs/) includes source and setup instructions. See [recipes](recipes/) and [all starter templates](templates/) for more examples.

## Quick Connect

For clients that support remote MCP, connect a server via Streamable HTTP. For example, in Claude Code:

```bash
claude mcp add --transport http ats-career-jobs "https://mcp.apify.com/?tools=salmon_chaparral/ats-career-jobs-mcp"
```

Authenticate with Apify when prompted. For Bearer-token and client-specific configurations, use the [config generator](https://craftcamp1.github.io/apify-mcp-servers/#config-generator) or the [connection guide](REFERENCE.md#quick-connect).

For stdio-only clients, the repository also includes a zero-runtime-dependency bridge:

```bash
npx -y github:CraftCamp1/apify-mcp-servers --list
npx -y github:CraftCamp1/apify-mcp-servers --config cursor shopify-store-intel
```

Set `APIFY_TOKEN` in your environment for authenticated use. The bridge source is in [bin/apify-mcp.mjs](bin/apify-mcp.mjs).

## Live Remote MCP Servers

Choose a tool based on the data you need. Each linked guide contains setup instructions and parameters.

| Integration | What it does | Connect | Run | Pricing |
| --- | --- | --- | --- | --- |
| [ats-career-jobs-mcp](https://craftcamp1.github.io/apify-mcp-servers/servers/ats-career-jobs-mcp.html) | Job listings from Greenhouse, Lever, Ashby and Workable | [MCP](https://mcp.apify.com/?tools=salmon_chaparral/ats-career-jobs-mcp) | [Try free on Apify ($5/mo credit)](https://console.apify.com/actors/aD85ep1wmsQuhOzfv/input) | [Store](https://apify.com/salmon_chaparral/ats-career-jobs-mcp) |
| [domain-contact-tech-enricher](https://craftcamp1.github.io/apify-mcp-servers/servers/domain-contact-tech-enricher.html) | Domain contacts, DNS and technology stack | [MCP](https://mcp.apify.com/?tools=salmon_chaparral/domain-contact-tech-enricher) | [Console](https://console.apify.com/actors/ueoAuiJgX2e8HRrfR/input) | [Store](https://apify.com/salmon_chaparral/domain-contact-tech-enricher) |
| [shopify-store-intel](https://craftcamp1.github.io/apify-mcp-servers/servers/shopify-store-intel.html) | Shopify products, store profiles and installed apps | [MCP](https://mcp.apify.com/?tools=salmon_chaparral/shopify-store-intel) | [Console](https://console.apify.com/actors/BQjxwAVGyzqRGfzzz/input) | [Store](https://apify.com/salmon_chaparral/shopify-store-intel) |
| [seo-llms-auditor](https://craftcamp1.github.io/apify-mcp-servers/servers/seo-llms-auditor.html) | Page SEO, sitemap and crawler-access checks | [MCP](https://mcp.apify.com/?tools=salmon_chaparral/seo-llms-auditor) | [Console](https://console.apify.com/actors/W564ZQxxanExzD14D/input) | [Store](https://apify.com/salmon_chaparral/seo-llms-auditor) |
| [mobile-app-store-intel](https://craftcamp1.github.io/apify-mcp-servers/servers/mobile-app-store-intel.html) | App Store and Google Play reviews, charts and profiles | [MCP](https://mcp.apify.com/?tools=salmon_chaparral/mobile-app-store-intel) | [Console](https://console.apify.com/actors/Btx9uMGL3PJlYNTKj/input) | [Store](https://apify.com/salmon_chaparral/mobile-app-store-intel) |
| [news-rss-article-mcp](https://craftcamp1.github.io/apify-mcp-servers/servers/news-rss-article-mcp.html) | News search, RSS feeds and article Markdown | [MCP](https://mcp.apify.com/?tools=salmon_chaparral/news-rss-article-mcp) | [Console](https://console.apify.com/actors/oBbjL4OeFidiDIYZQ/input) | [Store](https://apify.com/salmon_chaparral/news-rss-article-mcp) |
| [prediction-markets-mcp](https://craftcamp1.github.io/apify-mcp-servers/servers/prediction-markets-mcp.html) | Polymarket and Kalshi market data and orderbooks | [MCP](https://mcp.apify.com/?tools=salmon_chaparral/prediction-markets-mcp) | [Console](https://console.apify.com/actors/SrOg1wbukRC3KGGaz/input) | [Store](https://apify.com/salmon_chaparral/prediction-markets-mcp) |
| [sec-edgar-filings-mcp](https://craftcamp1.github.io/apify-mcp-servers/servers/sec-edgar-filings-mcp.html) | Public company filings and financial statements | [MCP](https://mcp.apify.com/?tools=salmon_chaparral/sec-edgar-filings-mcp) | [Console](https://console.apify.com/actors/MUnpYGUk252SXAgrV/input) | [Store](https://apify.com/salmon_chaparral/sec-edgar-filings-mcp) |
| [substack-podcast-intel](https://craftcamp1.github.io/apify-mcp-servers/servers/substack-podcast-intel.html) | Substack publications and podcasts | [MCP](https://mcp.apify.com/?tools=salmon_chaparral/substack-podcast-intel) | [Console](https://console.apify.com/actors/RbxjFNTfSaP4g1bPA/input) | [Store](https://apify.com/salmon_chaparral/substack-podcast-intel) |
| [extension-plugin-intel](https://craftcamp1.github.io/apify-mcp-servers/servers/extension-plugin-intel.html) | Browser and editor extension listings | [MCP](https://mcp.apify.com/?tools=salmon_chaparral/extension-plugin-intel) | [Console](https://console.apify.com/actors/lqy7ad8dPDMPsAHWm/input) | [Store](https://apify.com/salmon_chaparral/extension-plugin-intel) |

<!-- PURE-HTTP-SCRAPER-ACTORS-START -->

## Additional scrapers

These five hosted actors can also be connected over MCP or invoked directly through the Apify API.

| Scraper | Connect | Run | Pricing | Registry ID |
| --- | --- | --- | --- | --- |
| [YouTube transcripts](https://craftcamp1.github.io/apify-mcp-servers/actors/youtube-transcript-scraper.html) | [MCP](https://mcp.apify.com/?tools=salmon_chaparral/youtube-transcript-scraper) | [Console](https://console.apify.com/actors/CAXlffv2WMpuUDgdM/input) | [Store](https://apify.com/salmon_chaparral/youtube-transcript-scraper) | `io.github.CraftCamp1/youtube-transcript-scraper` |
| [Website to Markdown](https://craftcamp1.github.io/apify-mcp-servers/actors/website-markdown-rag-crawler.html) | [MCP](https://mcp.apify.com/?tools=salmon_chaparral/website-markdown-rag-crawler) | [Console](https://console.apify.com/actors/7IAeONVOMutndReP6/input) | [Store](https://apify.com/salmon_chaparral/website-markdown-rag-crawler) | `io.github.CraftCamp1/website-markdown-rag-crawler` |
| [YouTube channel metadata](https://craftcamp1.github.io/apify-mcp-servers/actors/youtube-channel-video-scraper.html) | [MCP](https://mcp.apify.com/?tools=salmon_chaparral/youtube-channel-video-scraper) | [Console](https://console.apify.com/actors/kzc9EpOcsagyOVL92/input) | [Store](https://apify.com/salmon_chaparral/youtube-channel-video-scraper) | `io.github.CraftCamp1/youtube-channel-video-scraper` |
| [Google Trends](https://craftcamp1.github.io/apify-mcp-servers/actors/google-trends-fast-scraper.html) | [MCP](https://mcp.apify.com/?tools=salmon_chaparral/google-trends-fast-scraper) | [Console](https://console.apify.com/actors/6OEAOwIJVmIgVJnsk/input) | [Store](https://apify.com/salmon_chaparral/google-trends-fast-scraper) | `io.github.CraftCamp1/google-trends-fast-scraper` |
| [Keyword suggestions](https://craftcamp1.github.io/apify-mcp-servers/actors/keyword-autocomplete-scraper.html) | [MCP](https://mcp.apify.com/?tools=salmon_chaparral/keyword-autocomplete-scraper) | [Console](https://console.apify.com/actors/NINMXuG3irrGyiGyq/input) | [Store](https://apify.com/salmon_chaparral/keyword-autocomplete-scraper) | `io.github.CraftCamp1/keyword-autocomplete-scraper` |

### Example tasks

- **YouTube transcripts:** [Example 1](https://apify.com/salmon_chaparral/youtube-transcript-scraper/examples/youtube-video-transcript-rag-markdown) · [Example 2](https://apify.com/salmon_chaparral/youtube-transcript-scraper/examples/youtube-bulk-srt-subtitles-extractor)
- **Website to Markdown:** [Example 1](https://apify.com/salmon_chaparral/website-markdown-rag-crawler/examples/docs-llms-txt-to-rag-markdown-chunks) · [Example 2](https://apify.com/salmon_chaparral/website-markdown-rag-crawler/examples/sitemap-xml-website-to-markdown-crawler) · [Example 3](https://apify.com/salmon_chaparral/website-markdown-rag-crawler/examples/bulk-webpages-to-llm-markdown-extractor)
- **YouTube channel metadata:** [Example 1](https://apify.com/salmon_chaparral/youtube-channel-video-scraper/examples/youtube-channel-latest-videos-monitor) · [Example 2](https://apify.com/salmon_chaparral/youtube-channel-video-scraper/examples/youtube-playlist-videos-metadata-extractor) · [Example 3](https://apify.com/salmon_chaparral/youtube-channel-video-scraper/examples/youtube-bulk-video-stats-metadata-api)
- **Google Trends:** [Example 1](https://apify.com/salmon_chaparral/google-trends-fast-scraper/examples/google-trends-us-daily-trending-searches) · [Example 2](https://apify.com/salmon_chaparral/google-trends-fast-scraper/examples/google-trends-multi-country-global-tracker) · [Example 3](https://apify.com/salmon_chaparral/google-trends-fast-scraper/examples/keyword-autocomplete-hn-wikipedia-velocity)
- **Keyword suggestions:** [Example 1](https://apify.com/salmon_chaparral/keyword-autocomplete-scraper/examples/multi-engine-seo-keyword-suggestions-api) · [Example 2](https://apify.com/salmon_chaparral/keyword-autocomplete-scraper/examples/google-youtube-questions-comparison-keywords) · [Example 3](https://apify.com/salmon_chaparral/keyword-autocomplete-scraper/examples/amazon-ecommerce-az-longtail-keywords-scraper)

<!-- PURE-HTTP-SCRAPER-ACTORS-END -->

## REST API

The same actors can be called directly using a token from [Apify Integrations](https://console.apify.com/settings/integrations). Here's an example for retrieving ATS jobs from a few companies.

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

For other actor payloads, full client configs, benchmarks and tool schemas, see the [reference guide](REFERENCE.md).

## Development

```bash
npm ci
npm run lint
npm test
```

`lint` syntax-checks the JavaScript launcher, scripts, starters, recipes, and documentation code without executing hosted actors. Tests cover configuration, JSON-RPC forwarding, SSE parsing, templates, and documentation consistency; they run offline. [CI](https://github.com/CraftCamp1/apify-mcp-servers/actions/workflows/ci.yml) runs both checks on pull requests.

`npm run check:live` is a separate network-dependent integration check, not a CI gate. Hosted calls and billing are not exercised by the offline test suite.

- [bin/](bin/) – launcher and client configuration output
- [templates/](templates/) – runnable starter projects
- [recipes/](recipes/) – example workflows
- [docs/](docs/) – documentation site
- [test/](test/) – automated regression checks

See [CONTRIBUTING.md](CONTRIBUTING.md) for setup, test instructions, and what to include in a pull request.

If something breaks, please [open an issue](https://github.com/CraftCamp1/apify-mcp-servers/issues) with the client, actor slug, expected result and a minimal reproduction. Do not include API tokens.

## Authentication & Billing

Hosted actors require Apify authentication (OAuth or API token). Local starter examples can run without an Apify account where documented. Hosted pricing and free credits are managed by Apify; check the individual Store page for current limits and costs before running a paid operation.

## License

The launcher, configuration examples and documentation in this repository are MIT-licensed. Hosted actors are operated separately by [salmon_chaparral](https://apify.com/salmon_chaparral). See [LICENSE](LICENSE).
