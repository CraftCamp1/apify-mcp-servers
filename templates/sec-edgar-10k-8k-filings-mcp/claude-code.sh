#!/usr/bin/env bash
# Add SEC EDGAR Filings, XBRL & Form 4 MCP to Claude Code
claude mcp add --transport http sec-edgar-filings \
  "https://mcp.apify.com/?tools=salmon_chaparral/sec-edgar-filings-mcp"
