# B2B Domain Contact, DNS MX/SPF/DMARC Hygiene & Tech-Stack Enricher + MCP Starter

Enrich any B2B domain with native DNS MX/SPF/DMARC email hygiene, mail provider detection, social profiles, and website tech-stack fingerprints using zero browser overhead, then scale to multi-page contact crawling and 70+ tech signatures (`enrich_domain`, `verify_email_hygiene`, `detect_tech_stack`) in **Claude Code**, **Cursor**, **n8n**, or **LangChain**.

## 1. Run Immediately (Zero Auth, Zero Dependencies)

Requires Node.js >= 20:

```bash
node templates/domain-contact-tech-enricher/demo.mjs
node templates/domain-contact-tech-enricher/demo.mjs --domain linear.app
```

## 2. Connect Hosted Domain Contact & Tech Stack Enricher MCP

- **Apify Store:** https://apify.com/salmon_chaparral/domain-contact-tech-enricher
- **Remote Streamable HTTP Endpoint:** `https://mcp.apify.com/?tools=salmon_chaparral/domain-contact-tech-enricher`
- **Glama Connector:** https://glama.ai/mcp/connectors/io.github.CraftCamp1/domain-contact-tech-enricher
- **Official MCP Registry:** `io.github.CraftCamp1/domain-contact-tech-enricher`

### Claude Code

```bash
bash templates/domain-contact-tech-enricher/claude-code.sh
```

### Cursor

Copy [`cursor-mcp.json`](./cursor-mcp.json) into `.cursor/mcp.json` (or `~/.cursor/mcp.json`) and set your Apify API token.

### n8n

Import [`n8n-workflow.json`](./n8n-workflow.json) in n8n (**Workflows -> Import from File**) and add a Header Auth credential (`Authorization: Bearer YOUR_APIFY_TOKEN`).

### LangChain (Python)

```bash
pip install langchain-mcp-adapters langgraph langchain-openai
APIFY_TOKEN=apify_api_... python templates/domain-contact-tech-enricher/langchain_agent.py
```

## Why Upgrade from the Single-Page Script to the Hosted MCP Server

| Capability | Local `demo.mjs` | Hosted `domain-contact-tech-enricher` |
| :--- | :--- | :--- |
| Contact discovery | Homepage HTML social links & mailto scan | Multi-page crawl (homepage + contact/about/team/legal) for role & personal emails, phones, and JSON-LD org data |
| Email deliverability hygiene | Domain MX, SPF, and DMARC TXT records | Full `verify_email_hygiene` with disposable/role detection and 0–100 deliverability verdict (no port-25 SMTP) |
| Tech-stack fingerprinting | 14 common HTTP/HTML signatures | 70+ deterministic signatures across CMS, Frameworks, Analytics, CRM/Chat, Payments, and CDN/Hosting + optional RDAP |
| Billing | Free | $5/mo free Apify credits; Pay-Per-Event (invalid/unreachable domains never billed) |
