import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

function cn(...inputs: ClassValue[]) {
    return twMerge(clsx(inputs));
}

interface TypographyProps extends React.HTMLAttributes<HTMLElement> {
    variant?: "h1" | "h2" | "h3" | "h4" | "p" | "lead" | "small" | "mono";
    accent?: boolean;
    gradient?: boolean;
    as?: React.ElementType;
}

export function Typography({
    variant = "p",
    accent = false,
    gradient = false,
    className,
    children,
    as,
    ...props
}: TypographyProps) {
    const Component = as || (variant === "mono" || variant === "lead" || variant === "small" ? "p" : variant);

    const styles = {
        h1: "scroll-m-20 font-display text-4xl font-extrabold tracking-tight lg:text-5xl",
        h2: "scroll-m-20 font-display text-3xl font-bold tracking-tight first:mt-0",
        h3: "scroll-m-20 font-display text-2xl font-semibold tracking-tight",
        h4: "scroll-m-20 font-display text-xl font-semibold tracking-tight",
        p: "leading-7 text-text-muted [&:not(:first-child)]:mt-6 break-words",
        lead: "text-xl text-text-muted leading-relaxed",
        small: "text-sm font-medium leading-none text-text-subtle",
        mono: "font-mono text-sm text-accent-dim",
    };

    const gradientClass = gradient ? "bg-gradient-to-r from-white to-text-muted bg-clip-text text-transparent" : "";
    const accentClass = accent ? "text-accent" : "";

    return (
        <Component
            className={cn(
                styles[variant],
                gradientClass,
                accentClass,
                className
            )}
            {...props}
        >
            {children}
        </Component>
    );
}
