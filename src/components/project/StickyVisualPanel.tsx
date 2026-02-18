"use client";

import { CaseStudy } from "@/data/projects";
import { cn } from "@/lib/utils";
import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import { AgentFlowDiagram } from "./AgentFlowDiagram";
import { CodeBlock } from "@/components/ui/CodeBlock";

interface StickyVisualPanelProps {
    project: CaseStudy;
    activeSection: string;
}

export function StickyVisualPanel({
    project,
    activeSection,
}: StickyVisualPanelProps) {
    const showDiagram =
        activeSection === "architecture" && project.architecture.diagram;
    const showCode = activeSection === "code";

    return (
        <div className="relative h-full w-full bg-[#0D0D0F]">
            <AnimatePresence mode="wait">
                {showDiagram ? (
                    <motion.div
                        key="diagram"
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.95 }}
                        transition={{ duration: 0.4 }}
                        className="absolute inset-0 flex items-center justify-center p-8"
                    >
                        <div className="w-full max-w-2xl">
                            <div className="mb-4 text-center font-mono text-sm text-accent">
                // LIVE ARCHITECTURE STATE
                            </div>
                            <AgentFlowDiagram chart={project.architecture.diagram!} />
                        </div>
                    </motion.div>
                ) : showCode ? (
                    <motion.div
                        key="code"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        transition={{ duration: 0.4 }}
                        className="absolute inset-0 flex items-center justify-center p-8 overflow-y-auto"
                    >
                        <div className="w-full max-w-2xl">
                            <CodeBlock
                                code={project.codeHighlight.snippet}
                                language={project.codeHighlight.language}
                                filename={project.codeHighlight.filename}
                                className="max-h-[80vh] shadow-2xl shadow-accent/5"
                            />
                        </div>
                    </motion.div>
                ) : (
                    <motion.div
                        key="image"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.6 }}
                        className="relative h-full w-full"
                    >
                        <Image
                            src={project.heroImage}
                            alt={project.title}
                            fill
                            className="object-cover opacity-60 mix-blend-overlay"
                            priority
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-bg-base via-transparent to-transparent" />

                        {/* Overlay Text for context */}
                        <div className="absolute bottom-12 left-12 right-12">
                            <h2 className="text-3xl font-bold text-white/90 drop-shadow-lg">
                                {activeSection === "challenge" && project.challenge.headline}
                                {activeSection === "outcome" && "Business Impact"}
                                {activeSection === "tech" && "Technology Stack"}
                                {activeSection === "architecture" && !project.architecture.diagram && project.architecture.headline}
                            </h2>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}
