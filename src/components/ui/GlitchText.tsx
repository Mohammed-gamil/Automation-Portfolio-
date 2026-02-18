"use client";

import { cn } from "@/lib/utils";
import { useEffect, useState } from "react";

interface GlitchTextProps {
    text: string;
    className?: string;
    as?: React.ElementType;
}

export function GlitchText({
    text,
    className,
    as: Component = "span",
}: GlitchTextProps) {
    const [isGlitching, setIsGlitching] = useState(false);

    // Auto-glitch loop every 8 seconds
    useEffect(() => {
        const interval = setInterval(() => {
            triggerGlitch();
        }, 8000);

        return () => clearInterval(interval);
    }, []);

    const triggerGlitch = () => {
        setIsGlitching(true);
        setTimeout(() => setIsGlitching(false), 600);
    };

    return (
        <Component
            className={cn("glitch-wrapper", className)}
            onMouseEnter={triggerGlitch}
        >
            <span
                className={cn(
                    "relative block",
                    isGlitching ? "glitch-layer" : ""
                )}
                data-text={text}
            >
                {text}
            </span>
        </Component>
    );
}
