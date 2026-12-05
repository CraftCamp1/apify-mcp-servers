"""
Connect OpenAI Agents SDK to App Store & Google Play Scraper MCP ($0 start, Pay-Per-Event).

Install:
    pip install openai-agents

Run:
    export APIFY_TOKEN="apify_api_..."
    export OPENAI_API_KEY="sk-..."
    python templates/mobile-app-store-intel/openai_agents_sdk.py
"""
import asyncio
import os
from agents import Agent, Runner
from agents.mcp import MCPServerStreamableHttp


async def main() -> None:
    token = os.environ["APIFY_TOKEN"]
    async with MCPServerStreamableHttp(
        name='mobile-app-store-intel',
        params={
            "url": "https://mcp.apify.com/?tools=salmon_chaparral/mobile-app-store-intel",
            "headers": {"Authorization": f"Bearer {token}"},
        },
    ) as mcp_server:
        agent = Agent(
            name='Mobile ASO Research Analyst',
            instructions="Use the connected Apify MCP server tools and report exact live fields.",
            mcp_servers=[mcp_server],
        )
        result = await Runner.run(agent, "Search Apple App Store and Google Play for top 5 US 'habit tracker' apps and summarize ratings, pricing, and ASO signals.")
        print(result.final_output)


if __name__ == "__main__":
    asyncio.run(main())
