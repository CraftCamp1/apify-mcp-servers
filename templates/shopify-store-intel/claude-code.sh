#!/usr/bin/env bash
# Add Shopify Store Intel MCP to Claude Code (native Apify OAuth 2.1 or Bearer token)
claude mcp add --transport http shopify-store-intel \
  "https://mcp.apify.com/?tools=salmon_chaparral/shopify-store-intel"
