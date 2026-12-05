"""
Connect LangChain to Shopify Store Intel MCP (120+ app/pixel detection & catalog analytics).

Install:
    pip install langchain-mcp-adapters langgraph langchain-openai

Run:
    export APIFY_TOKEN="apify_api_..."
    export OPENAI_API_KEY="sk-..."
    python templates/shopify-store-intel/langchain_agent.py
"""
import asyncio
import os
from langchain_mcp_adapters.client import MultiServerMCPClient


async def main() -> None:
    token = os.environ["APIFY_TOKEN"]
    client = MultiServerMCPClient(
        {
            "shopify-store-intel": {
                "transport": "streamable_http",
                "url": "https://mcp.apify.com/?tools=salmon_chaparral/shopify-store-intel",
                "headers": {"Authorization": f"Bearer {token}"},
            }
        }
    )
    tools = await client.get_tools()
    print("Loaded MCP tools:", [t.name for t in tools])

    profile_tool = next(t for t in tools if "profile_shopify_store" in t.name)
    result = await profile_tool.ainvoke(
        {
            "storeUrl": "allbirds.com",
            "includeProducts": True,
            "maxProducts": 50,
            "sampleProductsLimit": 5,
            "includeCatalogAnalytics": True,
        }
    )
    print(result)


if __name__ == "__main__":
    asyncio.run(main())
