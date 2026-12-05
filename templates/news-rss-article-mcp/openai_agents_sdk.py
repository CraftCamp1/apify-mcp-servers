"""
Connect OpenAI Agents SDK to Google News & RSS Feed Scraper MCP ($0 start, Pay-Per-Event).

Install:
    pip install openai-agents

Run:
    export APIFY_TOKEN="apify_api_..."
    export OPENAI_API_KEY="sk-..."
    python templates/news-rss-article-mcp/openai_agents_sdk.py
"""
import asyncio
import os
from agents import Agent, Runner
from agents.mcp import MCPServerStreamableHttp


async def main() -> None:
    token = os.environ["APIFY_TOKEN"]
    async with MCPServerStreamableHttp(
        name='news-rss-article-mcp',
        params={
            "url": "https://mcp.apify.com/?tools=salmon_chaparral/news-rss-article-mcp",
            "headers": {"Authorization": f"Bearer {token}"},
        },
    ) as mcp_server:
        agent = Agent(
            name='News & RSS Intelligence Analyst',
            instructions="Use the connected Apify MCP server tools and report exact live fields.",
            mcp_servers=[mcp_server],
        )
        result = await Runner.run(agent, "Search Google News (US, last 24h) for top 5 'artificial intelligence' stories and summarize headlines, publishers, and links.")
        print(result.final_output)


if __name__ == "__main__":
    asyncio.run(main())
