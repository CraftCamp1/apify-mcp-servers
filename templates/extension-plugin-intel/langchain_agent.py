"""
Connect LangChain to Chrome, Firefox, VS Code & WordPress Plugin Intel MCP.

Install:
    pip install langchain-mcp-adapters langgraph langchain-openai

Run:
    export APIFY_TOKEN="apify_api_..."
    export OPENAI_API_KEY="sk-..."
    python templates/extension-plugin-intel/langchain_agent.py
"""
import asyncio
import os
from langchain_mcp_adapters.client import MultiServerMCPClient


async def main() -> None:
    token = os.environ["APIFY_TOKEN"]
    client = MultiServerMCPClient(
        {
            "extension-plugin-intel": {
                "transport": "streamable_http",
                "url": "https://mcp.apify.com/?tools=salmon_chaparral/extension-plugin-intel",
                "headers": {"Authorization": f"Bearer {token}"},
            }
        }
    )
    tools = await client.get_tools()
    print("Loaded MCP tools:", [t.name for t in tools])

    opp_tool = next(t for t in tools if "compare_niche_opportunities" in t.name)
    result = await opp_tool.ainvoke(
        {
            "query": "seo",
            "marketplaces": ["chrome", "vscode", "wordpress_plugins"],
        }
    )
    print(result)


if __name__ == "__main__":
    asyncio.run(main())
