#!/usr/bin/env node
/**
 * Zero-dependency stdio <-> Streamable HTTP MCP bridge and config helper
 * for hosted salmon_chaparral Apify MCP servers.
 */
import { createInterface } from 'node:readline';
import { fileURLToPath } from 'node:url';

export const SERVERS = {
  'ats-career-jobs-mcp': {
    title: 'Multi-ATS Career Jobs MCP',
    description: 'Auto-detect ATS platforms and extract live open jobs across Greenhouse, Lever, Ashby, Workable, SmartRecruiters, Recruitee, and Teamtailor.',
    oauthUrl: 'https://mcp.apify.com/?tools=salmon_chaparral/ats-career-jobs-mcp',
    standbyUrl: 'https://salmon-chaparral--ats-career-jobs-mcp.apify.actor/mcp',
    storeUrl: 'https://apify.com/salmon_chaparral/ats-career-jobs-mcp',
    glamaUrl: 'https://glama.ai/mcp/connectors/io.github.CraftCamp1/ats-career-jobs-mcp',
    tools: ['extract_company_jobs', 'detect_company_ats', 'search_jobs_across_companies'],
  },
  'domain-contact-tech-enricher': {
    title: 'Domain Contact & Tech Stack Enricher',
    description: 'Extract emails, phones, social links, DNS/MX/SPF/DMARC email hygiene, and 70+ website tech-stack signatures.',
    oauthUrl: 'https://mcp.apify.com/?tools=salmon_chaparral/domain-contact-tech-enricher',
    standbyUrl: 'https://salmon-chaparral--domain-contact-tech-enricher.apify.actor/mcp',
    storeUrl: 'https://apify.com/salmon_chaparral/domain-contact-tech-enricher',
    glamaUrl: 'https://glama.ai/mcp/connectors/io.github.CraftCamp1/domain-contact-tech-enricher',
    tools: ['enrich_domain', 'verify_email_hygiene', 'detect_tech_stack'],
  },
  'shopify-store-intel': {
    title: 'Shopify Store Intel',
    description: 'Verify Shopify storefronts, detect 120+ installed apps & pixels, analyze catalog pricing/inventory, and export products.',
    oauthUrl: 'https://mcp.apify.com/?tools=salmon_chaparral/shopify-store-intel',
    standbyUrl: 'https://salmon-chaparral--shopify-store-intel.apify.actor/mcp',
    storeUrl: 'https://apify.com/salmon_chaparral/shopify-store-intel',
    glamaUrl: 'https://glama.ai/mcp/connectors/io.github.CraftCamp1/shopify-store-intel',
    tools: ['profile_shopify_store', 'detect_shopify_apps', 'extract_shopify_products'],
  },
  'seo-llms-auditor': {
    title: 'Technical SEO & llms.txt AI Auditor',
    description: 'Audit page technical SEO, XML/gzip sitemaps, robots.txt AI crawler rules, and llms.txt / llms-full.txt readiness.',
    oauthUrl: 'https://mcp.apify.com/?tools=salmon_chaparral/seo-llms-auditor',
    standbyUrl: 'https://salmon-chaparral--seo-llms-auditor.apify.actor/mcp',
    storeUrl: 'https://apify.com/salmon_chaparral/seo-llms-auditor',
    glamaUrl: 'https://glama.ai/mcp/connectors/io.github.CraftCamp1/seo-llms-auditor',
    tools: ['audit_page_seo', 'audit_ai_readiness', 'extract_sitemap_urls'],
  },
  'mobile-app-store-intel': {
    title: 'Mobile App Store Intel (iOS & Google Play)',
    description: 'Search Apple App Store and Google Play, fetch app profiles, extract filtered reviews, and pull top country charts.',
    oauthUrl: 'https://mcp.apify.com/?tools=salmon_chaparral/mobile-app-store-intel',
    standbyUrl: 'https://salmon-chaparral--mobile-app-store-intel.apify.actor/mcp',
    storeUrl: 'https://apify.com/salmon_chaparral/mobile-app-store-intel',
    glamaUrl: 'https://glama.ai/mcp/connectors/io.github.CraftCamp1/mobile-app-store-intel',
    tools: ['search_mobile_apps', 'get_app_profile', 'get_app_reviews', 'get_app_store_charts'],
  },
  'news-rss-article-mcp': {
    title: 'Google News, RSS/Atom Feeds & Article Extractor (MCP)',
    description: 'Search Google News RSS and Hacker News, aggregate RSS/Atom/JSON feeds, and extract clean Markdown articles.',
    oauthUrl: 'https://mcp.apify.com/?tools=salmon_chaparral/news-rss-article-mcp',
    standbyUrl: 'https://salmon-chaparral--news-rss-article-mcp.apify.actor/mcp',
    storeUrl: 'https://apify.com/salmon_chaparral/news-rss-article-mcp',
    glamaUrl: 'https://glama.ai/mcp/connectors/io.github.CraftCamp1/news-rss-article-mcp',
    tools: ['search_google_news', 'read_rss_feeds', 'search_hacker_news', 'extract_article_markdown'],
  },
  'prediction-markets-mcp': {
    title: 'Polymarket, Kalshi & Prediction Markets Odds MCP',
    description: 'Fetch live prediction market odds, L2 orderbooks, volume leaders, and cross-venue spreads across Polymarket, Kalshi, Manifold, and Metaculus.',
    oauthUrl: 'https://mcp.apify.com/?tools=salmon_chaparral/prediction-markets-mcp',
    standbyUrl: 'https://salmon-chaparral--prediction-markets-mcp.apify.actor/mcp',
    storeUrl: 'https://apify.com/salmon_chaparral/prediction-markets-mcp',
    glamaUrl: 'https://glama.ai/mcp/connectors/io.github.CraftCamp1/prediction-markets-mcp',
    tools: ['search_prediction_markets', 'get_market_orderbook', 'compare_cross_venue_odds', 'get_top_movers_and_volume'],
  },
  'sec-edgar-filings-mcp': {
    title: 'SEC EDGAR Filings, XBRL, Form 4 & Form D Intel (MCP)',
    description: 'Query SEC 10-K/10-Q/8-K filings, normalized XBRL financial statements, Form 4 insider trades, Form D startup raises, and EFTS full-text search.',
    oauthUrl: 'https://mcp.apify.com/?tools=salmon_chaparral/sec-edgar-filings-mcp',
    standbyUrl: 'https://salmon-chaparral--sec-edgar-filings-mcp.apify.actor/mcp',
    storeUrl: 'https://apify.com/salmon_chaparral/sec-edgar-filings-mcp',
    glamaUrl: 'https://glama.ai/mcp/connectors/io.github.CraftCamp1/sec-edgar-filings-mcp',
    tools: ['get_company_filings', 'get_xbrl_financials', 'get_insider_form4_trades', 'search_formd_funding', 'search_sec_filings_fulltext'],
  },
  'substack-podcast-intel': {
    title: 'Substack Newsletters & Podcast Creator Intel (MCP)',
    description: 'Search Substack publications and full Markdown posts, plus Apple Podcasts charts, reviews, RSS episodes, and host contact emails.',
    oauthUrl: 'https://mcp.apify.com/?tools=salmon_chaparral/substack-podcast-intel',
    standbyUrl: 'https://salmon-chaparral--substack-podcast-intel.apify.actor/mcp',
    storeUrl: 'https://apify.com/salmon_chaparral/substack-podcast-intel',
    glamaUrl: 'https://glama.ai/mcp/connectors/io.github.CraftCamp1/substack-podcast-intel',
    tools: ['search_substack_publications', 'get_substack_posts', 'search_podcasts_with_contacts', 'get_podcast_reviews_and_charts'],
  },
  'extension-plugin-intel': {
    title: 'Chrome, Firefox, VS Code & WordPress Plugin Intel (MCP)',
    description: 'Search and profile extensions/plugins across Chrome Web Store, Firefox AMO, VS Code Marketplace, and WordPress.org with reviews and niche scores.',
    oauthUrl: 'https://mcp.apify.com/?tools=salmon_chaparral/extension-plugin-intel',
    standbyUrl: 'https://salmon-chaparral--extension-plugin-intel.apify.actor/mcp',
    storeUrl: 'https://apify.com/salmon_chaparral/extension-plugin-intel',
    glamaUrl: 'https://glama.ai/mcp/connectors/io.github.CraftCamp1/extension-plugin-intel',
    tools: ['search_extensions_plugins', 'get_extension_details', 'get_extension_reviews', 'compare_niche_opportunities'],
  },
  'events-discovery-mcp': {
    title: 'Luma, Eventbrite & Meetup Events + Organizer Intel (MCP)',
    description: 'Discover upcoming events across Luma, Eventbrite, and Meetup by keyword and city, pull Luma city hubs, enrich ticket tiers and hosts, and rank active organizers over pure HTTP.',
    oauthUrl: 'https://mcp.apify.com/?tools=salmon_chaparral/events-discovery-mcp',
    standbyUrl: 'https://salmon-chaparral--events-discovery-mcp.apify.actor/mcp',
    storeUrl: 'https://apify.com/salmon_chaparral/events-discovery-mcp',
    glamaUrl: 'https://glama.ai/mcp/connectors/io.github.CraftCamp1/events-discovery-mcp',
    tools: ['search_events', 'get_luma_city_events', 'get_event_details', 'find_event_organizers'],
  },
  'startup-company-registry-mcp': {
    title: 'YC Startups, UK Companies House, SIRENE & GLEIF MCP',
    description: 'Query the Y Combinator startup directory, UK Companies House legal profiles and officers, GLEIF Global LEI records, French SIRENE registries, and Wikidata company domains over pure HTTP.',
    oauthUrl: 'https://mcp.apify.com/?tools=salmon_chaparral/startup-company-registry-mcp',
    standbyUrl: 'https://salmon-chaparral--startup-company-registry-mcp.apify.actor/mcp',
    storeUrl: 'https://apify.com/salmon_chaparral/startup-company-registry-mcp',
    glamaUrl: 'https://glama.ai/mcp/connectors/io.github.CraftCamp1/startup-company-registry-mcp',
    tools: ['search_yc_startups', 'search_global_registries', 'get_uk_company_profile', 'lookup_gleif_lei', 'resolve_company_domain'],
  },
  'pdf-document-markdown-mcp': {
    title: 'PDF, Office & Webpage-to-Markdown Extractor + RAG Chunker (MCP)',
    description: 'Auto-detect and convert public PDF, DOCX, HTML webpages, CSV/TSV, JSON, and XML URLs into clean Markdown plus overlapping token-estimated RAG chunks with page provenance.',
    oauthUrl: 'https://mcp.apify.com/?tools=salmon_chaparral/pdf-document-markdown-mcp',
    standbyUrl: 'https://salmon-chaparral--pdf-document-markdown-mcp.apify.actor/mcp',
    storeUrl: 'https://apify.com/salmon_chaparral/pdf-document-markdown-mcp',
    glamaUrl: 'https://glama.ai/mcp/connectors/io.github.CraftCamp1/pdf-document-markdown-mcp',
    tools: ['extract_document_markdown', 'extract_pdf_pages', 'convert_webpage_to_markdown', 'chunk_document_for_rag'],
  },
  'crypto-defi-markets-mcp': {
    title: 'Crypto, DeFi & Perps Intel: DexScreener, DefiLlama & Perps MCP',
    description: 'Query live DexScreener DEX liquidity pairs, DefiLlama protocol TVLs and stablecoin yield pools, Hyperliquid perpetual funding rates and open interest, and geo-unrestricted Binance Vision spot prices.',
    oauthUrl: 'https://mcp.apify.com/?tools=salmon_chaparral/crypto-defi-markets-mcp',
    standbyUrl: 'https://salmon-chaparral--crypto-defi-markets-mcp.apify.actor/mcp',
    storeUrl: 'https://apify.com/salmon_chaparral/crypto-defi-markets-mcp',
    glamaUrl: 'https://glama.ai/mcp/connectors/io.github.CraftCamp1/crypto-defi-markets-mcp',
    tools: ['search_dex_pairs', 'get_defi_tvl_and_yields', 'get_perp_funding_rates', 'get_spot_tickers', 'get_crypto_market_snapshot'],
  },
  'github-repo-health-mcp': {
    title: 'GitHub Repo Health, Bus-Factor & Dependency Intel MCP',
    description: 'Score any public GitHub repository 0-100 for maintenance freshness, release cadence, 50%/80% contributor bus-factor concentration, and dependency manifests without cloning.',
    oauthUrl: 'https://mcp.apify.com/?tools=salmon_chaparral/github-repo-health-mcp',
    standbyUrl: 'https://salmon-chaparral--github-repo-health-mcp.apify.actor/mcp',
    storeUrl: 'https://apify.com/salmon_chaparral/github-repo-health-mcp',
    glamaUrl: 'https://glama.ai/mcp/connectors/io.github.CraftCamp1/github-repo-health-mcp',
    tools: ['analyze_repo_health', 'analyze_bus_factor', 'extract_repo_dependencies', 'search_github_repos'],
  },
  'npm-pypi-package-intel-mcp': {
    title: 'npm & PyPI Package Health, Downloads & OSV Vulnerability MCP',
    description: 'Inspect npm and PyPI packages for 30-day download velocity, maintainer counts, release freshness, 0-100 health scores, and live OSV.dev CVE/GHSA vulnerabilities over pure HTTP.',
    oauthUrl: 'https://mcp.apify.com/?tools=salmon_chaparral/npm-pypi-package-intel-mcp',
    standbyUrl: 'https://salmon-chaparral--npm-pypi-package-intel-mcp.apify.actor/mcp',
    storeUrl: 'https://apify.com/salmon_chaparral/npm-pypi-package-intel-mcp',
    glamaUrl: 'https://glama.ai/mcp/connectors/io.github.CraftCamp1/npm-pypi-package-intel-mcp',
    tools: ['inspect_package', 'check_package_vulnerabilities', 'compare_packages', 'search_npm_packages'],
  },
  'saas-pricing-changelog-mcp': {
    title: 'SaaS Pricing, Changelog, RSS & Status Page Intel MCP',
    description: 'Auto-discover SaaS /pricing tiers and monthly/annual amounts, parse changelogs and RSS/Atom release notes, and check live Statuspage.io uptime and incidents from any public domain.',
    oauthUrl: 'https://mcp.apify.com/?tools=salmon_chaparral/saas-pricing-changelog-mcp',
    standbyUrl: 'https://salmon-chaparral--saas-pricing-changelog-mcp.apify.actor/mcp',
    storeUrl: 'https://apify.com/salmon_chaparral/saas-pricing-changelog-mcp',
    glamaUrl: 'https://glama.ai/mcp/connectors/io.github.CraftCamp1/saas-pricing-changelog-mcp',
    tools: ['extract_saas_pricing', 'extract_saas_changelog', 'check_saas_status', 'analyze_saas_profile'],
  },
  'academic-papers-patents-mcp': {
    title: 'arXiv, OpenAlex, Crossref, PubMed & Patents Intel MCP',
    description: 'Search and deduplicate academic papers across OpenAlex, arXiv, Crossref, PubMed, and Semantic Scholar, enrich DOI/arXiv citations, analyze researcher h-index profiles, and extract US/EP/WO patents with BibTeX.',
    oauthUrl: 'https://mcp.apify.com/?tools=salmon_chaparral/academic-papers-patents-mcp',
    standbyUrl: 'https://salmon-chaparral--academic-papers-patents-mcp.apify.actor/mcp',
    storeUrl: 'https://apify.com/salmon_chaparral/academic-papers-patents-mcp',
    glamaUrl: 'https://glama.ai/mcp/connectors/io.github.CraftCamp1/academic-papers-patents-mcp',
    tools: ['search_academic_papers', 'inspect_paper_citations', 'analyze_author_profile', 'lookup_patent'],
  },
  'government-grants-tenders-mcp': {
    title: 'US Grants.gov, USAspending, TED EU & UK Tenders MCP',
    description: 'Discover active US federal grants and SBIR/STTR solicitations on Grants.gov, query USAspending.gov federal contract and grant awards, and search TED EU v3 and UK Contracts Finder OCDS procurement tenders over pure HTTP.',
    oauthUrl: 'https://mcp.apify.com/?tools=salmon_chaparral/government-grants-tenders-mcp',
    standbyUrl: 'https://salmon-chaparral--government-grants-tenders-mcp.apify.actor/mcp',
    storeUrl: 'https://apify.com/salmon_chaparral/government-grants-tenders-mcp',
    glamaUrl: 'https://glama.ai/mcp/connectors/io.github.CraftCamp1/government-grants-tenders-mcp',
    tools: ['search_us_grants', 'get_grant_details', 'search_us_awards', 'search_eu_uk_tenders'],
  },
  'api-status-changelog-mcp': {
    title: 'API Statuspage, Incidents & Developer Changelog MCP',
    description: 'Monitor live Atlassian Statuspage v2 operational status, active incident timelines, and categorized RSS/Atom developer changelogs across 9 major API platforms plus any custom public status or changelog URL.',
    oauthUrl: 'https://mcp.apify.com/?tools=salmon_chaparral/api-status-changelog-mcp',
    standbyUrl: 'https://salmon-chaparral--api-status-changelog-mcp.apify.actor/mcp',
    storeUrl: 'https://apify.com/salmon_chaparral/api-status-changelog-mcp',
    glamaUrl: 'https://glama.ai/mcp/connectors/io.github.CraftCamp1/api-status-changelog-mcp',
    tools: ['check_provider_status', 'get_provider_incidents', 'get_api_changelog', 'get_multi_provider_health_board'],
  },
  'ecommerce-price-stock-watch-mcp': {
    title: 'E-Commerce Price, Discount & Stock Watcher MCP',
    description: 'Track live product prices, compare-at discount percentages, variant SKUs, and in-stock availability across Shopify JSON APIs, WooCommerce Store APIs, Schema.org JSON-LD, and OpenGraph at 256MB RAM.',
    oauthUrl: 'https://mcp.apify.com/?tools=salmon_chaparral/ecommerce-price-stock-watch-mcp',
    standbyUrl: 'https://salmon-chaparral--ecommerce-price-stock-watch-mcp.apify.actor/mcp',
    storeUrl: 'https://apify.com/salmon_chaparral/ecommerce-price-stock-watch-mcp',
    glamaUrl: 'https://glama.ai/mcp/connectors/io.github.CraftCamp1/ecommerce-price-stock-watch-mcp',
    tools: ['watch_product_price_stock', 'watch_store_catalog', 'compare_product_prices', 'detect_store_platform'],
  },
  'domain-whois-ssl-security-mcp': {
    title: 'Domain WHOIS, SSL, DNS & Security Headers MCP',
    description: 'Run four-pillar pure-HTTP domain security audits combining RDAP WHOIS registration/expiry, live TLS + crt.sh Certificate Transparency logs, Cloudflare/Google DoH (MX/SPF/DMARC/CAA/DNSSEC), and HTTP security headers with a 0-100 grade.',
    oauthUrl: 'https://mcp.apify.com/?tools=salmon_chaparral/domain-whois-ssl-security-mcp',
    standbyUrl: 'https://salmon-chaparral--domain-whois-ssl-security-mcp.apify.actor/mcp',
    storeUrl: 'https://apify.com/salmon_chaparral/domain-whois-ssl-security-mcp',
    glamaUrl: 'https://glama.ai/mcp/connectors/io.github.CraftCamp1/domain-whois-ssl-security-mcp',
    tools: ['audit_domain_security', 'lookup_domain_rdap', 'audit_dns_email_security', 'audit_ssl_http_headers'],
  },
  'cloud-pricing-gpu-rates-mcp': {
    title: 'Cloud Pricing, GPU Rates & LLM API Cost MCP',
    description: 'Compare live hourly GPU rental rates across Vast.ai and Microsoft Azure Retail Prices API, benchmark 7,000+ LLM API token prices on OpenRouter and LiteLLM, and estimate monthly/annual FinOps workload costs over pure HTTP.',
    oauthUrl: 'https://mcp.apify.com/?tools=salmon_chaparral/cloud-pricing-gpu-rates-mcp',
    standbyUrl: 'https://salmon-chaparral--cloud-pricing-gpu-rates-mcp.apify.actor/mcp',
    storeUrl: 'https://apify.com/salmon_chaparral/cloud-pricing-gpu-rates-mcp',
    glamaUrl: 'https://glama.ai/mcp/connectors/io.github.CraftCamp1/cloud-pricing-gpu-rates-mcp',
    tools: ['compare_gpu_rates', 'query_azure_compute_prices', 'compare_llm_api_prices', 'estimate_workload_cost'],
  },
  'cve-exploit-advisory-mcp': {
    title: 'CVE, CISA KEV, EPSS & Security Advisory MCP',
    description: 'Enrich CVEs across NVD API v2, CISA KEV active exploitation status, FIRST EPSS probabilities, OSV.dev package audits, and GitHub Security Advisories with 0-100 risk-ranked batch triage over pure HTTP.',
    oauthUrl: 'https://mcp.apify.com/?tools=salmon_chaparral/cve-exploit-advisory-mcp',
    standbyUrl: 'https://salmon-chaparral--cve-exploit-advisory-mcp.apify.actor/mcp',
    storeUrl: 'https://apify.com/salmon_chaparral/cve-exploit-advisory-mcp',
    glamaUrl: 'https://glama.ai/mcp/connectors/io.github.CraftCamp1/cve-exploit-advisory-mcp',
    tools: ['lookup_cve_intelligence', 'search_cisa_kev', 'check_package_vulnerabilities', 'triage_cve_batch'],
  },
  'sanctions-pep-compliance-mcp': {
    title: 'Sanctions, PEP, OFAC, UN, UK, EU & GLEIF LEI Compliance MCP',
    description: 'Screen entities and individuals against live US OFAC SDN/Consolidated, UN Security Council, UK FCDO, and EU FSF sanctions feeds with fuzzy alias matching, GLEIF LEI parent ownership, and SEC EDGAR KYC/KYB dossiers over pure HTTP.',
    oauthUrl: 'https://mcp.apify.com/?tools=salmon_chaparral/sanctions-pep-compliance-mcp',
    standbyUrl: 'https://salmon-chaparral--sanctions-pep-compliance-mcp.apify.actor/mcp',
    storeUrl: 'https://apify.com/salmon_chaparral/sanctions-pep-compliance-mcp',
    glamaUrl: 'https://glama.ai/mcp/connectors/io.github.CraftCamp1/sanctions-pep-compliance-mcp',
    tools: ['screen_sanctions_entity', 'lookup_gleif_lei', 'check_sec_edgar_entity', 'run_entity_compliance_dossier'],
  },
  'company-tech-hiring-signals-mcp': {
    title: 'Company Tech Stack, Hiring Velocity & GTM Signals MCP',
    description: 'Analyze public Greenhouse, Ashby, and Lever hiring velocity, fingerprint 60+ B2B SaaS vendors from Cloudflare DoH DNS records, measure GitHub org engineering cadence, and score 0-100 B2B GTM buying intent over pure HTTP.',
    oauthUrl: 'https://mcp.apify.com/?tools=salmon_chaparral/company-tech-hiring-signals-mcp',
    standbyUrl: 'https://salmon-chaparral--company-tech-hiring-signals-mcp.apify.actor/mcp',
    storeUrl: 'https://apify.com/salmon_chaparral/company-tech-hiring-signals-mcp',
    glamaUrl: 'https://glama.ai/mcp/connectors/io.github.CraftCamp1/company-tech-hiring-signals-mcp',
    tools: ['analyze_hiring_signals', 'fingerprint_dns_saas_stack', 'analyze_github_org_activity', 'build_company_gtm_profile'],
  },
  'hn-reddit-producthunt-pulse-mcp': {
    title: 'Hacker News, Product Hunt, Lobste.rs & Dev.to Pulse MCP',
    description: 'Score developer and startup topic momentum 0-100 across Hacker News Algolia, Product Hunt Atom launches, Lobste.rs, Dev.to, and GitHub trending repositories with velocity metrics over pure HTTP.',
    oauthUrl: 'https://mcp.apify.com/?tools=salmon_chaparral/hn-reddit-producthunt-pulse-mcp',
    standbyUrl: 'https://salmon-chaparral--hn-reddit-producthunt-pulse-mcp.apify.actor/mcp',
    storeUrl: 'https://apify.com/salmon_chaparral/hn-reddit-producthunt-pulse-mcp',
    glamaUrl: 'https://glama.ai/mcp/connectors/io.github.CraftCamp1/hn-reddit-producthunt-pulse-mcp',
    tools: ['get_tech_trend_pulse', 'search_hn_discussions', 'get_producthunt_launches', 'get_dev_community_feed'],
  },
  'real-estate-macro-rates-mcp': {
    title: 'Real Estate, Mortgage, Treasury & Macro Rates MCP',
    description: 'Fetch composite US 30Y/15Y mortgage rates, Treasury yields, Case-Shiller HPI, monthly P&I affordability math, any public FRED CSV series, Frankfurter ECB FX rates, and World Bank country macro indicators over pure HTTP.',
    oauthUrl: 'https://mcp.apify.com/?tools=salmon_chaparral/real-estate-macro-rates-mcp',
    standbyUrl: 'https://salmon-chaparral--real-estate-macro-rates-mcp.apify.actor/mcp',
    storeUrl: 'https://apify.com/salmon_chaparral/real-estate-macro-rates-mcp',
    glamaUrl: 'https://glama.ai/mcp/connectors/io.github.CraftCamp1/real-estate-macro-rates-mcp',
    tools: ['get_housing_rates_snapshot', 'get_fred_series', 'get_fx_rates', 'get_country_macro_indicators'],
  },
  'docker-helm-k8s-registry-mcp': {
    title: 'Docker Hub, OCI, Helm & Runtime EOL Registry Intel MCP',
    description: 'Inspect Docker Hub, GHCR, Quay, registry.k8s.io, GCR, MCR, and ECR Public container images for live OCI multi-arch manifests, audit Artifact Hub Helm charts for Trivy CVEs, and check 350+ runtime EOL dates on endoflife.date over pure HTTP.',
    oauthUrl: 'https://mcp.apify.com/?tools=salmon_chaparral/docker-helm-k8s-registry-mcp',
    standbyUrl: 'https://salmon-chaparral--docker-helm-k8s-registry-mcp.apify.actor/mcp',
    storeUrl: 'https://apify.com/salmon_chaparral/docker-helm-k8s-registry-mcp',
    glamaUrl: 'https://glama.ai/mcp/connectors/io.github.CraftCamp1/docker-helm-k8s-registry-mcp',
    tools: ['inspect_container_image', 'search_helm_charts', 'inspect_helm_chart', 'check_runtime_eol'],
  },
  'flights-weather-geodata-mcp': {
    title: 'Flights METAR/TAF, Weather, Air Quality & Geodata Intel MCP',
    description: 'Query live Open-Meteo weather forecasts and US/EU Air Quality Index, NOAA AviationWeather.gov METAR/TAF airport flight categories, global geocoding with elevation, and structured country/timezone geodata over pure HTTP.',
    oauthUrl: 'https://mcp.apify.com/?tools=salmon_chaparral/flights-weather-geodata-mcp',
    standbyUrl: 'https://salmon-chaparral--flights-weather-geodata-mcp.apify.actor/mcp',
    storeUrl: 'https://apify.com/salmon_chaparral/flights-weather-geodata-mcp',
    glamaUrl: 'https://glama.ai/mcp/connectors/io.github.CraftCamp1/flights-weather-geodata-mcp',
    tools: ['get_weather_and_air_quality', 'get_aviation_weather', 'geocode_and_elevation', 'get_country_geodata'],
  },
  'fda-clinical-trials-drugs-mcp': {
    title: 'FDA Drug Labels, Recalls, FAERS & Clinical Trials MCP',
    description: 'Query live ClinicalTrials.gov v2 studies, build unified OpenFDA drug safety dossiers (prescribing labels, FAERS adverse reactions, FDA recalls), and resolve NIH NLM RxNav RxCUI drug codes over pure HTTP.',
    oauthUrl: 'https://mcp.apify.com/?tools=salmon_chaparral/fda-clinical-trials-drugs-mcp',
    standbyUrl: 'https://salmon-chaparral--fda-clinical-trials-drugs-mcp.apify.actor/mcp',
    storeUrl: 'https://apify.com/salmon_chaparral/fda-clinical-trials-drugs-mcp',
    glamaUrl: 'https://glama.ai/mcp/connectors/io.github.CraftCamp1/fda-clinical-trials-drugs-mcp',
    tools: ['get_drug_safety_profile', 'search_clinical_trials', 'search_fda_recalls', 'resolve_rxnorm_drug'],
  },
  'sports-scores-schedules-stats-mcp': {
    title: 'Sports Scores, Schedules, Standings & F1/NHL/MLB MCP',
    description: 'Fetch live, completed, and scheduled scores, official league standings tables, Formula 1 driver/constructor championships, and ESPN news across NBA, NFL, NHL, MLB, EPL, La Liga, UCL, and F1 over pure HTTP.',
    oauthUrl: 'https://mcp.apify.com/?tools=salmon_chaparral/sports-scores-schedules-stats-mcp',
    standbyUrl: 'https://salmon-chaparral--sports-scores-schedules-stats-mcp.apify.actor/mcp',
    storeUrl: 'https://apify.com/salmon_chaparral/sports-scores-schedules-stats-mcp',
    glamaUrl: 'https://glama.ai/mcp/connectors/io.github.CraftCamp1/sports-scores-schedules-stats-mcp',
    tools: ['get_live_scoreboard', 'get_league_standings', 'get_f1_championship', 'get_sports_news'],
  },
  'open-data-census-demographics-mcp': {
    title: 'Open Data Census, World Bank & Eurostat Demographics MCP',
    description: 'Query US Census Bureau ACS 5-Year state demographics, geocode US addresses to Census Tracts and FIPS codes, pull World Bank v2 + WHO life expectancy profiles, and decode Eurostat JSON-stat 2.0 cubes over pure HTTP.',
    oauthUrl: 'https://mcp.apify.com/?tools=salmon_chaparral/open-data-census-demographics-mcp',
    standbyUrl: 'https://salmon-chaparral--open-data-census-demographics-mcp.apify.actor/mcp',
    storeUrl: 'https://apify.com/salmon_chaparral/open-data-census-demographics-mcp',
    glamaUrl: 'https://glama.ai/mcp/connectors/io.github.CraftCamp1/open-data-census-demographics-mcp',
    tools: ['get_us_census_demographics', 'get_worldbank_demographics', 'get_eurostat_statistics', 'geocode_us_census_fips'],
  },
  'legal-court-dockets-legislation-mcp': {
    title: 'Legal Federal Register, eCFR, Court Dockets & Bills MCP',
    description: 'Search US Federal Register rules and Public Inspection filings, full-text query all 50 Titles of the eCFR, pull US Supreme Court Oyez dockets and GovInfo federal court opinions, and track UK/Canada parliamentary bills over pure HTTP.',
    oauthUrl: 'https://mcp.apify.com/?tools=salmon_chaparral/legal-court-dockets-legislation-mcp',
    standbyUrl: 'https://salmon-chaparral--legal-court-dockets-legislation-mcp.apify.actor/mcp',
    storeUrl: 'https://apify.com/salmon_chaparral/legal-court-dockets-legislation-mcp',
    glamaUrl: 'https://glama.ai/mcp/connectors/io.github.CraftCamp1/legal-court-dockets-legislation-mcp',
    tools: ['search_federal_register', 'search_ecfr_regulations', 'search_court_dockets', 'search_legislation_bills'],
  },
  'email-dns-deliverability-mcp': {
    title: 'Email Deliverability, DNS Auth & Domain Reputation MCP',
    description: 'Audit domain email deliverability and DNS security across MX, SPF (RFC 7208 10-lookup limit), DKIM, DMARC, BIMI, MTA-STS, TLS-RPT, CAA, DNSSEC, RDAP registration age, and disposable blocklists over pure HTTP.',
    oauthUrl: 'https://mcp.apify.com/?tools=salmon_chaparral/email-dns-deliverability-mcp',
    standbyUrl: 'https://salmon-chaparral--email-dns-deliverability-mcp.apify.actor/mcp',
    storeUrl: 'https://apify.com/salmon_chaparral/email-dns-deliverability-mcp',
    glamaUrl: 'https://glama.ai/mcp/connectors/io.github.CraftCamp1/email-dns-deliverability-mcp',
    tools: ['audit_email_deliverability', 'inspect_dns_auth_records', 'check_domain_reputation_rdap', 'batch_audit_domains'],
  },
  'fx-commodities-central-banks-mcp': {
    title: 'FX Rates, Commodities, Yields & Central Banks MCP',
    description: 'Query live spot and historical ECB FX rates across 160+ currencies, official US Treasury Fiscal Data debt and interest rates, ECB & Bank of Canada policy rates/yield curves, BCPI commodity indexes, and World Bank CPI/GDP over pure HTTP.',
    oauthUrl: 'https://mcp.apify.com/?tools=salmon_chaparral/fx-commodities-central-banks-mcp',
    standbyUrl: 'https://salmon-chaparral--fx-commodities-central-banks-mcp.apify.actor/mcp',
    storeUrl: 'https://apify.com/salmon_chaparral/fx-commodities-central-banks-mcp',
    glamaUrl: 'https://glama.ai/mcp/connectors/io.github.CraftCamp1/fx-commodities-central-banks-mcp',
    tools: ['get_fx_rates', 'get_us_treasury_fiscal_data', 'get_central_bank_series', 'build_macro_fx_brief'],
  },
  'open-science-arxiv-pubmed-mcp': {
    title: 'Open Science PubMed, arXiv, bioRxiv & DOI Citations MCP',
    description: 'Search live NCBI PubMed, Europe PMC, arXiv, bioRxiv, and medRxiv preprints, resolve Crossref DOI citation metrics and ORCID researcher profiles, and build deduplicated multi-source scientific evidence briefs over pure HTTP.',
    oauthUrl: 'https://mcp.apify.com/?tools=salmon_chaparral/open-science-arxiv-pubmed-mcp',
    standbyUrl: 'https://salmon-chaparral--open-science-arxiv-pubmed-mcp.apify.actor/mcp',
    storeUrl: 'https://apify.com/salmon_chaparral/open-science-arxiv-pubmed-mcp',
    glamaUrl: 'https://glama.ai/mcp/connectors/io.github.CraftCamp1/open-science-arxiv-pubmed-mcp',
    tools: ['search_pubmed_literature', 'search_europepmc_preprints', 'lookup_doi_citations', 'build_research_evidence_brief'],
  },
  'carbon-esg-energy-grid-mcp': {
    title: 'Carbon Intensity, ESG Energy Grid, Air Quality & Solar MCP',
    description: 'Query live UK National Grid ESO carbon intensity (gCO2/kWh) and 9-fuel mix, Fraunhofer ISE Energy-Charts European power mix, official Eurostat renewables and net GHG, Open-Meteo AQI/solar forecasts, and NASA POWER satellite irradiance over pure HTTP.',
    oauthUrl: 'https://mcp.apify.com/?tools=salmon_chaparral/carbon-esg-energy-grid-mcp',
    standbyUrl: 'https://salmon-chaparral--carbon-esg-energy-grid-mcp.apify.actor/mcp',
    storeUrl: 'https://apify.com/salmon_chaparral/carbon-esg-energy-grid-mcp',
    glamaUrl: 'https://glama.ai/mcp/connectors/io.github.CraftCamp1/carbon-esg-energy-grid-mcp',
    tools: ['get_uk_grid_carbon_intensity', 'get_solar_wind_air_quality', 'get_country_esg_energy_mix', 'build_esg_carbon_snapshot'],
  },
  'geospatial-osm-routing-mcp': {
    title: 'Geospatial OSM Routing, Geocoding, POI & Holidays MCP',
    description: 'Compute multi-stop OSRM driving routes and N x N travel matrices, geocode and reverse-geocode OpenStreetMap POIs via Photon/Nominatim, enrich Open-Meteo elevation and timezones, and query Nager.Date national holidays over pure HTTP.',
    oauthUrl: 'https://mcp.apify.com/?tools=salmon_chaparral/geospatial-osm-routing-mcp',
    standbyUrl: 'https://salmon-chaparral--geospatial-osm-routing-mcp.apify.actor/mcp',
    storeUrl: 'https://apify.com/salmon_chaparral/geospatial-osm-routing-mcp',
    glamaUrl: 'https://glama.ai/mcp/connectors/io.github.CraftCamp1/geospatial-osm-routing-mcp',
    tools: ['calculate_route_and_matrix', 'geocode_and_poi_lookup', 'get_public_holidays_timezone', 'build_location_ops_brief'],
  },
  'media-podcasts-books-movies-mcp': {
    title: 'Books, Podcasts, TV, Music & Wikipedia Knowledge MCP',
    description: 'Search Open Library books and ISBN editions, Apple Podcasts with RSS feed URLs and audiobooks, TVMaze TV shows and broadcast schedules, MusicBrainz artists/releases, and Wikipedia/Wikidata cultural dossiers over pure HTTP.',
    oauthUrl: 'https://mcp.apify.com/?tools=salmon_chaparral/media-podcasts-books-movies-mcp',
    standbyUrl: 'https://salmon-chaparral--media-podcasts-books-movies-mcp.apify.actor/mcp',
    storeUrl: 'https://apify.com/salmon_chaparral/media-podcasts-books-movies-mcp',
    glamaUrl: 'https://glama.ai/mcp/connectors/io.github.CraftCamp1/media-podcasts-books-movies-mcp',
    tools: ['search_books_isbn', 'search_podcasts_and_audio', 'search_tv_shows_schedule', 'lookup_music_and_wiki_entity'],
  },
  'supply-chain-maritime-trade-mcp': {
    title: 'Supply Chain, Tariffs, Maritime Ports & Trade MCP',
    description: 'Lookup USITC HTS and UK Trade Tariff v2 duty schedules, pull World Bank 7-dimension LPI, container TEU & UN Comtrade flows, analyze UN/LOCODE maritime corridors, and calculate landed-cost duties with live ECB FX over pure HTTP.',
    oauthUrl: 'https://mcp.apify.com/?tools=salmon_chaparral/supply-chain-maritime-trade-mcp',
    standbyUrl: 'https://salmon-chaparral--supply-chain-maritime-trade-mcp.apify.actor/mcp',
    storeUrl: 'https://apify.com/salmon_chaparral/supply-chain-maritime-trade-mcp',
    glamaUrl: 'https://glama.ai/mcp/connectors/io.github.CraftCamp1/supply-chain-maritime-trade-mcp',
    tools: ['lookup_tariff_hs_code', 'get_country_logistics_trade', 'search_ports_corridors', 'estimate_landed_cost'],
  },
  'ai-models-benchmarks-pricing-mcp': {
    title: 'AI Models, LLM Pricing, HuggingFace & Benchmarks MCP',
    description: 'Search live OpenRouter and LiteLLM LLM token pricing and context windows, calculate multi-model monthly TCO and prompt-cache savings, discover HuggingFace Hub trending open weights, and generate Ollama-backed AI stack recommendations over pure HTTP.',
    oauthUrl: 'https://mcp.apify.com/?tools=salmon_chaparral/ai-models-benchmarks-pricing-mcp',
    standbyUrl: 'https://salmon-chaparral--ai-models-benchmarks-pricing-mcp.apify.actor/mcp',
    storeUrl: 'https://apify.com/salmon_chaparral/ai-models-benchmarks-pricing-mcp',
    glamaUrl: 'https://glama.ai/mcp/connectors/io.github.CraftCamp1/ai-models-benchmarks-pricing-mcp',
    tools: ['search_llm_models_pricing', 'compare_model_costs', 'search_huggingface_models', 'build_ai_stack_recommendation'],
  },
  'cybersecurity-threat-ioc-mcp': {
    title: 'Cybersecurity Threat Intel & SOC IOC Triage MCP',
    description: 'Triage public IPs, ASNs, domains, URLs, and CVEs across Shodan InternetDB, RIPEstat BGP/RPKI, 5-RIR RDAP, Feodo C2, Spamhaus DROP/ASN-DROP, OpenPhish, CINSscore, Tor Exits, CISA KEV, and FIRST EPSS over pure HTTP.',
    oauthUrl: 'https://mcp.apify.com/?tools=salmon_chaparral/cybersecurity-threat-ioc-mcp',
    standbyUrl: 'https://salmon-chaparral--cybersecurity-threat-ioc-mcp.apify.actor/mcp',
    storeUrl: 'https://apify.com/salmon_chaparral/cybersecurity-threat-ioc-mcp',
    glamaUrl: 'https://glama.ai/mcp/connectors/io.github.CraftCamp1/cybersecurity-threat-ioc-mcp',
    tools: ['triage_ip_ioc', 'inspect_asn_network', 'check_threat_feeds_ioc', 'generate_soc_triage_brief'],
  },
  'b2b-entity-lei-registry-mcp': {
    title: 'B2B Entity Resolution, GLEIF LEI, SEC & KYB MCP',
    description: 'Resolve global corporate entities via GLEIF LEI Level 2 parent/subsidiary ownership trees, SEC EDGAR filings, OpenFIGI securities mapping, Wikidata profiles, and live EU VIES VAT validation over pure HTTP.',
    oauthUrl: 'https://mcp.apify.com/?tools=salmon_chaparral/b2b-entity-lei-registry-mcp',
    standbyUrl: 'https://salmon-chaparral--b2b-entity-lei-registry-mcp.apify.actor/mcp',
    storeUrl: 'https://apify.com/salmon_chaparral/b2b-entity-lei-registry-mcp',
    glamaUrl: 'https://glama.ai/mcp/connectors/io.github.CraftCamp1/b2b-entity-lei-registry-mcp',
    tools: ['search_corporate_entities', 'get_lei_ownership_tree', 'lookup_entity_filings_profile', 'build_kyb_entity_dossier'],
  },
  'patent-trademark-ip-intel-mcp': {
    title: 'Patent, Trademark & IP Intelligence MCP',
    description: 'Search 40M+ global patents across US, EP, WO, CN, JP, and KR offices, extract prior-art citation graphs and Crossref/OpenAlex paper links, and audit US Copyright, SEC EDGAR IP filings, and USPTO notices over pure HTTP.',
    oauthUrl: 'https://mcp.apify.com/?tools=salmon_chaparral/patent-trademark-ip-intel-mcp',
    standbyUrl: 'https://salmon-chaparral--patent-trademark-ip-intel-mcp.apify.actor/mcp',
    storeUrl: 'https://apify.com/salmon_chaparral/patent-trademark-ip-intel-mcp',
    glamaUrl: 'https://glama.ai/mcp/connectors/io.github.CraftCamp1/patent-trademark-ip-intel-mcp',
    tools: ['search_patents', 'inspect_patent_citations', 'search_ip_disclosures', 'build_assignee_ip_dossier'],
  },
  'nonprofit-charity-990-intel-mcp': {
    title: 'Nonprofit, Charity & IRS Form 990 Intel MCP',
    description: 'Query US IRS 501(c) nonprofits via ProPublica v2, extract multi-year Form 990 financial statements and governance ratios, audit USAspending.gov grants and open Grants.gov RFPs, and check ACNC charities over pure HTTP.',
    oauthUrl: 'https://mcp.apify.com/?tools=salmon_chaparral/nonprofit-charity-990-intel-mcp',
    standbyUrl: 'https://salmon-chaparral--nonprofit-charity-990-intel-mcp.apify.actor/mcp',
    storeUrl: 'https://apify.com/salmon_chaparral/nonprofit-charity-990-intel-mcp',
    glamaUrl: 'https://glama.ai/mcp/connectors/io.github.CraftCamp1/nonprofit-charity-990-intel-mcp',
    tools: ['search_nonprofits_990', 'get_nonprofit_990_financials', 'search_federal_grants_awards', 'build_nonprofit_due_diligence_dossier'],
  },
  'consumer-product-recall-safety-mcp': {
    title: 'Consumer Product, Auto VIN & FDA Recall Safety MCP',
    description: 'Search US CPSC SaferProducts consumer recalls, decode 17-character VINs and check NHTSA vehicle safety recalls, ODI complaints & NCAP ratings, and audit openFDA food, device & drug enforcement reports over pure HTTP.',
    oauthUrl: 'https://mcp.apify.com/?tools=salmon_chaparral/consumer-product-recall-safety-mcp',
    standbyUrl: 'https://salmon-chaparral--consumer-product-recall-safety-mcp.apify.actor/mcp',
    storeUrl: 'https://apify.com/salmon_chaparral/consumer-product-recall-safety-mcp',
    glamaUrl: 'https://glama.ai/mcp/connectors/io.github.CraftCamp1/consumer-product-recall-safety-mcp',
    tools: ['search_cpsc_recalls', 'check_vehicle_safety', 'search_fda_enforcement', 'audit_product_safety_compliance'],
  },
  'web3-dao-treasury-contracts-mcp': {
    title: 'Web3 DAO Governance, Treasury & Smart Contract MCP',
    description: 'Inspect Snapshot DAO governance proposals and voting metrics, audit DeFiLlama protocol fees, revenue & security hacks, verify EVM smart-contract ABIs & treasuries via Sourcify v2/Blockscout, and analyze GeckoTerminal DEX pools over pure HTTP.',
    oauthUrl: 'https://mcp.apify.com/?tools=salmon_chaparral/web3-dao-treasury-contracts-mcp',
    standbyUrl: 'https://salmon-chaparral--web3-dao-treasury-contracts-mcp.apify.actor/mcp',
    storeUrl: 'https://apify.com/salmon_chaparral/web3-dao-treasury-contracts-mcp',
    glamaUrl: 'https://glama.ai/mcp/connectors/io.github.CraftCamp1/web3-dao-treasury-contracts-mcp',
    tools: ['inspect_dao_governance', 'analyze_protocol_economics_security', 'inspect_verified_contract', 'analyze_dex_pools_and_treasury'],
  },
  'us-uk-gov-lobbying-rules-mcp': {
    title: 'US & UK Gov Rules, Lobbying & Parliament Policy MCP',
    description: 'Search live US Federal Register rules and executive orders with eCFR citations, query US DOJ FARA foreign lobbying filings and UK MP financial interests, and track UK Parliament bills and Commons/Lords roll-call votes over pure HTTP.',
    oauthUrl: 'https://mcp.apify.com/?tools=salmon_chaparral/us-uk-gov-lobbying-rules-mcp',
    standbyUrl: 'https://salmon-chaparral--us-uk-gov-lobbying-rules-mcp.apify.actor/mcp',
    storeUrl: 'https://apify.com/salmon_chaparral/us-uk-gov-lobbying-rules-mcp',
    glamaUrl: 'https://glama.ai/mcp/connectors/io.github.CraftCamp1/us-uk-gov-lobbying-rules-mcp',
    tools: ['search_us_federal_rules', 'search_lobbying_interests', 'search_uk_parliament_bills_votes', 'build_policy_regulatory_brief'],
  },
  'food-nutrition-allergen-intel-mcp': {
    title: 'Food Nutrition, Barcode, Allergen & Additives Intel MCP',
    description: 'Lookup 8-to-14 digit retail barcodes across OpenFoodFacts and OpenBeautyFacts for Nutri-Score, NOVA & Eco-Score, search CPG foods with allergen exclusions, screen E-number additive risks with FDA allergen recalls, and analyze recipes over pure HTTP.',
    oauthUrl: 'https://mcp.apify.com/?tools=salmon_chaparral/food-nutrition-allergen-intel-mcp',
    standbyUrl: 'https://salmon-chaparral--food-nutrition-allergen-intel-mcp.apify.actor/mcp',
    storeUrl: 'https://apify.com/salmon_chaparral/food-nutrition-allergen-intel-mcp',
    glamaUrl: 'https://glama.ai/mcp/connectors/io.github.CraftCamp1/food-nutrition-allergen-intel-mcp',
    tools: ['lookup_product_barcode', 'search_food_products', 'screen_additives_allergens', 'search_recipes_nutrition_brief'],
  },
  'eu-uk-company-insolvency-tenders-mcp': {
    title: 'EU & UK Company Registry, Insolvency & Tenders MCP',
    description: 'Search European & UK companies across French INSEE, Norwegian Brreg & GLEIF LEI, screen official insolvency/bankruptcy distress flags, and query live EU TED v3, UK Find a Tender, and UK Contracts Finder tenders over pure HTTP.',
    oauthUrl: 'https://mcp.apify.com/?tools=salmon_chaparral/eu-uk-company-insolvency-tenders-mcp',
    standbyUrl: 'https://salmon-chaparral--eu-uk-company-insolvency-tenders-mcp.apify.actor/mcp',
    storeUrl: 'https://apify.com/salmon_chaparral/eu-uk-company-insolvency-tenders-mcp',
    glamaUrl: 'https://glama.ai/mcp/connectors/io.github.CraftCamp1/eu-uk-company-insolvency-tenders-mcp',
    tools: ['search_european_companies', 'check_insolvency_distress', 'search_uk_eu_tenders', 'build_eu_uk_procurement_dossier'],
  },
  'aviation-maritime-transport-mcp': {
    title: 'Aviation Weather, FAA Delays, ADS-B & Maritime MCP',
    description: 'Retrieve live NOAA Aviation Weather METAR/TAF/SIGMET/PIREPs and FAA NAS airport delays, track live ADSB.lol/OpenSky airspace traffic, and monitor NOAA CO-OPS port tides, NDBC offshore buoys & NWS marine alerts over pure HTTP.',
    oauthUrl: 'https://mcp.apify.com/?tools=salmon_chaparral/aviation-maritime-transport-mcp',
    standbyUrl: 'https://salmon-chaparral--aviation-maritime-transport-mcp.apify.actor/mcp',
    storeUrl: 'https://apify.com/salmon_chaparral/aviation-maritime-transport-mcp',
    glamaUrl: 'https://glama.ai/mcp/connectors/io.github.CraftCamp1/aviation-maritime-transport-mcp',
    tools: ['get_airport_weather_and_delays', 'track_airspace_and_flights', 'get_maritime_port_conditions', 'build_transport_corridor_brief'],
  },
  'global-holidays-timezones-workdays-mcp': {
    title: 'Global Holidays, Timezones, Workdays & Business SLA MCP',
    description: 'Lookup 115+ country national & regional public holidays and bridge-day long weekends, compute multi-country business-day SLAs with custom weekends, inspect IANA timezone/DST rules & team overlaps, and build payroll calendar briefs over pure HTTP.',
    oauthUrl: 'https://mcp.apify.com/?tools=salmon_chaparral/global-holidays-timezones-workdays-mcp',
    standbyUrl: 'https://salmon-chaparral--global-holidays-timezones-workdays-mcp.apify.actor/mcp',
    storeUrl: 'https://apify.com/salmon_chaparral/global-holidays-timezones-workdays-mcp',
    glamaUrl: 'https://glama.ai/mcp/connectors/io.github.CraftCamp1/global-holidays-timezones-workdays-mcp',
    tools: ['lookup_public_holidays', 'calculate_business_days_sla', 'inspect_timezone_dst', 'build_country_workforce_calendar_brief'],
  },
  'open-models-datasets-hf-intel-mcp': {
    title: 'Open AI Models, Datasets, Papers & GGUF VRAM Intel MCP',
    description: 'Search Hugging Face Hub open-weights models cross-referenced with live OpenRouter pricing, estimate exact safetensors & GGUF GPU VRAM + KV-cache sizing, and explore Datasets (with Parquet row counts), Spaces, and Daily ML Papers over pure HTTP.',
    oauthUrl: 'https://mcp.apify.com/?tools=salmon_chaparral/open-models-datasets-hf-intel-mcp',
    standbyUrl: 'https://salmon-chaparral--open-models-datasets-hf-intel-mcp.apify.actor/mcp',
    storeUrl: 'https://apify.com/salmon_chaparral/open-models-datasets-hf-intel-mcp',
    glamaUrl: 'https://glama.ai/mcp/connectors/io.github.CraftCamp1/open-models-datasets-hf-intel-mcp',
    tools: ['search_open_models', 'estimate_model_vram_quantization', 'search_datasets_spaces_papers', 'build_open_ai_model_brief'],
  },
  'education-universities-courses-mcp': {
    title: 'Global Universities, Research & Open Textbooks MCP',
    description: 'Search global universities and research organizations via ROR v2 & OpenAlex, query scholarly citations across OpenAlex and Crossref, discover OpenLibrary open textbooks & course monographs, and build institution research dossiers over pure HTTP.',
    oauthUrl: 'https://mcp.apify.com/?tools=salmon_chaparral/education-universities-courses-mcp',
    standbyUrl: 'https://salmon-chaparral--education-universities-courses-mcp.apify.actor/mcp',
    storeUrl: 'https://apify.com/salmon_chaparral/education-universities-courses-mcp',
    glamaUrl: 'https://glama.ai/mcp/connectors/io.github.CraftCamp1/education-universities-courses-mcp',
    tools: ['search_universities', 'search_academic_citations', 'search_open_textbooks_courses', 'build_institution_research_dossier'],
  },
  'telecom-asn-bgp-peering-intel-mcp': {
    title: 'Telecom ASN, BGP Peering, RPKI & RDAP Intel MCP',
    description: 'Inspect ISP Autonomous System Numbers, PeeringDB IXP port speeds & colocation data centers, RIPEstat BGP announced prefixes & neighbours, Routinator RPKI ROA validation, 5-RIR RDAP, and DoH DNSSEC routing posture over pure HTTP.',
    oauthUrl: 'https://mcp.apify.com/?tools=salmon_chaparral/telecom-asn-bgp-peering-intel-mcp',
    standbyUrl: 'https://salmon-chaparral--telecom-asn-bgp-peering-intel-mcp.apify.actor/mcp',
    storeUrl: 'https://apify.com/salmon_chaparral/telecom-asn-bgp-peering-intel-mcp',
    glamaUrl: 'https://glama.ai/mcp/connectors/io.github.CraftCamp1/telecom-asn-bgp-peering-intel-mcp',
    tools: ['inspect_asn_bgp_peering', 'validate_bgp_prefix_rpki', 'search_ixp_colocation_facilities', 'audit_network_routing_posture'],
  },
  'clinical-pharma-rx-interactions-mcp': {
    title: 'Clinical Pharma, RxNorm, FDA Labels & FAERS MCP',
    description: 'Normalize generic and brand drugs via NLM RxNorm & RxClass, extract openFDA NDC/SPL boxed warnings and NIH DailyMed labels, analyze openFDA FAERS adverse event reports, and enrich PubChem molecular chemistry over pure HTTP.',
    oauthUrl: 'https://mcp.apify.com/?tools=salmon_chaparral/clinical-pharma-rx-interactions-mcp',
    standbyUrl: 'https://salmon-chaparral--clinical-pharma-rx-interactions-mcp.apify.actor/mcp',
    storeUrl: 'https://apify.com/salmon_chaparral/clinical-pharma-rx-interactions-mcp',
    glamaUrl: 'https://glama.ai/mcp/connectors/io.github.CraftCamp1/clinical-pharma-rx-interactions-mcp',
    tools: ['normalize_drug_rxnorm', 'search_fda_ndc_labels', 'analyze_faers_adverse_events', 'screen_drug_safety_interactions'],
  },
  'earth-climate-disasters-mcp': {
    title: 'Earth Climate, Disasters, Seismic & Flood Risk MCP',
    description: 'Monitor live NASA EONET natural disasters and USGS earthquakes, fetch NOAA NWS severe weather alerts and USGS NWIS real-time river streamflow gauges, and assess Open-Meteo AQI, GloFAS river flood & marine wave risk over pure HTTP.',
    oauthUrl: 'https://mcp.apify.com/?tools=salmon_chaparral/earth-climate-disasters-mcp',
    standbyUrl: 'https://salmon-chaparral--earth-climate-disasters-mcp.apify.actor/mcp',
    storeUrl: 'https://apify.com/salmon_chaparral/earth-climate-disasters-mcp',
    glamaUrl: 'https://glama.ai/mcp/connectors/io.github.CraftCamp1/earth-climate-disasters-mcp',
    tools: ['monitor_natural_disasters', 'get_weather_streamflow_alerts', 'analyze_air_flood_marine_risk', 'assess_location_climate_risk'],
  },
  'software-licenses-oss-sbom-mcp': {
    title: 'OSS License, SBOM, OSV CVE & OpenSSF Scorecard MCP',
    description: 'Audit npm, PyPI, Go, Cargo, Maven, NuGet, and RubyGems packages across Google deps.dev SBOM graphs, OSV.dev CVEs, OpenSSF Security Scorecards, SPDX copyleft rules, and ClearlyDefined over pure HTTP.',
    oauthUrl: 'https://mcp.apify.com/?tools=salmon_chaparral/software-licenses-oss-sbom-mcp',
    standbyUrl: 'https://salmon-chaparral--software-licenses-oss-sbom-mcp.apify.actor/mcp',
    storeUrl: 'https://apify.com/salmon_chaparral/software-licenses-oss-sbom-mcp',
    glamaUrl: 'https://glama.ai/mcp/connectors/io.github.CraftCamp1/software-licenses-oss-sbom-mcp',
    tools: ['audit_package_compliance', 'check_osv_vulnerabilities', 'get_openssf_scorecard', 'lookup_spdx_license', 'analyze_sbom_dependencies'],
  },
  'wayback-web-archive-diff-mcp': {
    title: 'Wayback Machine, Web Archive Diff & Common Crawl MCP',
    description: 'Query Internet Archive Wayback Machine CDX snapshots, diff historical webpages with SHA-256 evidence hashes, search Common Crawl CDX indexes, and discover historical subdomains via CT logs over pure HTTP.',
    oauthUrl: 'https://mcp.apify.com/?tools=salmon_chaparral/wayback-web-archive-diff-mcp',
    standbyUrl: 'https://salmon-chaparral--wayback-web-archive-diff-mcp.apify.actor/mcp',
    storeUrl: 'https://apify.com/salmon_chaparral/wayback-web-archive-diff-mcp',
    glamaUrl: 'https://glama.ai/mcp/connectors/io.github.CraftCamp1/wayback-web-archive-diff-mcp',
    tools: ['list_wayback_snapshots', 'get_closest_snapshot', 'diff_archived_pages', 'search_commoncrawl_index', 'discover_historical_subdomains'],
  },
  'onchain-wallet-gas-security-mcp': {
    title: 'Onchain Wallet, BTC Mempool, Gas & Token Security MCP',
    description: 'Query Mempool.space Bitcoin fees & UTXOs, inspect multi-chain EVM wallet portfolios, audit ERC-20/BEP-20 tokens with GoPlus & Honeypot.is, resolve ENS identities, and track EVM gas over pure HTTP.',
    oauthUrl: 'https://mcp.apify.com/?tools=salmon_chaparral/onchain-wallet-gas-security-mcp',
    standbyUrl: 'https://salmon-chaparral--onchain-wallet-gas-security-mcp.apify.actor/mcp',
    storeUrl: 'https://apify.com/salmon_chaparral/onchain-wallet-gas-security-mcp',
    glamaUrl: 'https://glama.ai/mcp/connectors/io.github.CraftCamp1/onchain-wallet-gas-security-mcp',
    tools: ['get_bitcoin_mempool_and_address', 'inspect_evm_wallet_portfolio', 'check_token_contract_security', 'resolve_ens_identity', 'get_evm_gas_and_tx'],
  },
  'biotech-chem-protein-intel-mcp': {
    title: 'Biotech Chemistry, ChEMBL, UniProt, PDB & Ensembl MCP',
    description: 'Resolve NIH PubChem compounds & Lipinski Ro5, query EMBL-EBI ChEMBL IC50/Ki drug bioactivity, inspect UniProt Swiss-Prot proteins, retrieve RCSB PDB 3D structures, and build Ensembl genomics dossiers over pure HTTP.',
    oauthUrl: 'https://mcp.apify.com/?tools=salmon_chaparral/biotech-chem-protein-intel-mcp',
    standbyUrl: 'https://salmon-chaparral--biotech-chem-protein-intel-mcp.apify.actor/mcp',
    storeUrl: 'https://apify.com/salmon_chaparral/biotech-chem-protein-intel-mcp',
    glamaUrl: 'https://glama.ai/mcp/connectors/io.github.CraftCamp1/biotech-chem-protein-intel-mcp',
    tools: ['lookup_pubchem_compound', 'search_chembl_bioactivity', 'search_uniprot_proteins', 'get_rcsb_pdb_structure', 'lookup_ensembl_gene'],
  },
  'world-economics-imf-oecd-macro-mcp': {
    title: 'World Economics, IMF WEO, World Bank & Central Banks MCP',
    description: 'Query World Bank Indicators v2, official IMF World Economic Outlook forecasts through 2031, US Treasury Debt to the Penny & rates, ECB SDMX Euro Area series, and Bank of Canada Valet policy rates over pure HTTP.',
    oauthUrl: 'https://mcp.apify.com/?tools=salmon_chaparral/world-economics-imf-oecd-macro-mcp',
    standbyUrl: 'https://salmon-chaparral--world-economics-imf-oecd-macro-mcp.apify.actor/mcp',
    storeUrl: 'https://apify.com/salmon_chaparral/world-economics-imf-oecd-macro-mcp',
    glamaUrl: 'https://glama.ai/mcp/connectors/io.github.CraftCamp1/world-economics-imf-oecd-macro-mcp',
    tools: ['get_world_bank_indicator', 'get_imf_macro_forecast', 'get_us_treasury_fiscal_data', 'get_ecb_central_bank_series', 'compare_country_macro_snapshot'],
  },
  'open-standards-rfc-w3c-iana-mcp': {
    title: 'Open Standards: IETF RFCs, W3C Specs, IANA & Baseline MCP',
    description: 'Search IETF RFCs and obsoletes/updated-by graphs, query W3C/WHATWG/TC39 web specs, parse live IANA HTTP/MIME/URI/TLS/ports CSV registries, and check Web Platform Baseline browser support over pure HTTP.',
    oauthUrl: 'https://mcp.apify.com/?tools=salmon_chaparral/open-standards-rfc-w3c-iana-mcp',
    standbyUrl: 'https://salmon-chaparral--open-standards-rfc-w3c-iana-mcp.apify.actor/mcp',
    storeUrl: 'https://apify.com/salmon_chaparral/open-standards-rfc-w3c-iana-mcp',
    glamaUrl: 'https://glama.ai/mcp/connectors/io.github.CraftCamp1/open-standards-rfc-w3c-iana-mcp',
    tools: ['search_ietf_rfcs', 'get_rfc_details_and_obsoletes', 'search_w3c_specifications', 'lookup_iana_registry', 'check_web_feature_support'],
  },
  'music-audio-radio-catalog-mcp': {
    title: 'Music Metadata, ISRC, Cover Art & Internet Radio MCP',
    description: 'Resolve 12-character ISRC codes and MusicBrainz artist discographies, pull Cover Art Archive album artwork, search global Radio Browser live internet radio streams, and query Apple iTunes Music catalogs over pure HTTP.',
    oauthUrl: 'https://mcp.apify.com/?tools=salmon_chaparral/music-audio-radio-catalog-mcp',
    standbyUrl: 'https://salmon-chaparral--music-audio-radio-catalog-mcp.apify.actor/mcp',
    storeUrl: 'https://apify.com/salmon_chaparral/music-audio-radio-catalog-mcp',
    glamaUrl: 'https://glama.ai/mcp/connectors/io.github.CraftCamp1/music-audio-radio-catalog-mcp',
    tools: ['search_music_artists_and_releases', 'lookup_recording_isrc_metadata', 'get_album_cover_art', 'search_internet_radio_stations', 'search_itunes_music_catalog'],
  },
  'design-systems-fonts-icons-mcp': {
    title: 'Design Systems, SVG Icons, Web Fonts & WCAG Contrast MCP',
    description: 'Search 200,000+ Iconify SVG icons, query Fontsource open-source web fonts, look up Simple Icons brand SVGs & hex codes, compute WCAG 2.1/APCA contrast ramps, and inspect live site brand tokens over pure HTTP.',
    oauthUrl: 'https://mcp.apify.com/?tools=salmon_chaparral/design-systems-fonts-icons-mcp',
    standbyUrl: 'https://salmon-chaparral--design-systems-fonts-icons-mcp.apify.actor/mcp',
    storeUrl: 'https://apify.com/salmon_chaparral/design-systems-fonts-icons-mcp',
    glamaUrl: 'https://glama.ai/mcp/connectors/io.github.CraftCamp1/design-systems-fonts-icons-mcp',
    tools: ['search_svg_icons', 'search_web_fonts', 'lookup_brand_icon_and_hex', 'check_wcag_color_contrast', 'inspect_site_brand_tokens'],
  },
};

