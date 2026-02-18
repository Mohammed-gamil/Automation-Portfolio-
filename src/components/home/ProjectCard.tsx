"use client";

import { CaseStudy } from "@/data/projects";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

interface ProjectCardProps {
    project: CaseStudy;
    className?: string;
    priority?: boolean;
}

export function ProjectCard({
    project,
    className,
    priority = false,
}: ProjectCardProps) {
    return (
        <Link href={`/projects/${project.slug}`} className={cn("block h-full group", className)}>
            <motion.div
                className="relative h-full overflow-hidden rounded-2xl border border-white/10 bg-surface shadow-lg transition-colors group-hover:border-accent/50"
                whileHover={{ y: -4, scale: 1.01 }}
                transition={{ duration: 0.2, ease: "easeInOut" }}
            >
                {/* Image Background */}
                <div className="absolute inset-0 h-full w-full">
                    <Image
                        src={project.heroImage}
                        alt={project.title}
                        fill
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                        priority={priority}
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    />
                    {/* Gradient Overlay for text readability */}
                    <div className="absolute inset-0 bg-gradient-to-t from-bg-base via-bg-base/80 to-transparent opacity-90 transition-opacity duration-300 group-hover:opacity-80" />
                </div>

                {/* Content */}
                <div className="relative flex h-full flex-col justify-end p-6 md:p-8">
                    {/* Badge */}
                    <div className="mb-4">
                        <span className="inline-block rounded-full border border-accent/30 bg-accent/10 px-3 py-1 text-xs font-medium text-accent backdrop-blur-md">
                            {project.badge}
                        </span>
                    </div>

                    {/* Title & Tagline */}
                    <h3 className="mb-2 font-display text-2xl font-bold text-text-primary">
                        {project.title}
                    </h3>
                    <p className="mb-6 max-w-sm text-sm text-text-muted">
                        {project.tagline}
                    </p>

                    {/* Tags & CTA */}
                    <div className="flex items-center justify-between border-t border-white/10 pt-4">
                        <div className="flex flex-wrap gap-2">
                            {project.tags.slice(0, 3).map((tag) => (
                                <span
                                    key={tag}
                                    className="bg-zinc mb-1 rounded-sm border border-white/5 bg-white/5 px-2 py-0.5 text-xs text-text-subtle"
                                >
                                    {tag}
                                </span>
                            ))}
                        </div>

                        <div className="flex items-center gap-2 text-sm font-medium text-accent transition-transform group-hover:translate-x-1">
                            Case Study <ArrowRight size={16} />
                        </div>
                    </div>
                </div>
            </motion.div>
        </Link>
    );
}
