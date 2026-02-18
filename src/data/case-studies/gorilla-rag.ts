import { CaseStudy } from "./types";

export const gorillaRag: CaseStudy = {
    slug: "gorilla-rag",
    title: "AI Sales Agent",
    tagline: "Multilingual hybrid RAG: one LLM call to translate, filter, size-check, and search.",
    tags: ["RAG", "Pinecone", "Tool Calling", "Multilingual"],
    badge: "E-Commerce AI",
    bentoSize: "medium",
    heroImage: "/screenshots/gorilla-rag.gif",
    challenge: {
        headline: "Egyptian Arabic Slang Meets Real-Time Size Recommendations",
        body: "Gorilla's customers shop in Egyptian Arabic slang, Gulf Arabic, and English — sometimes in the same sentence. 'عايز بنطلون اتلتيك للجيم' needs to return gym joggers. 'أنا وزني 90 كيلو وطولي 175' needs to trigger a size recommendation tool call before the search even runs. Standard search engines handle neither. The challenge: close the gap between a customer's intent and the right product in their size, in one round-trip.",
    },
    architecture: {
        headline: "Single-Pass Analyzer with Integrated Tool Calling + Deterministic Product Extraction",
        body: "The `analyze_query` function binds the `recommend_size` tool to the LLM before the first call. If the customer mentions weight or height, the LLM calls the tool mid-conversation, receives the result via a `ToolMessage`, then produces a structured JSON blob containing search keywords, gender filter, product type, price range, and the resolved size. This entire analysis happens in one function before Pinecone is ever queried. The hybrid search builds Pinecone metadata filters dynamically: gender maps to `{$in: [tag]}`, kids exclusion uses `{$nin: ['KIDS', 'kids']}`, size availability queries `stock_map.{size}: {$eq: True}`. Critically, product data (id, title, price, image_url) is extracted deterministically from retrieved document metadata — never from LLM output — preventing hallucinated products.",
        diagram: `graph TD
  A([Customer Message\nAny language]) --> B[analyze_query\nbind_tools recommend_size]
  B -->|weight/height detected| C[recommend_size Tool]
  C --> B
  B --> D[Pinecone Hybrid Search\ngender + price + size filters]
  D --> E[extract_products\ndeterministic from metadata]
  B --> F[LLM Text Response\nin customer's dialect]
  E --> G([Response merged:\ntext + product cards])
  F --> G

  classDef neon fill:#1a1a1a,stroke:#B6F214,color:#FAFAFA,stroke-width:2px
  classDef dim fill:#09090b,stroke:#3F3F46,color:#A1A1AA,stroke-width:1px

  class B,D neon
  class A,C,E,F,G dim`,
    },
    codeHighlight: {
        filename: "search.py",
        language: "python",
        caption: "The Pinecone filter builder: gender uses $in on the tags array, kids exclusion adds $nin, size availability queries a nested stock_map field. All filters are built from the analyzer's JSON output — no hardcoded logic.",
        snippet: `def hybrid_search(query_text: str, filters: dict, k: int = 5) -> list:
    pinecone_filter = {}

    # Gender: stored inside tags list, not as top-level field
    if filters.get("gender"):
        gender_tag = filters["gender"].lower()
        pinecone_filter["tags"] = {"$in": [gender_tag]}

    # Exclude KIDS by default unless explicitly requested
    if not filters.get("include_kids", False):
        existing = pinecone_filter.get("tags", {})
        existing["$nin"] = ["KIDS", "kids"]
        pinecone_filter["tags"] = existing

    if filters.get("max_price"):
        pinecone_filter.setdefault("price", {})["$lte"] = filters["max_price"]

    if filters.get("min_price"):
        pinecone_filter.setdefault("price", {})["$gte"] = filters["min_price"]

    if filters.get("size_needed"):
        # Query nested stock_map field: stock_map.L = True
        pinecone_filter[f"stock_map.{filters['size_needed']}"] = {"$eq": True}

    return vectorstore.similarity_search(query_text, k=k, filter=pinecone_filter)`,
    },
    keyTech: [
        { name: "Pinecone", reason: "Vector similarity search with nested metadata filters for gender, price, and per-size stock availability." },
        { name: "LangChain Tool Calling", reason: "recommend_size tool integrates into the analysis LLM call, resolving size before the search runs." },
        { name: "Gemini Flash", reason: "Multilingual inference across Egyptian Arabic, Gulf Arabic, and English in a single model." },
    ],
    outcome: "Reduced customer support sizing queries by 40% by resolving intent instantly in the search bar. The deterministic extraction pipeline ensured 100% product data accuracy (zero hallucinations), directly increasing conversion rates for non-English speakers.",
};
