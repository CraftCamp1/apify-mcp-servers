"""
Connect OpenAI Agents SDK to SEC EDGAR Filings Scraper MCP ($0 start, Pay-Per-Event).

Install:
    pip install openai-agents

Run:
    export APIFY_TOKEN="apify_api_..."
    export OPENAI_API_KEY="sk-..."
    python templates/sec-edgar-10k-8k-filings-mcp/openai_agents_sdk.py
"""
import asyncio
import os
from agents import Agent, Runner
from agents.mcp import MCPServerStreamableHttp


async def main() -> None:
    token = os.environ["APIFY_TOKEN"]
    async with MCPServerStreamableHttp(
        name='sec-edgar-filings-mcp',
        params={
            "url": "https://mcp.apify.com/?tools=salmon_chaparral/sec-edgar-filings-mcp",
            "headers": {"Authorization": f"Bearer {token}"},
        },
    ) as mcp_server:
        agent = Agent(
            name='SEC Filings & Financial Analyst',
            instructions="Use the connected Apify MCP server tools and report exact live fields.",
            mcp_servers=[mcp_server],
        )
        result = await Runner.run(agent, 'Fetch the 5 latest AAPL 10-K and 8-K filings from SEC EDGAR and summarize filing dates, forms, and official EDGAR document URLs.')
        print(result.final_output)


if __name__ == "__main__":
    asyncio.run(main())
