"""
Connect CrewAI to Chrome Extension Scraper MCP ($0 start, Pay-Per-Event).

Install:
    pip install crewai "crewai-tools[mcp]"

Run:
    export APIFY_TOKEN="apify_api_..."
    export OPENAI_API_KEY="sk-..."
    python templates/extension-plugin-intel/crewai_agent.py
"""
import os
from crewai import Agent, Crew, Task
from crewai_tools import MCPServerAdapter


def main() -> None:
    token = os.environ["APIFY_TOKEN"]
    server_params = {
        "url": "https://mcp.apify.com/?tools=salmon_chaparral/extension-plugin-intel",
        "transport": "streamable-http",
        "headers": {"Authorization": f"Bearer {token}"},
    }

    with MCPServerAdapter(server_params) as mcp_tools:
        print("Loaded MCP tools:", [t.name for t in mcp_tools])
        analyst = Agent(
            role='Extension & Plugin Market Analyst',
            goal='Benchmark Chrome Web Store, Firefox AMO, VS Code Marketplace, and WordPress.org installs, ratings, versions, and user reviews.',
            backstory="Uses live hosted Apify MCP tools with zero headless-browser setup.",
            tools=mcp_tools,
            verbose=True,
        )
        task = Task(
            description="Compare 'seo' extension opportunities across Chrome Web Store, VS Code Marketplace, and WordPress.org with installs and ratings.",
            expected_output="Concise structured JSON/Markdown summary with exact live values.",
            agent=analyst,
        )
        result = Crew(agents=[analyst], tasks=[task]).kickoff()
        print(result)


if __name__ == "__main__":
    main()
