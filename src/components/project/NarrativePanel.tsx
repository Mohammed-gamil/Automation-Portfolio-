"use client";

import { CaseStudy } from "@/data/projects";
import { cn } from "@/lib/utils";
import { motion, useInView } from "framer-motion";
import { useEffect, useRef } from "react";
import { TechStack } from "./TechStack";
import { SectionLabel } from "@/components/ui/SectionLabel";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

interface NarrativePanelProps {
    project: CaseStudy;
    activeSection: string;
    onSectionChange: (section: string) => void;
}

export function NarrativePanel({
    project,
    activeSection,
    onSectionChange,
}: NarrativePanelProps) {
    return (
        <div className="relative px-6 py-24 md:px-12 lg:px-24">
            <Link href="/" className="mb-12 inline-flex items-center gap-2 text-sm text-text-muted hover:text-accent transition-colors">
                <ArrowLeft size={16} /> Back to Projects
            </Link>

            <div className="mb-24">
                <h1 className="mb-6 font-display text-4xl font-bold text-text-primary md:text-5xl lg:text-6xl">
                    {project.title}
                </h1>
                <p className="text-xl text-text-muted">{project.tagline}</p>
                <div className="mt-6 flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                        <span key={tag} className="bg-white/5 px-3 py-1 text-sm text-text-subtle rounded-full border border-white/5">
                            {tag}
                        </span>
                    ))}
                </div>
            </div>

            <Section
                id="challenge"
                title="01 — The Challenge"
                onInView={() => onSectionChange("challenge")}
            >
                <h2 className="mb-6 text-3xl font-bold text-text-primary">
                    {project.challenge.headline}
                </h2>
                <p className="text-lg leading-relaxed text-text-muted">
                    {project.challenge.body}
                </p>
            </Section>

            <Section
                id="architecture"
                title="02 — Architecture"
                onInView={() => onSectionChange("architecture")}
            >
                <h2 className="mb-6 text-3xl font-bold text-text-primary">
                    {project.architecture.headline}
                </h2>
                <p className="text-lg leading-relaxed text-text-muted">
                    {project.architecture.body}
                </p>
            </Section>

            <Section
                id="code"
                title="03 — Code Logic"
                onInView={() => onSectionChange("code")}
            >
                <h2 className="mb-6 text-3xl font-bold text-text-primary">
                    The Smartest Function
                </h2>
                <p className="text-lg leading-relaxed text-text-muted mb-8">
                    {project.codeHighlight.caption}
                </p>
            </Section>

            <Section
                id="tech"
                title="04 — Stack"
                onInView={() => onSectionChange("tech")}
            >
                <TechStack tech={project.keyTech} />
            </Section>

            <Section
                id="outcome"
                title="05 — Outcome"
                onInView={() => onSectionChange("outcome")}
            >
                <div className="rounded-2xl border border-accent/20 bg-accent/5 p-8 backdrop-blur-sm">
                    <h2 className="mb-4 text-2xl font-bold text-accent">Business Impact</h2>
                    <p className="text-lg leading-relaxed text-text-primary">
                        {project.outcome}
                    </p>
                </div>
            </Section>
        </div>
    );
}

function Section({
    children,
    id,
    title,
    onInView,
}: {
    children: React.ReactNode;
    id: string;
    title: string;
    onInView: () => void;
}) {
    const ref = useRef(null);
    const isInView = useInView(ref, { margin: "-20% 0px -50% 0px" });

    useEffect(() => {
        if (isInView) {
            onInView();
        }
    }, [isInView, onInView]);

    return (
        <section ref={ref} id={id} className="mb-32 scroll-mt-24">
            <div className="sticky top-0 z-10 mb-8 bg-bg-base/90 py-4 backdrop-blur-md">
                <SectionLabel number={title.split(" — ")[0]} title={title.split(" — ")[1]} />
            </div>
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6 }}
            >
                {children}
            </motion.div>
        </section>
    );
}
