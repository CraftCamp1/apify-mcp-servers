"""
Connect LangChain to Multi-ATS Career Jobs MCP (Greenhouse, Lever, Ashby, Workable, SmartRecruiters).

Install:
    pip install langchain-mcp-adapters langgraph langchain-openai

Run:
    export APIFY_TOKEN="apify_api_..."
    export OPENAI_API_KEY="sk-..."
    python templates/greenhouse-lever-ashby-ats-jobs/langchain_agent.py
"""
import asyncio
import os
from langchain_mcp_adapters.client import MultiServerMCPClient


async def main() -> None:
    token = os.environ["APIFY_TOKEN"]
    client = MultiServerMCPClient(
        {
            "ats-career-jobs": {
                "transport": "streamable_http",
                "url": "https://mcp.apify.com/?tools=salmon_chaparral/ats-career-jobs-mcp",
                "headers": {"Authorization": f"Bearer {token}"},
            }
        }
    )
    tools = await client.get_tools()
    print("Loaded MCP tools:", [t.name for t in tools])

    search_tool = next(t for t in tools if "search_jobs_across_companies" in t.name)
    result = await search_tool.ainvoke(
        {
            "targets": ["greenhouse:stripe", "ashby:linear"],
            "query": "engineer",
            "remoteOnly": True,
            "maxJobsPerCompany": 5,
        }
    )
    print(result)


if __name__ == "__main__":
    asyncio.run(main())
