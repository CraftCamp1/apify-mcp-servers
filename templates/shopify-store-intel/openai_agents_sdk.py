"""
Connect OpenAI Agents SDK to Shopify Store Scraper MCP ($0 start, Pay-Per-Event).

Install:
    pip install openai-agents

Run:
    export APIFY_TOKEN="apify_api_..."
    export OPENAI_API_KEY="sk-..."
    python templates/shopify-store-intel/openai_agents_sdk.py
"""
import asyncio
import os
from agents import Agent, Runner
from agents.mcp import MCPServerStreamableHttp


async def main() -> None:
    token = os.environ["APIFY_TOKEN"]
    async with MCPServerStreamableHttp(
        name='shopify-store-intel',
        params={
            "url": "https://mcp.apify.com/?tools=salmon_chaparral/shopify-store-intel",
            "headers": {"Authorization": f"Bearer {token}"},
        },
    ) as mcp_server:
        agent = Agent(
            name='Shopify Ecommerce Analyst',
            instructions="Use the connected Apify MCP server tools and report exact live fields.",
            mcp_servers=[mcp_server],
        )
        result = await Runner.run(agent, 'Profile allbirds.com using Shopify Store Intel MCP: list top installed apps/pixels, median product price, and store contact details.')
        print(result.final_output)


if __name__ == "__main__":
    asyncio.run(main())
