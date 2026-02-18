import { CaseStudy } from "./types";

export const weddingPlanner: CaseStudy = {
    slug: "wedding-planner",
    title: "Elite Wedding Architect Agent",
    tagline: "Two-phase multi-agent planning: collect four pillars, then build the entire vision autonomously.",
    tags: ["Multi-Agent", "MCP", "InjectedState", "LangChain"],
    badge: "Autonomous Planning",
    bentoSize: "small",
    heroImage: "/screenshots/wedding-planner.png",
    challenge: {
        headline: "Stop Asking Questions — Start Building the Dream",
        body: "Wedding chatbots fail because they interrogate couples: 'What flowers do you like? What music? What menu?' The client wanted the opposite: an agent that asks for four facts (budget, location, date, guests), then makes every remaining decision itself — selecting the specific venue, designing the theme, booking travel logistics, and curating music playlists — using live data, not generic suggestions.",
    },
    architecture: {
        headline: "Two-Phase Agent with MCP Travel Booking and Persistent State",
        body: "The system uses a two-phase logic engine: Phase 1 collects the four planning pillars (budget, location, date, guests) via state-injected tools that persist data across turns using LangGraph's MemorySaver. Phase 2 triggers autonomous execution — a Travel Agent connects to Kiwi.com's live booking API via MCP's `streamable_http` transport, a `music_agent` uses `YouTubeSearchTool` for playlists, and `search_web` via Tavily discovers real local venues. The system prompt enforces the phase boundary — the agent is explicitly prohibited from asking about flowers, music, or menu until Phase 2 is active.",
        diagram: `graph TD
  A([Client Turn]) --> B[check_essentials tool]
  B -->|Missing pillars| C[Collect: budget / location\ndate / guests via InjectedState tools]
  C --> A
  B -->|All 4 present| D[Phase 2: Architecture]
  D --> E[travel_agent\nKiwi MCP streamable_http]
  D --> F[music_agent\nYouTubeSearchTool]
  D --> G[search_web\nTavily venue search]
  E --> H([Complete Wedding Blueprint])
  F --> H
  G --> H

  classDef neon fill:#1a1a1a,stroke:#B6F214,color:#FAFAFA,stroke-width:2px
  classDef dim fill:#09090b,stroke:#3F3F46,color:#A1A1AA,stroke-width:1px

  class B,D neon
  class A,C,E,F,G,H dim`,
    },
    codeHighlight: {
        filename: "weeding_planner.py",
        language: "python",
        caption: "InjectedState tools mutate the TypedDict state directly — no return value needed for persistence. check_essentials drives the phase transition by inspecting the same shared state.",
        snippet: `@tool
def update_budget(
    budget: int,
    state: Annotated[dict, InjectedState]
) -> str:
    """Update the wedding budget. Call when the user provides budget info."""
    state['budget'] = budget
    return f"Budget updated to \${budget:,}"

@tool
def check_essentials(
    state: Annotated[dict, InjectedState]
) -> str:
    """Check what essential information is still missing."""
    pillars = ['budget', 'location', 'date', 'number_of_guests']
    missing = [k for k in pillars if state.get(k) is None]
    if missing:
        return f"Missing essentials: {', '.join(missing)}"
    return "All essential information collected!"

# MCP connection for live travel booking
client_booking = MultiServerMCPClient({
    "travel_booking": {
        "transport": "streamable_http",
        "url": "https://mcp.kiwi.com"
    }
})
booking_tools = await client_booking.get_tools()`,
    },
    keyTech: [
        { name: "MCP (Kiwi.com)", reason: "Live flight and hotel booking via streamable_http transport — real prices, not mock data." },
        { name: "LangChain InjectedState", reason: "Tools mutate the TypedDict agent state directly, enabling cross-turn memory without an external database." },
        { name: "MemorySaver", reason: "Thread-keyed checkpointer persists the full conversation state, enabling users to continue planning across sessions." },
    ],
    outcome: "Collapsed a 2-week manual planning process into a 10-minute autonomous session. The multi-agent system successfully booked live travel and curated vendors for 50+ test scenarios, demonstrating how complex logistics can be fully automated via MCP standards.",
};
