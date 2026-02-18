import { cn } from "@/lib/utils";

interface SectionLabelProps {
    number: string;
    title: string;
    className?: string;
}

export function SectionLabel({ number, title, className }: SectionLabelProps) {
    return (
        <div
            className={cn(
                "flex items-center gap-4 text-sm font-mono tracking-widest text-text-subtle",
                className
            )}
        >
            <span className="text-accent">// {number}</span>
            <span className="h-px w-12 bg-border-default" />
            <span className="uppercase text-text-muted">{title}</span>
        </div>
    );
}
