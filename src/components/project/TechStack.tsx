import { CaseStudy } from "@/data/projects";
import { cn } from "@/lib/utils";

interface TechStackProps {
    tech: CaseStudy["keyTech"];
    className?: string;
}

export function TechStack({ tech, className }: TechStackProps) {
    return (
        <div className={cn("grid gap-4 sm:grid-cols-2", className)}>
            {tech.map((item) => (
                <div
                    key={item.name}
                    className="rounded-lg border border-white/5 bg-white/5 p-4 transition-colors hover:border-accent/20 hover:bg-white/10"
                >
                    <div className="mb-1 font-mono text-sm font-bold text-accent">
                        {item.name}
                    </div>
                    <div className="text-xs text-text-muted leading-relaxed">
                        {item.reason}
                    </div>
                </div>
            ))}
        </div>
    );
}
