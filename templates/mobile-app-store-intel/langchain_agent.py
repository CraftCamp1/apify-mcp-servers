"""
Connect LangChain to Mobile App Store Intel (iOS & Google Play) MCP.

Install:
    pip install langchain-mcp-adapters langgraph langchain-openai

Run:
    export APIFY_TOKEN="apify_api_..."
    export OPENAI_API_KEY="sk-..."
    python templates/mobile-app-store-intel/langchain_agent.py
"""
import asyncio
import os
from langchain_mcp_adapters.client import MultiServerMCPClient


async def main() -> None:
    token = os.environ["APIFY_TOKEN"]
    client = MultiServerMCPClient(
        {
            "mobile-app-store-intel": {
                "transport": "streamable_http",
                "url": "https://mcp.apify.com/?tools=salmon_chaparral/mobile-app-store-intel",
                "headers": {"Authorization": f"Bearer {token}"},
            }
        }
    )
    tools = await client.get_tools()
    print("Loaded MCP tools:", [t.name for t in tools])

    search_tool = next(t for t in tools if "search_mobile_apps" in t.name)
    result = await search_tool.ainvoke(
        {
            "query": "habit tracker",
            "store": "both",
            "country": "us",
            "limit": 5,
        }
    )
    print(result)


if __name__ == "__main__":
    asyncio.run(main())
