"""
Connect CrewAI to Polymarket & Kalshi Prediction Market Scraper MCP ($0 start, Pay-Per-Event).

Install:
    pip install crewai "crewai-tools[mcp]"

Run:
    export APIFY_TOKEN="apify_api_..."
    export OPENAI_API_KEY="sk-..."
    python templates/polymarket-kalshi-prediction-markets-mcp/crewai_agent.py
"""
import os
from crewai import Agent, Crew, Task
from crewai_tools import MCPServerAdapter


def main() -> None:
    token = os.environ["APIFY_TOKEN"]
    server_params = {
        "url": "https://mcp.apify.com/?tools=salmon_chaparral/prediction-markets-mcp",
        "transport": "streamable-http",
        "headers": {"Authorization": f"Bearer {token}"},
    }

    with MCPServerAdapter(server_params) as mcp_tools:
        print("Loaded MCP tools:", [t.name for t in mcp_tools])
        analyst = Agent(
            role='Prediction Markets Quant Analyst',
            goal='Track live Polymarket, Kalshi, Manifold, and Metaculus odds, L2 orderbooks, and cross-venue arbitrage spreads.',
            backstory="Uses live hosted Apify MCP tools with zero headless-browser setup.",
            tools=mcp_tools,
            verbose=True,
        )
        task = Task(
            description="Compare live Polymarket vs Kalshi odds for 'Fed' markets and list top 5 matched markets with implied probabilities and spread basis points.",
            expected_output="Concise structured JSON/Markdown summary with exact live values.",
            agent=analyst,
        )
        result = Crew(agents=[analyst], tasks=[task]).kickoff()
        print(result)


if __name__ == "__main__":
    main()
