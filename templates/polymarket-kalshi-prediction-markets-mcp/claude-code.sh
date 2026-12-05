#!/usr/bin/env bash
# Add Polymarket, Kalshi & Prediction Markets MCP to Claude Code
claude mcp add --transport http prediction-markets \
  "https://mcp.apify.com/?tools=salmon_chaparral/prediction-markets-mcp"
