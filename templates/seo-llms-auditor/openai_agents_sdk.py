"""
Connect OpenAI Agents SDK to llms.txt & AI Crawler Checker MCP ($0 start, Pay-Per-Event).

Install:
    pip install openai-agents

Run:
    export APIFY_TOKEN="apify_api_..."
    export OPENAI_API_KEY="sk-..."
    python templates/seo-llms-auditor/openai_agents_sdk.py
"""
import asyncio
import os
from agents import Agent, Runner
from agents.mcp import MCPServerStreamableHttp


async def main() -> None:
    token = os.environ["APIFY_TOKEN"]
    async with MCPServerStreamableHttp(
        name='seo-llms-auditor',
        params={
            "url": "https://mcp.apify.com/?tools=salmon_chaparral/seo-llms-auditor",
            "headers": {"Authorization": f"Bearer {token}"},
        },
    ) as mcp_server:
        agent = Agent(
            name='Technical SEO & GEO Auditor',
            instructions="Use the connected Apify MCP server tools and report exact live fields.",
            mcp_servers=[mcp_server],
        )
        result = await Runner.run(agent, 'Audit https://docs.stripe.com for llms.txt validity, GPTBot/ClaudeBot robots.txt rules, and technical SEO/GEO score.')
        print(result.final_output)


if __name__ == "__main__":
    asyncio.run(main())
