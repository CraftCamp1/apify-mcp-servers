"""
Connect LangChain to Domain Contact & Tech Stack Enricher MCP (DNS MX/SPF/DMARC, contacts & 70+ tech signatures).

Install:
    pip install langchain-mcp-adapters langgraph langchain-openai

Run:
    export APIFY_TOKEN="apify_api_..."
    export OPENAI_API_KEY="sk-..."
    python templates/domain-contact-tech-enricher/langchain_agent.py
"""
import asyncio
import os
from langchain_mcp_adapters.client import MultiServerMCPClient


async def main() -> None:
    token = os.environ["APIFY_TOKEN"]
    client = MultiServerMCPClient(
        {
            "domain-contact-tech-enricher": {
                "transport": "streamable_http",
                "url": "https://mcp.apify.com/?tools=salmon_chaparral/domain-contact-tech-enricher",
                "headers": {"Authorization": f"Bearer {token}"},
            }
        }
    )
    tools = await client.get_tools()
    print("Loaded MCP tools:", [t.name for t in tools])

    enrich_tool = next(t for t in tools if "enrich_domain" in t.name)
    result = await enrich_tool.ainvoke(
        {
            "domain": "stripe.com",
            "maxPagesPerDomain": 4,
            "includeDns": True,
            "includeTechStack": True,
        }
    )
    print(result)


if __name__ == "__main__":
    asyncio.run(main())
