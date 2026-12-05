#!/usr/bin/env bash
# Add Domain Contact & Tech Stack Enricher MCP to Claude Code (native Apify OAuth 2.1 or Bearer token)
claude mcp add --transport http domain-contact-tech-enricher \
  "https://mcp.apify.com/?tools=salmon_chaparral/domain-contact-tech-enricher"
