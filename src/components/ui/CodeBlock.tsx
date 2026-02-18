"use client";

import { cn } from "@/lib/utils";
import { useState } from "react";
import { PrismAsyncLight as SyntaxHighlighter } from "react-syntax-highlighter";
import { atomDark } from "react-syntax-highlighter/dist/esm/styles/prism";
import { Check, Copy, FileCode } from "lucide-react";

// Custom theme override
const customTheme = {
    ...atomDark,
    'code[class*="language-"]': {
        ...atomDark['code[class*="language-"]'],
        background: "#0D0D0F",
        textShadow: "none",
        fontFamily: "var(--font-jetbrains-mono)",
        fontSize: "13px",
    },
    'pre[class*="language-"]': {
        ...atomDark['pre[class*="language-"]'],
        background: "#0D0D0F",
        textShadow: "none",
        margin: 0,
        padding: "1.5rem",
        borderRadius: "0 0 0.5rem 0.5rem",
    },
    // Keyword color override
    keyword: { color: "#B6F214" },
    function: { color: "#FAFAFA" },
    string: { color: "#A1A1AA" },
};

interface CodeBlockProps {
    code: string;
    language: string;
    filename?: string;
    className?: string;
}

export function CodeBlock({
    code,
    language,
    filename = "snippet.ts",
    className,
}: CodeBlockProps) {
    const [copied, setCopied] = useState(false);

    const copyToClipboard = () => {
        navigator.clipboard.writeText(code);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    return (
        <div
            className={cn(
                "group relative overflow-hidden rounded-lg border border-border-default bg-[#0D0D0F]",
                className
            )}
        >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-white/5 bg-surface/50 px-4 py-2">
                <div className="flex items-center gap-2 text-xs text-text-muted">
                    <FileCode size={14} className="text-accent" />
                    <span className="font-mono">{filename}</span>
                </div>
                <button
                    onClick={copyToClipboard}
                    className="rounded p-1.5 text-text-muted hover:bg-white/5 hover:text-white transition-colors"
                    aria-label="Copy code"
                >
                    {copied ? (
                        <Check size={14} className="text-accent" />
                    ) : (
                        <Copy size={14} />
                    )}
                </button>
            </div>

            {/* Code */}
            <div className="relative overflow-x-auto">
                <SyntaxHighlighter
                    language={language}
                    style={customTheme}
                    showLineNumbers
                    customStyle={{
                        background: "transparent",
                        padding: "1.5rem",
                        margin: 0,
                    }}
                    lineNumberStyle={{
                        minWidth: "2.5em",
                        paddingRight: "1em",
                        color: "#52525B",
                        textAlign: "right",
                    }}
                >
                    {code}
                </SyntaxHighlighter>
            </div>
        </div>
    );
}
