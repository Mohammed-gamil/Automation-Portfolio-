import { cn } from "@/lib/utils";

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
    variant?: "default" | "glass" | "outline";
    hoverEffect?: boolean;
}

export function Card({
    variant = "glass",
    hoverEffect = true,
    className,
    children,
    ...props
}: CardProps) {
    const variants = {
        default: "bg-bg-surface border border-border-default",
        glass: "glass-card",
        outline: "border border-border-default bg-transparent",
    };

    return (
        <div
            className={cn(
                "rounded-2xl p-6 transition-all duration-300",
                variants[variant],
                hoverEffect && "hover:border-accent/30 hover:shadow-lg hover:shadow-accent/5",
                className
            )}
            {...props}
        >
            {children}
        </div>
    );
}
