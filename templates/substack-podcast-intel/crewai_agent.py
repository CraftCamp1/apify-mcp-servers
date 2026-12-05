"""
Connect CrewAI to Substack Scraper & Apple Podcasts MCP ($0 start, Pay-Per-Event).

Install:
    pip install crewai "crewai-tools[mcp]"

Run:
    export APIFY_TOKEN="apify_api_..."
    export OPENAI_API_KEY="sk-..."
    python templates/substack-podcast-intel/crewai_agent.py
"""
import os
from crewai import Agent, Crew, Task
from crewai_tools import MCPServerAdapter


def main() -> None:
    token = os.environ["APIFY_TOKEN"]
    server_params = {
        "url": "https://mcp.apify.com/?tools=salmon_chaparral/substack-podcast-intel",
        "transport": "streamable-http",
        "headers": {"Authorization": f"Bearer {token}"},
    }

    with MCPServerAdapter(server_params) as mcp_tools:
        print("Loaded MCP tools:", [t.name for t in mcp_tools])
        analyst = Agent(
            role='Creator & Podcast Outreach Researcher',
            goal='Extract Substack newsletters and posts plus Apple Podcasts charts, RSS episodes, and verified host contact emails.',
            backstory="Uses live hosted Apify MCP tools with zero headless-browser setup.",
            tools=mcp_tools,
            verbose=True,
        )
        task = Task(
            description="Search US Apple Podcasts for 5 'AI founders' shows and return show names, verified RSS host emails, and latest 2 episodes each.",
            expected_output="Concise structured JSON/Markdown summary with exact live values.",
            agent=analyst,
        )
        result = Crew(agents=[analyst], tasks=[task]).kickoff()
        print(result)


if __name__ == "__main__":
    main()
