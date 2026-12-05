"""
Connect OpenAI Agents SDK to Chrome Extension Scraper MCP ($0 start, Pay-Per-Event).

Install:
    pip install openai-agents

Run:
    export APIFY_TOKEN="apify_api_..."
    export OPENAI_API_KEY="sk-..."
    python templates/extension-plugin-intel/openai_agents_sdk.py
"""
import asyncio
import os
from agents import Agent, Runner
from agents.mcp import MCPServerStreamableHttp


async def main() -> None:
    token = os.environ["APIFY_TOKEN"]
    async with MCPServerStreamableHttp(
        name='extension-plugin-intel',
        params={
            "url": "https://mcp.apify.com/?tools=salmon_chaparral/extension-plugin-intel",
            "headers": {"Authorization": f"Bearer {token}"},
        },
    ) as mcp_server:
        agent = Agent(
            name='Extension & Plugin Market Analyst',
            instructions="Use the connected Apify MCP server tools and report exact live fields.",
            mcp_servers=[mcp_server],
        )
        result = await Runner.run(agent, "Compare 'seo' extension opportunities across Chrome Web Store, VS Code Marketplace, and WordPress.org with installs and ratings.")
        print(result.final_output)


if __name__ == "__main__":
    asyncio.run(main())
