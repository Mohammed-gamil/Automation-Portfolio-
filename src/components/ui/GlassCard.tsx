import { cn } from "@/lib/utils";
import { HTMLMotionProps, motion } from "framer-motion";

interface GlassCardProps extends HTMLMotionProps<"div"> {
    children: React.ReactNode;
    className?: string;
}

export function GlassCard({ children, className, ...props }: GlassCardProps) {
    return (
        <motion.div
            className={cn(
                "glass-card bg-surface/60 backdrop-blur-md border border-white/5",
                "relative overflow-hidden transition-colors duration-300",
                className
            )}
            {...props}
        >
            {children}
            {/* Subtle shine effect on top border */}
            <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent opacity-50" />
        </motion.div>
    );
}