export function resolveEndpoint(slug, { direct = false } = {}) {
  if (slug === 'all') {
    const tools = Object.keys(SERVERS)
      .map((s) => `salmon_chaparral/${s}`)
      .join(',');
    return `https://mcp.apify.com/?tools=${tools}`;
  }
  const server = SERVERS[slug];
  if (!server) {
    throw new Error(`Unknown server "${slug}". Valid slugs: ${Object.keys(SERVERS).join(', ')}, all`);
  }
  return direct ? server.standbyUrl : server.oauthUrl;
}

export function extractJsonRpcMessages(bodyText, contentType = '') {
  const trimmed = bodyText.trim();
  if (!trimmed) return [];
  if (contentType.includes('text/event-stream') || trimmed.startsWith('event:') || trimmed.startsWith('data:')) {
    const messages = [];
    for (const line of trimmed.split(/\r?\n/)) {
      if (line.startsWith('data:')) {
        const data = line.slice(5).trim();
        if (data && data !== '[DONE]') {
          messages.push(data);
        }
      }
    }
    return messages;
  }
  return [trimmed];
}

export function formatClientConfig(client, slug) {
  const url = resolveEndpoint(slug);
  const name = slug === 'all' ? 'apify-web-intel' : slug;
  switch (client) {
    case 'claude':
      return `claude mcp add --transport http ${name} "${url}"`;
    case 'cursor':
      return JSON.stringify(
        {
          mcpServers: {
            [name]: {
              url,
              headers: { Authorization: 'Bearer YOUR_APIFY_TOKEN' },
            },
          },
        },
        null,
        2,
      );
    case 'vscode':
      return JSON.stringify(
        {
          servers: {
            [name]: {
              type: 'http',
              url,
              headers: { Authorization: 'Bearer ${input:apify_token}' },
            },
          },
        },
        null,
        2,
      );
    case 'windsurf':
      return JSON.stringify(
        {
          mcpServers: {
            [name]: {
              serverUrl: url,
              headers: { Authorization: 'Bearer YOUR_APIFY_TOKEN' },
            },
          },
        },
        null,
        2,
      );
    default:
      throw new Error(`Unsupported client "${client}". Use: claude, cursor, vscode, windsurf`);
  }
}

