"""
Connect LangChain to Substack & Podcast Creator Intel MCP (RSS host emails, Substack posts & Apple charts).

Install:
    pip install langchain-mcp-adapters langgraph langchain-openai

Run:
    export APIFY_TOKEN="apify_api_..."
    export OPENAI_API_KEY="sk-..."
    python templates/substack-podcast-intel/langchain_agent.py
"""
import asyncio
import os
from langchain_mcp_adapters.client import MultiServerMCPClient


async def main() -> None:
    token = os.environ["APIFY_TOKEN"]
    client = MultiServerMCPClient(
        {
            "substack-podcast-intel": {
                "transport": "streamable_http",
                "url": "https://mcp.apify.com/?tools=salmon_chaparral/substack-podcast-intel",
                "headers": {"Authorization": f"Bearer {token}"},
            }
        }
    )
    tools = await client.get_tools()
    print("Loaded MCP tools:", [t.name for t in tools])

    podcast_tool = next(t for t in tools if "search_podcasts_with_contacts" in t.name)
    result = await podcast_tool.ainvoke(
        {
            "query": "AI founders",
            "country": "us",
            "limit": 5,
            "episodesPerShow": 2,
        }
    )
    print(result)


if __name__ == "__main__":
    asyncio.run(main())
