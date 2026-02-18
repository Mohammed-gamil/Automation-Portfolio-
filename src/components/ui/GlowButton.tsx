"use client";

import { cn } from "@/lib/utils";
import { motion, HTMLMotionProps } from "framer-motion";

interface GlowButtonProps extends HTMLMotionProps<"button"> {
    children: React.ReactNode;
    variant?: "primary" | "ghost";
}

export function GlowButton({
    children,
    className,
    variant = "primary",
    ...props
}: GlowButtonProps) {
    const isPrimary = variant === "primary";

    return (
        <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className={cn(
                "relative inline-flex items-center justify-center rounded-lg px-6 py-3 font-medium transition-all duration-300",
                "font-mono text-sm tracking-wide uppercase",
                isPrimary
                    ? "bg-accent text-black hover:bg-accent-dim hover:shadow-glow-md"
                    : "bg-surface/50 text-accent border border-accent/20 hover:bg-surface hover:border-accent/50",
                className
            )}
            {...props}
        >
            <span className="relative z-10 flex items-center gap-2">{children}</span>
            {isPrimary && (
                <div className="absolute inset-0 -z-10 rounded-lg bg-accent/20 blur-xl opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
            )}
        </motion.button>
    );
}