export async function forwardJsonRpc(endpoint, token, rawLine, sessionId, fetchImpl = fetch) {
  const headers = {
    'Content-Type': 'application/json',
    Accept: 'application/json, text/event-stream',
    Authorization: `Bearer ${token}`,
  };
  if (sessionId) {
    headers['Mcp-Session-Id'] = sessionId;
  }

  const res = await fetchImpl(endpoint, {
    method: 'POST',
    headers,
    body: rawLine,
  });

  const nextSessionId = res.headers.get('mcp-session-id') || sessionId;
  const contentType = res.headers.get('content-type') || '';
  const bodyText = await res.text();

  if (!res.ok) {
    let parsedId = null;
    try {
      parsedId = JSON.parse(rawLine)?.id ?? null;
    } catch {}
    return {
      sessionId: nextSessionId,
      messages: [
        JSON.stringify({
          jsonrpc: '2.0',
          id: parsedId,
          error: {
            code: -32000,
            message: `Remote MCP HTTP ${res.status}: ${bodyText.slice(0, 300)}`,
          },
        }),
      ],
    };
  }

  return {
    sessionId: nextSessionId,
    messages: extractJsonRpcMessages(bodyText, contentType),
  };
}

function printHelp() {
  const lines = [
    'apify-mcp-servers — stdio <-> Streamable HTTP MCP bridge for salmon_chaparral Apify MCP servers',
    '',
    'Usage:',
    '  apify-mcp-servers --list',
    '  apify-mcp-servers --config <claude|cursor|vscode|windsurf> [slug|all]',
    '  APIFY_TOKEN=<token> apify-mcp-servers <slug|all> [--direct]',
    '',
    'Available server slugs:',
    ...Object.entries(SERVERS).map(([slug, info]) => `  ${slug.padEnd(30)} ${info.title}`),
    '  all                            All 66 servers bundled on mcp.apify.com',
  ];
  process.stdout.write(`${lines.join('\n')}\n`);
}

