"""
Connect CrewAI to ATS Jobs Scraper & API — Greenhouse, Lever, Ashby & Workable MCP ($0 start, Pay-Per-Event).

Install:
    pip install crewai "crewai-tools[mcp]"

Run:
    export APIFY_TOKEN="apify_api_..."
    export OPENAI_API_KEY="sk-..."
    python templates/greenhouse-lever-ashby-ats-jobs/crewai_agent.py
"""
import os
from crewai import Agent, Crew, Task
from crewai_tools import MCPServerAdapter


def main() -> None:
    token = os.environ["APIFY_TOKEN"]
    server_params = {
        "url": "https://mcp.apify.com/?tools=salmon_chaparral/ats-career-jobs-mcp",
        "transport": "streamable-http",
        "headers": {"Authorization": f"Bearer {token}"},
    }

    with MCPServerAdapter(server_params) as mcp_tools:
        print("Loaded MCP tools:", [t.name for t in mcp_tools])
        analyst = Agent(
            role='Technical Recruiting Researcher',
            goal='Extract live remote engineering jobs across Greenhouse, Lever, Ashby, and Workable career boards.',
            backstory="Uses live hosted Apify MCP tools with zero headless-browser setup.",
            tools=mcp_tools,
            verbose=True,
        )
        task = Task(
            description='Search greenhouse:stripe and ashby:linear for up to 5 remote engineering roles and return title, location, salary, and apply URL.',
            expected_output="Concise structured JSON/Markdown summary with exact live values.",
            agent=analyst,
        )
        result = Crew(agents=[analyst], tasks=[task]).kickoff()
        print(result)


if __name__ == "__main__":
    main()
