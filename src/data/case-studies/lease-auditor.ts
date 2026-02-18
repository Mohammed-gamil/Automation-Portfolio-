import { CaseStudy } from "./types";

export const leaseAuditor: CaseStudy = {
    slug: "lease-auditor",
    title: "Resilient Lease Audit Pipeline",
    tagline: "Tool-augmented LLM extraction with a three-tier fallback that never stops.",
    tags: ["Tool Calling", "Graceful Degradation", "Pydantic", "Pandas"],
    badge: "Resilient Pipeline",
    bentoSize: "medium",
    heroImage: "/screenshots/lease-auditor.png",
    challenge: {
        headline: "Overnight Batch Processing That Survives API Outages",
        body: "Auditing hundreds of lease contracts overnight means hitting Gemini quota limits at 2 AM with no one watching. A single unhandled '429 RESOURCE_EXHAUSTED' exception would kill the entire batch. The client needed a system that could extract structured data — tenant name, rent, dates, clauses — and keep running no matter what happens to the AI providers.",
    },
    architecture: {
        headline: "Tool-Augmented Extraction with Three-Tier Cascade",
        body: "The core insight was treating regex as a tool, not a fallback. A `@tool`-decorated `regex_extract_lease` function runs during the LLM's tool-calling phase, giving the LLM a pre-extracted draft to verify and correct against the full document. This produces higher accuracy than either approach alone. The cascade then adds resiliency: Gemini Flash (primary, fast/cheap) → OpenRouter solar-pro (reliable backup) → pure regex (deterministic last resort). Each tier's output is tagged with `_engine: 'llm' | 'openrouter' | 'regex'` for auditability. A custom `_is_quota_error` inspector catches RESOURCE_EXHAUSTED, 429, and quota strings to distinguish retriable errors from real failures.",
    },
    codeHighlight: {
        filename: "lease_Auditor.py",
        language: "python",
        caption: "The three-tier cascade: quota errors trigger seamless provider switching. Only quota errors fall through — real exceptions like network failures are re-raised immediately. The `_engine` tag on each result enables post-run quality auditing.",
        snippet: `def _is_quota_error(e: Exception) -> bool:
    err = str(e)
    return "RESOURCE_EXHAUSTED" in err or "429" in err or "quota" in err.lower()

def process_single_file(file_path):
    text = load_document(file_path)

    # 1st attempt: Gemini Flash + regex tool (fast & cheap)
    try:
        return {**_run_extraction(_llm_with_tools, _structured_llm, text), "_engine": "llm"}
    except Exception as e:
        if not _is_quota_error(e): raise  # real errors bubble up

    # 2nd attempt: OpenRouter fallback (reliable backup)
    try:
        return {**_run_extraction(_fallback_llm_with_tools, _fallback_structured_llm, text), "_engine": "openrouter"}
    except Exception as e:
        if not _is_quota_error(e): raise

    # 3rd attempt: pure regex — deterministic, never fails
    raw = json.loads(regex_extract_lease.invoke({"text": text}))
    return {**raw, "_engine": "regex"}`,
    },
    keyTech: [
        { name: "LangChain Tool Calling", reason: "regex_extract_lease runs as a bound tool, giving the LLM a draft to verify — better than either regex or LLM alone." },
        { name: "Gemini Flash + OpenRouter", reason: "Two independent LLM providers guarantee continuity when one quota is exhausted." },
        { name: "Pandas + openpyxl", reason: "Results aggregated into Excel with engine column for quality review." },
    ],
    outcome: "Audited a backlog of 500+ lease contracts overnight, identifying critical renewal dates missed by humans. The resilient pipeline operated with 100% uptime despite API outages, saving an estimated 200+ paralegal hours in the first week alone.",
};
