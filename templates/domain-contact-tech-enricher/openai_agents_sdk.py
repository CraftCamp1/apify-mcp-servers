"""
Connect OpenAI Agents SDK to Domain Enricher & Email Finder: Contacts, DNS & Tech Stack MCP ($0 start, Pay-Per-Event).

Install:
    pip install openai-agents

Run:
    export APIFY_TOKEN="apify_api_..."
    export OPENAI_API_KEY="sk-..."
    python templates/domain-contact-tech-enricher/openai_agents_sdk.py
"""
import asyncio
import os
from agents import Agent, Runner
from agents.mcp import MCPServerStreamableHttp


async def main() -> None:
    token = os.environ["APIFY_TOKEN"]
    async with MCPServerStreamableHttp(
        name='domain-contact-tech-enricher',
        params={
            "url": "https://mcp.apify.com/?tools=salmon_chaparral/domain-contact-tech-enricher",
            "headers": {"Authorization": f"Bearer {token}"},
        },
    ) as mcp_server:
        agent = Agent(
            name='B2B Lead Enrichment Specialist',
            instructions="Use the connected Apify MCP server tools and report exact live fields.",
            mcp_servers=[mcp_server],
        )
        result = await Runner.run(agent, 'Enrich stripe.com: return MX/SPF/DMARC deliverability score, detected tech stack signals, and official social/contact links.')
        print(result.final_output)


if __name__ == "__main__":
    asyncio.run(main())
