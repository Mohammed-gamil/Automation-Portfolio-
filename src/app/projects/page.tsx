"use client";

import { Card } from "@/components/ui/Card";
import { Section } from "@/components/ui/Section";
import { Typography } from "@/components/ui/Typography";
import { projects } from "@/data/projects";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import Image from "next/image";

const container = {
    hidden: { opacity: 0 },
    show: {
        opacity: 1,
        transition: {
            staggerChildren: 0.1,
        },
    },
};

const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 },
};

export default function ProjectsPage() {
    return (
        <main className="min-h-screen pt-20 pb-40">
            <Section>
                <div className="mb-16">
                    <Typography variant="h1" className="mb-4">
                        Selected <span className="text-accent">Work</span>
                    </Typography>
                    <Typography variant="lead" className="max-w-2xl">
                        A collection of engineering challenges, from autonomous agents to distributed systems.
                    </Typography>
                </div>

                <motion.div
                    className="grid gap-8 md:grid-cols-2 lg:grid-cols-3"
                    variants={container}
                    initial="hidden"
                    animate="show"
                >
                    {projects.map((project) => (
                        <motion.div key={project.slug} variants={item}>
                            <Link href={`/projects/${project.slug}`}>
                                <Card className="group h-full overflow-hidden p-0 border-border-default hover:border-accent/50 transition-colors flex flex-col" hoverEffect={false}>
                                    {/* Image Container */}
                                    <div className="aspect-video bg-bg-surface w-full relative overflow-hidden">
                                        <Image
                                            src={project.heroImage}
                                            alt={project.title}
                                            fill
                                            priority
                                            className="object-cover transition-transform duration-500 group-hover:scale-105"
                                        />
                                        <div className="absolute inset-0 bg-gradient-to-t from-bg-base via-transparent to-transparent opacity-60 z-10" />
                                    </div>

                                    <div className="p-6 relative z-20 flex flex-col flex-grow">
                                        <div className="flex justify-between items-start mb-4">
                                            <div className="inline-flex items-center rounded-full border border-white/10 bg-white/5 px-2.5 py-0.5 text-xs font-semibold transition-colors text-text-subtle group-hover:text-accent group-hover:border-accent/20">
                                                {project.badge || "Engineering"}
                                            </div>
                                            <ArrowUpRight className="text-text-muted group-hover:text-accent group-hover:translate-x-1 group-hover:-translate-y-1 transition-all" size={20} />
                                        </div>

                                        <Typography variant="h3" className="mb-2 group-hover:text-accent transition-colors">
                                            {project.title}
                                        </Typography>

                                        <Typography variant="p" className="text-sm line-clamp-2 mb-6 text-text-muted">
                                            {project.tagline}
                                        </Typography>

                                        <div className="flex flex-wrap gap-2 mt-auto">
                                            {project.tags.slice(0, 3).map((tech) => (
                                                <span key={tech} className="text-xs text-text-subtle font-mono border border-white/5 px-1.5 py-0.5 rounded">
                                                    {tech}
                                                </span>
                                            ))}
                                            {project.tags.length > 3 && (
                                                <span className="text-xs text-text-subtle font-mono border border-white/5 px-1.5 py-0.5 rounded">
                                                    +{project.tags.length - 3}
                                                </span>
                                            )}
                                        </div>
                                    </div>
                                </Card>
                            </Link>
                        </motion.div>
                    ))}
                </motion.div>
            </Section>
        </main>
    );
}
