"use client";

import { CaseStudy } from "@/data/projects";
import { useState } from "react";
import { NarrativePanel } from "./NarrativePanel";
import { StickyVisualPanel } from "./StickyVisualPanel";

interface CaseStudyLayoutProps {
    project: CaseStudy;
}

export function CaseStudyLayout({ project }: CaseStudyLayoutProps) {
    const [activeSection, setActiveSection] = useState<string>("challenge");

    return (
        <div className="min-h-screen bg-bg-base lg:flex">
            {/* Left Panel: Narrative (Scrollable) */}
            <div className="w-full lg:w-[55%]">
                <NarrativePanel
                    project={project}
                    activeSection={activeSection}
                    onSectionChange={setActiveSection}
                />
            </div>

            {/* Right Panel: Visuals (Sticky) */}
            <div className="hidden h-screen w-[45%] lg:sticky lg:top-0 lg:block lg:overflow-hidden bg-bg-surface border-l border-white/5">
                <StickyVisualPanel project={project} activeSection={activeSection} />
            </div>
        </div>
    );
}
