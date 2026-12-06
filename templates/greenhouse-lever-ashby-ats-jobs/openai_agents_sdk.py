"""
Connect OpenAI Agents SDK to ATS Jobs Scraper & API — Greenhouse, Lever, Ashby & Workable MCP ($0 start, Pay-Per-Event).

Install:
    pip install openai-agents

Run:
    export APIFY_TOKEN="apify_api_..."
    export OPENAI_API_KEY="sk-..."
    python templates/greenhouse-lever-ashby-ats-jobs/openai_agents_sdk.py
"""
import asyncio
import os
from agents import Agent, Runner
from agents.mcp import MCPServerStreamableHttp


async def main() -> None:
    token = os.environ["APIFY_TOKEN"]
    async with MCPServerStreamableHttp(
        name='ats-career-jobs-mcp',
        params={
            "url": "https://mcp.apify.com/?tools=salmon_chaparral/ats-career-jobs-mcp",
            "headers": {"Authorization": f"Bearer {token}"},
        },
    ) as mcp_server:
        agent = Agent(
            name='Technical Recruiting Researcher',
            instructions="Use the connected Apify MCP server tools and report exact live fields.",
            mcp_servers=[mcp_server],
        )
        result = await Runner.run(agent, 'Search greenhouse:stripe and ashby:linear for up to 5 remote engineering roles and return title, location, salary, and apply URL.')
        print(result.final_output)


if __name__ == "__main__":
    asyncio.run(main())
