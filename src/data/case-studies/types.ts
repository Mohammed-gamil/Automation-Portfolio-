export interface CaseStudy {
    slug: string;
    title: string;
    tagline: string;
    tags: string[];
    badge: string;
    heroImage: string;
    challenge: {
        headline: string;
        body: string;
    };
    architecture: {
        headline: string;
        body: string;
        diagram?: string;
    };
    codeHighlight: {
        filename: string;
        language: string;
        caption: string;
        snippet: string;
    };
    keyTech: { name: string; reason: string }[];
    outcome: string;
    bentoSize: "large" | "medium" | "small";
}
