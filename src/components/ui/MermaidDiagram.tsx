"use client";

import mermaid from "mermaid";
import { useEffect, useRef, useState } from "react";

mermaid.initialize({
    startOnLoad: false,
    theme: "dark",
    securityLevel: "loose",
    fontFamily: "ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, 'Liberation Mono', 'Courier New', monospace",
    themeVariables: {
        primaryColor: "#B6F214", // Accent color
        primaryTextColor: "#FAFAFA",
        primaryBorderColor: "#B6F214",
        lineColor: "#A1A1AA",
        secondaryColor: "#1a1a1a",
        tertiaryColor: "#09090b",
    },
});

export function MermaidDiagram({ chart, className }: { chart: string; className?: string }) {
    const ref = useRef<HTMLDivElement>(null);
    const [svg, setSvg] = useState<string>("");
    const [error, setError] = useState<boolean>(false);

    useEffect(() => {
        const renderChart = async () => {
            if (!chart) return;
            try {
                const id = `mermaid-${Math.random().toString(36).substr(2, 9)}`;
                const { svg } = await mermaid.render(id, chart);
                setSvg(svg);
                setError(false);
            } catch (err) {
                console.error("Mermaid rendering error:", err);
                setError(true);
            }
        };

        renderChart();
    }, [chart]);

    if (error) {
        return (
            <div className={`p-4 border border-red-500/20 bg-red-500/10 text-red-400 text-sm font-mono rounded ${className}`}>
                Failed to render diagram.
                <pre className="mt-2 text-xs opacity-50 overflow-x-auto">{chart}</pre>
            </div>
        );
    }

    return (
        <div
            ref={ref}
            className={`mermaid-diagram flex justify-center p-4 bg-black/40 rounded-lg border border-white/5 ${className}`}
            dangerouslySetInnerHTML={{ __html: svg }}
        />
    );
}
