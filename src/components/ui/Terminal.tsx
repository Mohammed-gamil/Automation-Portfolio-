"use client";

import { cn } from "@/lib/utils";
import { useEffect, useState } from "react";

interface TerminalProps {
    commands: string[];
    className?: string;
}

export function Terminal({ commands, className }: TerminalProps) {
    const [lines, setLines] = useState<string[]>([]);
    const [currentCommandIndex, setCurrentCommandIndex] = useState(0);

    useEffect(() => {
        if (currentCommandIndex >= commands.length) return;

        const command = commands[currentCommandIndex];
        let charIndex = 0;

        const interval = setInterval(() => {
            if (charIndex <= command.length) {
                setLines((prev) => {
                    const newLines = [...prev];
                    if (newLines[currentCommandIndex]) {
                        newLines[currentCommandIndex] = command.slice(0, charIndex);
                    } else {
                        newLines.push(command.slice(0, charIndex));
                    }
                    return newLines;
                });
                charIndex++;
            } else {
                clearInterval(interval);
                setTimeout(() => {
                    setCurrentCommandIndex((prev) => prev + 1);
                }, 800);
            }
        }, 50);

        return () => clearInterval(interval);
    }, [currentCommandIndex, commands]);

    return (
        <div
            className={cn(
                "overflow-hidden rounded-lg border border-border-default bg-[#0D0D0F] font-mono text-sm shadow-xl",
                className
            )}
        >
            {/* Window Controls */}
            <div className="flex items-center gap-1.5 border-b border-white/5 bg-white/5 px-4 py-3">
                <div className="h-3 w-3 rounded-full bg-red-500/20" />
                <div className="h-3 w-3 rounded-full bg-yellow-500/20" />
                <div className="h-3 w-3 rounded-full bg-green-500/20" />
            </div>

            {/* Terminal Content */}
            <div className="p-4 space-y-2 text-text-muted">
                {lines.map((line, i) => (
                    <div key={i} className="flex gap-2">
                        <span className="text-accent select-none">$</span>
                        <span className="text-text-primary">{line}</span>
                    </div>
                ))}
                <div className="flex gap-2">
                    <span className="text-accent select-none">$</span>
                    <span className="animate-pulse bg-text-primary w-2 h-5 inline-block align-middle" />
                </div>
            </div>
        </div>
    );
}
