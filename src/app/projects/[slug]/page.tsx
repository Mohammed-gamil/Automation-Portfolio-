import { Button } from "@/components/ui/Button";
import { MermaidDiagram } from "@/components/ui/MermaidDiagram";
import { Card } from "@/components/ui/Card";
import { Section } from "@/components/ui/Section";
import { Typography } from "@/components/ui/Typography";
import { projects } from "@/data/projects";
import { ArrowLeft, ExternalLink, Github } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";


// Generate static params for all projects
export async function generateStaticParams() {
    return projects.map((project) => ({
        slug: project.slug,
    }));
}

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
    const { slug } = await params;
    const project = projects.find((p) => p.slug === slug);

    if (!project) {
        notFound();
    }

    return (
        <main className="min-h-screen pb-40 md:pb-40 overflow-x-hidden">
            {/* Header / Hero */}
            <div className="relative pt-24 pb-12 md:pt-32 md:pb-20 bg-gradient-to-b from-bg-surface to-bg-base border-b border-border-default">
                <div className="container mx-auto px-4">
                    <Link href="/projects" className="inline-flex items-center text-text-muted hover:text-white mb-6 md:mb-8 transition-colors group text-sm md:text-base">
                        <ArrowLeft size={16} className="mr-2 group-hover:-translate-x-1 transition-transform" />
                        Back to Projects
                    </Link>

                    <div className="max-w-4xl">
                        <div className="mb-4 md:mb-6 inline-flex items-center gap-2 rounded-full border border-accent/20 bg-accent/10 px-3 py-1 text-xs text-accent">
                            {project.badge}
                        </div>
                        <Typography variant="h1" className="mb-4 md:mb-6 text-4xl md:text-6xl break-words">
                            {project.title}
                        </Typography>
                        <Typography variant="lead" className="text-xl md:text-2xl max-w-2xl text-text-primary">
                            {project.tagline}
                        </Typography>

                        <div className="flex flex-wrap gap-4 mt-6 md:mt-8">
                            {/* Placeholder links - would come from data if available */}
                            {/* <Button variant="glow" icon={<ExternalLink size={16} />}>Live Demo</Button>
                            <Button variant="outline" icon={<Github size={16} />}>View Code</Button> */}
                        </div>
                    </div>
                </div>
            </div>

            <Section className="py-10 md:py-16">
                <div className="grid lg:grid-cols-3 gap-8 md:gap-12">
                    {/* Main Content */}
                    <div className="lg:col-span-2 space-y-12 md:space-y-16 min-w-0">

                        {/* Challenge */}
                        <div>
                            <Typography variant="small" accent className="mb-2 uppercase tracking-widest text-xs md:text-sm">The Challenge</Typography>
                            <Typography variant="h3" className="mb-3 md:mb-4 text-2xl md:text-3xl">{project.challenge.headline}</Typography>
                            <Typography variant="p" className="text-base md:text-lg leading-relaxed">{project.challenge.body}</Typography>
                        </div>

                        {/* Architecture */}
                        <div>
                            <Typography variant="small" accent className="mb-2 uppercase tracking-widest text-xs md:text-sm">Architecture</Typography>
                            <Typography variant="h3" className="mb-3 md:mb-4 text-2xl md:text-3xl">{project.architecture.headline}</Typography>
                            <Typography variant="p" className="text-base md:text-lg leading-relaxed mb-6">{project.architecture.body}</Typography>

                            {project.architecture.diagram && (
                                <Card className="bg-bg-elevated p-0 border-border-default overflow-hidden">
                                    <div className="p-3 md:p-4 border-b border-white/5 flex items-center gap-2">
                                        <div className="h-2.5 w-2.5 md:h-3 md:w-3 rounded-full bg-red-500/20 border border-red-500/50" />
                                        <div className="h-2.5 w-2.5 md:h-3 md:w-3 rounded-full bg-yellow-500/20 border border-yellow-500/50" />
                                        <div className="h-2.5 w-2.5 md:h-3 md:w-3 rounded-full bg-green-500/20 border border-green-500/50" />
                                        <span className="ml-2 text-[10px] md:text-xs text-text-subtle font-mono">architecture_v1.mmd</span>
                                    </div>
                                    <div className="p-4 md:p-6 bg-[#0d0d0d] overflow-x-auto">
                                        <div className="min-w-[500px] md:min-w-0">
                                            <MermaidDiagram chart={project.architecture.diagram} />
                                        </div>
                                    </div>
                                </Card>
                            )}
                        </div>

                        {/* Code Highlight */}
                        <div>
                            <Typography variant="small" accent className="mb-2 uppercase tracking-widest text-xs md:text-sm">Code Focus</Typography>
                            <Card className="bg-[#1e1e1e] p-0 overflow-hidden border-border-default font-mono text-sm max-w-[calc(100vw-2rem)] md:max-w-none">
                                <div className="flex items-center justify-between px-4 py-2 bg-[#2d2d2d] border-b border-white/10">
                                    <span className="text-text-muted text-xs md:text-sm truncate mr-4">{project.codeHighlight.filename}</span>
                                    <span className="text-[10px] md:text-xs text-text-subtle shrink-0">{project.codeHighlight.language}</span>
                                </div>
                                <div className="p-4 overflow-x-auto text-gray-300">
                                    <pre className="text-xs md:text-sm"><code>{project.codeHighlight.snippet}</code></pre>
                                </div>
                                <div className="p-3 md:p-4 bg-accent/5 border-t border-white/5 text-accent-dim text-xs md:text-sm italic">
                                    {project.codeHighlight.caption}
                                </div>
                            </Card>
                        </div>

                        {/* Outcome */}
                        <div>
                            <Typography variant="small" accent className="mb-2 uppercase tracking-widest text-xs md:text-sm">The Outcome</Typography>
                            <Typography variant="h3" className="mb-3 md:mb-4 text-2xl md:text-3xl">Results</Typography>
                            <Typography variant="p" className="text-base md:text-lg leading-relaxed">{project.outcome}</Typography>
                        </div>

                    </div>

                    {/* Sidebar */}
                    <div className="space-y-8 mt-8 lg:mt-0 pb-24 lg:pb-0">
                        <Card className="p-5 md:p-6 lg:sticky lg:top-24">
                            <Typography variant="h4" className="mb-4 md:mb-6 border-b border-border-default pb-4">Tech Stack</Typography>
                            <div className="space-y-4 md:space-y-6">
                                {project.keyTech.map((tech) => (
                                    <div key={tech.name}>
                                        <Typography variant="small" className="text-white font-bold block mb-1 text-sm md:text-base">{tech.name}</Typography>
                                        <Typography variant="small" className="text-text-muted text-xs md:text-sm">{tech.reason}</Typography>
                                    </div>
                                ))}
                            </div>
                        </Card>
                    </div>
                </div>
            </Section>
        </main>
    );
}
