"""
Connect LangChain to Technical SEO & llms.txt AI Auditor MCP (SEO audits, AI crawler checks & sitemaps).

Install:
    pip install langchain-mcp-adapters langgraph langchain-openai

Run:
    export APIFY_TOKEN="apify_api_..."
    export OPENAI_API_KEY="sk-..."
    python templates/seo-llms-auditor/langchain_agent.py
"""
import asyncio
import os
from langchain_mcp_adapters.client import MultiServerMCPClient


async def main() -> None:
    token = os.environ["APIFY_TOKEN"]
    client = MultiServerMCPClient(
        {
            "seo-llms-auditor": {
                "transport": "streamable_http",
                "url": "https://mcp.apify.com/?tools=salmon_chaparral/seo-llms-auditor",
                "headers": {"Authorization": f"Bearer {token}"},
            }
        }
    )
    tools = await client.get_tools()
    print("Loaded MCP tools:", [t.name for t in tools])

    ai_tool = next(t for t in tools if "audit_ai_readiness" in t.name)
    result = await ai_tool.ainvoke(
        {
            "url": "https://docs.stripe.com",
            "maxSitemapUrls": 100,
        }
    )
    print(result)


if __name__ == "__main__":
    asyncio.run(main())
