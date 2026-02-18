import { cn } from "@/lib/utils";

interface SectionProps extends React.HTMLAttributes<HTMLElement> {
    container?: boolean;
    fullscreen?: boolean;
}

export function Section({
    container = true,
    fullscreen = false,
    className,
    children,
    ...props
}: SectionProps) {
    return (
        <section
            className={cn(
                "relative py-16 md:py-24",
                fullscreen && "min-h-screen flex flex-col justify-center",
                className
            )}
            {...props}
        >
            {container ? (
                <div className="container mx-auto px-4 md:px-6">
                    {children}
                </div>
            ) : (
                children
            )}
        </section>
    );
}
