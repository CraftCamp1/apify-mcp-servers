#!/usr/bin/env bash
# Add Multi-ATS Career Jobs MCP to Claude Code (native Apify OAuth 2.1 or Bearer token)
claude mcp add --transport http ats-career-jobs \
  "https://mcp.apify.com/?tools=salmon_chaparral/ats-career-jobs-mcp"
