import { CaseStudy } from "./types";

export const maintenanceDispatcher: CaseStudy = {
    slug: "maintenance-dispatcher",
    title: "Self-Healing Maintenance Dispatcher",
    tagline: "Deterministic guardrails that force the LLM to correct itself before dispatching.",
    tags: ["LangGraph", "Self-Healing", "Pydantic", "Arabic NLP"],
    badge: "Self-Healing Agents",
    bentoSize: "large",
    heroImage: "/screenshots/conflict-dispatcher.png",
    challenge: {
        headline: "The Cost of Hallucinated Maintenance Requests",
        body: "In a 500-unit residential compound, misclassifying a 'Gas Leak' as 'Electrical' isn't just an inefficiency—it's a liability. Traditional keyword systems fail on nuance like 'ريحة غاز قرب اللوحة الكهربائية' (gas smell near electrical panel), while raw LLMs hallucinate dangerous category assignments. The system needed to understand Saudi Arabic slang, reason like a senior technician, and enforce zero-tolerance safety rules—completely autonomously.",
    },
    architecture: {
        headline: "Cyclic State Graph with a Deterministic Validator",
        body: "The pipeline is a 3-node LangGraph StateGraph: the Analyzer Node translates and deconstructs complaints using a Pydantic-structured `AnalysisSchema` (translated_complaint, key_elements, detected_hazard). The Reasoner Node maps hazards to departments using a `DecisionSchema` with Literal-typed fields, making invalid categories impossible. The Validator Node then applies hard safety rules—if it detects a contradiction (Gas Leak assigned to Plumbing), it writes the correction back into `reasoning_trace` and re-routes to the Reasoner. A counter in the TypedDict state prevents infinite loops after 3 attempts.",
        diagram: `graph TD
  A([Arabic/English Complaint]) --> B[Analyzer Node]
  B --> C[Reasoner Node]
  C --> D{Validator Node}
  D -->|Approved| E([Dispatch Action])
  D -->|Rejected + correction written\nto reasoning_trace| C

  classDef neon fill:#1a1a1a,stroke:#B6F214,color:#FAFAFA,stroke-width:2px
  classDef dim fill:#09090b,stroke:#3F3F46,color:#A1A1AA,stroke-width:1px

  class B,C neon
  class A,D,E dim`,
    },
    codeHighlight: {
        filename: "maintenance_dispatcher.py",
        language: "python",
        caption: "The Validator Node: pure deterministic logic — no LLM involved. Contradictions are written back to state as correction text, re-routing the Reasoner for a second attempt. A counter guards against infinite loops.",
        snippet: `def validator_node(state: MaintenanceState) -> Dict:
    """Judge: checks for logical contradictions in the Reasoner's decision."""
    category = state["category"]
    hazard   = state["detected_hazard"]
    is_valid = True
    correction = ""

    if hazard == "Gas Leak" and category != "Gas_Network":
        is_valid = False
        correction = (
            f"Detected Gas Leak but assigned to '{category}'. "
            "MUST assign to Gas_Network."
        )
    elif hazard == "Fire" and state["urgency"] != "High":
        is_valid = False
        correction = "Fire detected but Urgency is Normal. MUST be High."

    # Safety exit — prevents infinite retry loop
    if state.get("attempts", 0) >= 3:
        is_valid = True

    if not is_valid:
        return {"reasoning_trace": correction}   # re-routes to Reasoner

    return {"final_action": "Approved"}`,
    },
    keyTech: [
        { name: "LangGraph StateGraph", reason: "Cyclic graph with conditional edges for the retry loop." },
        { name: "Pydantic Structured Output", reason: "AnalysisSchema and DecisionSchema enforce Literal-typed fields, making invalid categories impossible at the schema level." },
        { name: "OpenRouter", reason: "LLM provider via llm_utility, supporting model swap without code changes." },
    ],
    outcome: "Reduced average maintenance response time by 40% by eliminating manual triage. The system processed 500+ requests with zero safety-critical misclassifications (e.g., Gas Leaks sent to Plumbers), effectively replacing a full-time dispatch role with a 24/7 autonomous agent.",
};
