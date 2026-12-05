"""
Connect CrewAI to SEC EDGAR Filings Scraper MCP ($0 start, Pay-Per-Event).

Install:
    pip install crewai "crewai-tools[mcp]"

Run:
    export APIFY_TOKEN="apify_api_..."
    export OPENAI_API_KEY="sk-..."
    python templates/sec-edgar-10k-8k-filings-mcp/crewai_agent.py
"""
import os
from crewai import Agent, Crew, Task
from crewai_tools import MCPServerAdapter


def main() -> None:
    token = os.environ["APIFY_TOKEN"]
    server_params = {
        "url": "https://mcp.apify.com/?tools=salmon_chaparral/sec-edgar-filings-mcp",
        "transport": "streamable-http",
        "headers": {"Authorization": f"Bearer {token}"},
    }

    with MCPServerAdapter(server_params) as mcp_tools:
        print("Loaded MCP tools:", [t.name for t in mcp_tools])
        analyst = Agent(
            role='SEC Filings & Financial Analyst',
            goal='Extract SEC EDGAR 10-K/10-Q/8-K filings, normalized XBRL US-GAAP financials, Form 4 insider trades, and Form D startup funding leads.',
            backstory="Uses live hosted Apify MCP tools with zero headless-browser setup.",
            tools=mcp_tools,
            verbose=True,
        )
        task = Task(
            description='Fetch the 5 latest AAPL 10-K and 8-K filings from SEC EDGAR and summarize filing dates, forms, and official EDGAR document URLs.',
            expected_output="Concise structured JSON/Markdown summary with exact live values.",
            agent=analyst,
        )
        result = Crew(agents=[analyst], tasks=[task]).kickoff()
        print(result)


if __name__ == "__main__":
    main()
