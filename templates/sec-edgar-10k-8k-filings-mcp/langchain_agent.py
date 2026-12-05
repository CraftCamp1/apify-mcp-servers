"""
Connect LangChain to SEC EDGAR Filings, XBRL, Form 4 & Form D MCP.

Install:
    pip install langchain-mcp-adapters langgraph langchain-openai

Run:
    export APIFY_TOKEN="apify_api_..."
    python templates/sec-edgar-10k-8k-filings-mcp/langchain_agent.py
"""
import asyncio
import os
from langchain_mcp_adapters.client import MultiServerMCPClient


async def main() -> None:
    token = os.environ["APIFY_TOKEN"]
    client = MultiServerMCPClient(
        {
            "sec-edgar-filings": {
                "transport": "streamable_http",
                "url": "https://mcp.apify.com/?tools=salmon_chaparral/sec-edgar-filings-mcp",
                "headers": {"Authorization": f"Bearer {token}"},
            }
        }
    )
    tools = await client.get_tools()
    print("Loaded MCP tools:", [t.name for t in tools])

    filings_tool = next(t for t in tools if "get_company_filings" in t.name)
    result = await filings_tool.ainvoke(
        {"tickerOrCik": "AAPL", "forms": ["10-K", "8-K"], "limit": 5}
    )
    print(result)


if __name__ == "__main__":
    asyncio.run(main())