async function runBridge(slug, { direct = false } = {}) {
  const token = process.env.APIFY_TOKEN || process.env.APIFY_API_TOKEN;
  if (!token) {
    process.stderr.write(
      'Missing APIFY_TOKEN environment variable. Create one at https://console.apify.com/settings/integrations\n',
    );
    process.exit(1);
  }
  const endpoint = resolveEndpoint(slug, { direct });
  let sessionId = null;

  const rl = createInterface({ input: process.stdin, crlfDelay: Infinity });
  for await (const line of rl) {
    const trimmed = line.trim();
    if (!trimmed) continue;
    try {
      const result = await forwardJsonRpc(endpoint, token, trimmed, sessionId);
      sessionId = result.sessionId;
      for (const msg of result.messages) {
        process.stdout.write(`${msg}\n`);
      }
    } catch (err) {
      let parsedId = null;
      try {
        parsedId = JSON.parse(trimmed)?.id ?? null;
      } catch {}
      process.stdout.write(
        `${JSON.stringify({
          jsonrpc: '2.0',
          id: parsedId,
          error: {
            code: -32603,
            message: err instanceof Error ? err.message : String(err),
          },
        })}\n`,
      );
    }
  }
}

async function main(argv = process.argv.slice(2)) {
  if (argv.length === 0 || argv.includes('--help') || argv.includes('-h')) {
    printHelp();
    return;
  }
  if (argv.includes('--list')) {
    process.stdout.write(`${JSON.stringify(SERVERS, null, 2)}\n`);
    return;
  }
  const cfgIdx = argv.indexOf('--config');
  if (cfgIdx !== -1) {
    const client = argv[cfgIdx + 1];
    const slug = argv[cfgIdx + 2] || 'ats-career-jobs-mcp';
    process.stdout.write(`${formatClientConfig(client, slug)}\n`);
    return;
  }
  const direct = argv.includes('--direct');
  const slug = argv.find((a) => !a.startsWith('-')) || 'all';
  await runBridge(slug, { direct });
}

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  main().catch((err) => {
    process.stderr.write(`${err instanceof Error ? err.message : String(err)}\n`);
    process.exit(1);
  });
}
