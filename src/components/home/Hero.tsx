"use client";

import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { MatrixRain } from "@/components/ui/MatrixRain";
import { Typography } from "@/components/ui/Typography";
import { projects } from "@/data/projects";
import { cn } from "@/lib/utils";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowUpRight, Code2, Globe, Sparkles } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";

const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] as const } },
};

export function Hero() {
    const containerRef = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({ target: containerRef, offset: ["start start", "end start"] });
    const y = useTransform(scrollYProgress, [0, 1], [0, 100]);

    return (
        <section ref={containerRef} className="min-h-screen py-20 px-4 relative overflow-hidden">
            {/* Background Noise & Matrix Rain */}
            <div className="fixed inset-0 bg-[url('/noise.png')] opacity-5 pointer-events-none z-0 mix-blend-overlay"></div>
            <MatrixRain />

            <motion.div
                className="container max-w-7xl mx-auto relative z-10"
                initial="hidden"
                animate="visible"
                variants={{
                    visible: { transition: { staggerChildren: 0.1 } }
                }}
            >
                {/* 1. Massive Typography Header */}
                <motion.div variants={itemVariants} className="mb-24 pt-10 text-center md:text-left">
                    <div className="overflow-hidden mb-2">
                        <motion.div initial={{ y: "100%" }} animate={{ y: 0 }} transition={{ duration: 0.8, ease: "circOut" }}>
                            <h1 className="text-[10vw] leading-[0.8] font-bold tracking-tighter text-white/50 font-display uppercase">
                                Automation
                            </h1>
                        </motion.div>
                    </div>
                    <div className="overflow-hidden">
                        <motion.div initial={{ y: "100%" }} animate={{ y: 0 }} transition={{ duration: 0.8, delay: 0.1, ease: "circOut" }}>
                            <h1 className="text-[10vw] leading-[0.8] font-bold tracking-tighter text-white font-display uppercase">
                                Architects<span className="text-accent">.</span>
                            </h1>
                        </motion.div>
                    </div>
                    <motion.div variants={itemVariants} className="mt-8 flex flex-col md:flex-row gap-6 items-center justify-between">
                        <Typography variant="lead" className="max-w-xl text-lg md:text-xl text-text-muted">
                            We build autonomous agents and resilient pipelines that reclaim your time. No fluff. Just engineering that works.
                        </Typography>
                        <div className="flex gap-4">
                            <div className="flex items-center gap-2 text-sm font-mono text-accent bg-accent/5 px-4 py-2 rounded-full border border-accent/10">
                                <span className="relative flex h-2 w-2">
                                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75"></span>
                                    <span className="relative inline-flex rounded-full h-2 w-2 bg-accent"></span>
                                </span>
                                Available for new systems
                            </div>
                        </div>
                    </motion.div>
                </motion.div>

                {/* 2. Project Bento Grid */}
                <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6 auto-rows-[minmax(300px,auto)]">

                    {/* Tech Stack / Philosophy Block (Small) */}
                    <motion.div variants={itemVariants} className="md:col-span-1 md:row-span-1">
                        <Card className="h-full bg-bg-surface/50 border-white/5 flex flex-col justify-between p-6 group hover:border-accent/20 transition-colors">
                            <div>
                                <Code2 className="text-text-subtle mb-4 group-hover:text-accent transition-colors" />
                                <Typography variant="h4" className="mb-2">Stack</Typography>
                                <div className="flex flex-wrap gap-2">
                                    {['Python', 'LangChain', 'Next.js', 'MCP'].map(tech => (
                                        <span key={tech} className="text-xs font-mono text-text-muted border border-white/10 px-2 py-1 rounded">{tech}</span>
                                    ))}
                                </div>
                            </div>
                        </Card>
                    </motion.div>

                    {/* Projects Loop */}
                    {projects.map((project, i) => {
                        // Determine Grid Span based on bentoSize
                        const spanClass = {
                            large: "md:col-span-2 lg:col-span-2 md:row-span-2",
                            medium: "md:col-span-2 lg:col-span-2 md:row-span-1",
                            small: "md:col-span-1 md:row-span-1"
                        }[project.bentoSize || "small"];

                        return (
                            <motion.div
                                key={project.slug}
                                variants={itemVariants}
                                className={cn(spanClass, "group")}
                            >
                                <Link href={`/projects/${project.slug}`} className="block h-full">
                                    <Card className="h-full p-0 overflow-hidden border-white/5 relative bg-bg-elevated hover:border-accent/30 transition-all duration-500" hoverEffect={false}>
                                        {/* Background Image */}
                                        <div className="absolute inset-0 z-0">
                                            <Image
                                                src={project.heroImage}
                                                alt={project.title}
                                                fill
                                                className="object-cover transition-transform duration-700 group-hover:scale-105 opacity-60 group-hover:opacity-40"
                                            />
                                        </div>

                                        {/* Overlay */}
                                        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-transparent z-10" />

                                        {/* Content */}
                                        <div className="relative z-20 h-full flex flex-col justify-end p-6 md:p-8">
                                            <div className="mb-auto flex justify-end">
                                                <div className="h-10 w-10 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center text-white opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 transition-all duration-300">
                                                    <ArrowUpRight size={20} />
                                                </div>
                                            </div>

                                            <div>
                                                <div className="flex items-center gap-2 mb-3">
                                                    <span className="text-xs font-bold text-accent tracking-widest uppercase">{project.badge}</span>
                                                    <span className="h-px w-8 bg-accent/50" />
                                                </div>
                                                <Typography variant={project.bentoSize === 'large' ? 'h2' : 'h3'} className="text-white mb-2 group-hover:text-accent transition-colors">
                                                    {project.title}
                                                </Typography>
                                                {project.bentoSize !== 'small' && (
                                                    <Typography variant="p" className="text-text-muted line-clamp-2 max-w-lg text-sm md:text-base">
                                                        {project.tagline}
                                                    </Typography>
                                                )}
                                            </div>
                                        </div>
                                    </Card>
                                </Link>
                            </motion.div>
                        );
                    })}

                    {/* Contact / CTA Block (Small) */}
                    <motion.div variants={itemVariants} className="md:col-span-1 md:row-span-1">
                        <Link href="mailto:hello@example.com" className="block h-full">
                            <Card className="h-full bg-accent text-black flex flex-col items-center justify-center text-center p-6 hover:bg-accent/90 transition-colors">
                                <Sparkles className="mb-4 h-8 w-8" />
                                <Typography variant="h4" className="text-black font-bold mb-1">Start a Project</Typography>
                                <Typography variant="small" className="text-black/70">Let's automate the impossible.</Typography>
                            </Card>
                        </Link>
                    </motion.div>

                </div>
            </motion.div>
        </section>
    );
}
