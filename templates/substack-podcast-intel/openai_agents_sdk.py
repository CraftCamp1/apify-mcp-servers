"""
Connect OpenAI Agents SDK to Substack Scraper & Apple Podcasts MCP ($0 start, Pay-Per-Event).

Install:
    pip install openai-agents

Run:
    export APIFY_TOKEN="apify_api_..."
    export OPENAI_API_KEY="sk-..."
    python templates/substack-podcast-intel/openai_agents_sdk.py
"""
import asyncio
import os
from agents import Agent, Runner
from agents.mcp import MCPServerStreamableHttp


async def main() -> None:
    token = os.environ["APIFY_TOKEN"]
    async with MCPServerStreamableHttp(
        name='substack-podcast-intel',
        params={
            "url": "https://mcp.apify.com/?tools=salmon_chaparral/substack-podcast-intel",
            "headers": {"Authorization": f"Bearer {token}"},
        },
    ) as mcp_server:
        agent = Agent(
            name='Creator & Podcast Outreach Researcher',
            instructions="Use the connected Apify MCP server tools and report exact live fields.",
            mcp_servers=[mcp_server],
        )
        result = await Runner.run(agent, "Search US Apple Podcasts for 5 'AI founders' shows and return show names, verified RSS host emails, and latest 2 episodes each.")
        print(result.final_output)


if __name__ == "__main__":
    asyncio.run(main())
