#!/usr/bin/env bash
# Add News, RSS & Article Extractor MCP to Claude Code (native Apify OAuth 2.1 or Bearer token)
claude mcp add --transport http news-rss-article-mcp \
  "https://mcp.apify.com/?tools=salmon_chaparral/news-rss-article-mcp"
