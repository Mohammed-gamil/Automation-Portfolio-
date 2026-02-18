"use client";

import { useEffect, useRef } from "react";
import mermaid from "mermaid";

interface AgentFlowDiagramProps {
    chart: string;
}

export function AgentFlowDiagram({ chart }: AgentFlowDiagramProps) {
    const ref = useRef<HTMLDivElement>(null);

    useEffect(() => {
        mermaid.initialize({
            startOnLoad: true,
            theme: "dark",
            securityLevel: "loose",
            fontFamily: "var(--font-jetbrains-mono)",
        });

        if (ref.current) {
            mermaid.contentLoaded();
        }
    }, []);

    useEffect(() => {
        if (ref.current) {
            ref.current.removeAttribute("data-processed");
            mermaid.run({
                nodes: [ref.current],
            });
        }
    }, [chart]);

    return (
        <div className="flex w-full justify-center overflow-hidden rounded-xl border border-white/10 bg-surface/50 p-8 backdrop-blur-sm">
            <div ref={ref} className="mermaid">
                {chart}
            </div>
        </div>
    );
}
