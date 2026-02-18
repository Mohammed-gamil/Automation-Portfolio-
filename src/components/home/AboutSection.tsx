"use client";

import { GlassCard } from "@/components/ui/GlassCard";
import { Section } from "@/components/ui/Section";
import { Typography } from "@/components/ui/Typography";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

const axioms = [
    {
        icon: "🛡️",
        title: "Engineering Rigour",
        description:
            "We apply 'failure mode analysis' to AI. Our agents are designed with redundancy, fallback loops, and deterministic guardrails so they survive when the LLM hallucinates.",
    },
    {
        icon: "⚛️",
        title: "First Principles",
        description:
            "Physics teaches us to dismantle problems to their fundamental truths. We don't just glue APIs together; we deconstruct the business problem to build the minimal effective architecture.",
    },
    {
        icon: "🎯",
        title: "Product Mindset",
        description:
            "Code is a liability; outcomes are assets. With CPO-level experience, we prioritize user value and business metrics over technical novelty. Every line of code must fight for its existence.",
    },
];

export function AboutSection() {
    const containerRef = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start end", "end start"],
    });

    const y = useTransform(scrollYProgress, [0, 1], [100, -100]);

    return (
        <Section id="about" className="overflow-hidden">
            <div ref={containerRef} className="grid md:grid-cols-2 gap-12 items-center relative">
                {/* Left: Narrative */}
                <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                >
                    <Typography variant="small" accent className="mb-4 uppercase tracking-widest">
                        The Philosophy
                    </Typography>
                    <Typography variant="h2" className="mb-6">
                        More than just code.<br />
                        <span className="text-text-muted">We build systems that think.</span>
                    </Typography>
                    <Typography variant="lead" className="mb-6">
                        In an era of auto-generated code and fragile demos, we stand for engineering craftsmanship. We don't just build apps; we architect resilient systems that scale with your business.
                    </Typography>
                    <Typography variant="p">
                        Our approach bridges the gap between chaotic experimentation and production-grade reliability. By treating AI agents with the same rigour as distributed systems, we create software that is not only intelligent but also trustworthy.
                    </Typography>
                </motion.div>

                {/* Right: Axioms (Scroll Parallax) */}
                <motion.div style={{ y }} className="space-y-6">
                    {axioms.map((axiom, i) => (
                        <motion.div
                            key={axiom.title}
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.1, duration: 0.5 }}
                        >
                            <GlassCard className="p-6 border-l-4 border-l-accent/50">
                                <div className="flex items-start gap-4">
                                    <span className="text-3xl">{axiom.icon}</span>
                                    <div>
                                        <Typography variant="h4" className="mb-2 text-white">
                                            {axiom.title}
                                        </Typography>
                                        <Typography variant="small" className="text-text-muted leading-relaxed">
                                            {axiom.description}
                                        </Typography>
                                    </div>
                                </div>
                            </GlassCard>
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </Section>
    );
}
