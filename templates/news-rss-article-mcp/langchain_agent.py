"""
Connect LangChain to Google News, RSS/Atom & Article Extractor MCP.

Install:
    pip install langchain-mcp-adapters langgraph langchain-openai

Run:
    export APIFY_TOKEN="apify_api_..."
    export OPENAI_API_KEY="sk-..."
    python templates/news-rss-article-mcp/langchain_agent.py
"""
import asyncio
import os
from langchain_mcp_adapters.client import MultiServerMCPClient


async def main() -> None:
    token = os.environ["APIFY_TOKEN"]
    client = MultiServerMCPClient(
        {
            "news-rss-article-mcp": {
                "transport": "streamable_http",
                "url": "https://mcp.apify.com/?tools=salmon_chaparral/news-rss-article-mcp",
                "headers": {"Authorization": f"Bearer {token}"},
            }
        }
    )
    tools = await client.get_tools()
    print("Loaded MCP tools:", [t.name for t in tools])

    news_tool = next(t for t in tools if "search_google_news" in t.name)
    result = await news_tool.ainvoke(
        {
            "query": "artificial intelligence",
            "country": "US",
            "language": "en-US",
            "limit": 5,
            "sinceHours": 24,
        }
    )
    print(result)


if __name__ == "__main__":
    asyncio.run(main())
