
import { cn } from "@/lib/utils";
import { Loader2 } from "lucide-react";
import React from "react";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: "primary" | "secondary" | "ghost" | "outline" | "glow";
    size?: "sm" | "md" | "lg" | "icon";
    isLoading?: boolean;
    icon?: React.ReactNode;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
    ({ className, variant = "primary", size = "md", isLoading, icon, children, ...props }, ref) => {
        const variants = {
            primary: "bg-white text-black hover:bg-gray-200 border-transparent",
            secondary: "bg-white/10 text-white hover:bg-white/20 border-transparent backdrop-blur-sm",
            ghost: "bg-transparent text-text-muted hover:text-white hover:bg-white/5 border-transparent",
            outline: "bg-transparent text-white border-white/20 hover:border-white/40 hover:bg-white/5",
            glow: "bg-accent/10 text-accent border-accent/20 shadow-[0_0_20px_rgba(212,255,0,0.1)] hover:shadow-[0_0_30px_rgba(212,255,0,0.2)] hover:bg-accent/20 hover:border-accent/40",
        };

        const sizes = {
            sm: "h-8 px-3 text-xs",
            md: "h-10 px-4 text-sm",
            lg: "h-12 px-6 text-base",
            icon: "h-10 w-10 p-2",
        };

        return (
            <button
                ref={ref}
                className={cn(
                    "inline-flex items-center justify-center gap-2 rounded-lg border font-medium transition-all duration-300 disabled:opacity-50 disabled:pointer-events-none active:scale-95",
                    variants[variant],
                    sizes[size],
                    className
                )}
                disabled={isLoading || props.disabled}
                {...props}
            >
                {isLoading ? <Loader2 className="animate-spin" size={16} /> : icon}
                {children}
            </button>
        );
    }
);
Button.displayName = "Button";
