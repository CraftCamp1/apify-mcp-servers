#!/usr/bin/env bash
# Add Extension & Plugin Intel MCP to Claude Code (native Apify OAuth 2.1 or Bearer token)
claude mcp add --transport http extension-plugin-intel \
  "https://mcp.apify.com/?tools=salmon_chaparral/extension-plugin-intel"
