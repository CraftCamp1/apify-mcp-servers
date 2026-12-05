"""
Connect OpenAI Agents SDK to Polymarket & Kalshi Prediction Market Scraper MCP ($0 start, Pay-Per-Event).

Install:
    pip install openai-agents

Run:
    export APIFY_TOKEN="apify_api_..."
    export OPENAI_API_KEY="sk-..."
    python templates/polymarket-kalshi-prediction-markets-mcp/openai_agents_sdk.py
"""
import asyncio
import os
from agents import Agent, Runner
from agents.mcp import MCPServerStreamableHttp


async def main() -> None:
    token = os.environ["APIFY_TOKEN"]
    async with MCPServerStreamableHttp(
        name='prediction-markets-mcp',
        params={
            "url": "https://mcp.apify.com/?tools=salmon_chaparral/prediction-markets-mcp",
            "headers": {"Authorization": f"Bearer {token}"},
        },
    ) as mcp_server:
        agent = Agent(
            name='Prediction Markets Quant Analyst',
            instructions="Use the connected Apify MCP server tools and report exact live fields.",
            mcp_servers=[mcp_server],
        )
        result = await Runner.run(agent, "Compare live Polymarket vs Kalshi odds for 'Fed' markets and list top 5 matched markets with implied probabilities and spread basis points.")
        print(result.final_output)


if __name__ == "__main__":
    asyncio.run(main())
