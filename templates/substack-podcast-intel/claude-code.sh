#!/usr/bin/env bash
# Add Substack & Podcast Creator Intel MCP to Claude Code (native Apify OAuth 2.1 or Bearer token)
claude mcp add --transport http substack-podcast-intel \
  "https://mcp.apify.com/?tools=salmon_chaparral/substack-podcast-intel"
