"use client";

import { projects } from "@/data/projects";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";
import { ProjectCard } from "./ProjectCard";

export function BentoGrid() {
    return (
        <section className="container mx-auto px-4 py-24">
            <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-100px" }}
                variants={{
                    hidden: { opacity: 0 },
                    visible: {
                        opacity: 1,
                        transition: {
                            staggerChildren: 0.1,
                        },
                    },
                }}
                className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 lg:gap-8"
            >
                {projects.map((project, i) => (
                    <motion.div
                        key={project.slug}
                        variants={{
                            hidden: { opacity: 0, y: 30 },
                            visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
                        }}
                        className={cn(
                            "col-span-1",
                            // First item spans 2 cols for a hero card
                            i === 0 && "md:col-span-2 lg:col-span-2",
                            "min-h-[400px]"
                        )}
                    >
                        <ProjectCard
                            project={project}
                            className="h-full"
                            priority={i <= 1}
                        />
                    </motion.div>
                ))}
            </motion.div>
        </section>
    );
}
