"""
Connect LangChain to Polymarket, Kalshi & Prediction Markets Odds MCP.

Install:
    pip install langchain-mcp-adapters langgraph langchain-openai

Run:
    export APIFY_TOKEN="apify_api_..."
    python templates/polymarket-kalshi-prediction-markets-mcp/langchain_agent.py
"""
import asyncio
import os
from langchain_mcp_adapters.client import MultiServerMCPClient


async def main() -> None:
    token = os.environ["APIFY_TOKEN"]
    client = MultiServerMCPClient(
        {
            "prediction-markets": {
                "transport": "streamable_http",
                "url": "https://mcp.apify.com/?tools=salmon_chaparral/prediction-markets-mcp",
                "headers": {"Authorization": f"Bearer {token}"},
            }
        }
    )
    tools = await client.get_tools()
    print("Loaded MCP tools:", [t.name for t in tools])

    compare_tool = next(t for t in tools if "compare_cross_venue_odds" in t.name)
    result = await compare_tool.ainvoke({"query": "Fed", "limit": 10})
    print(result)


if __name__ == "__main__":
    asyncio.run(main())
