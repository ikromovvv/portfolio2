import React, {useEffect, useState} from "react";
import {Hero} from "@/components/hero"
import {About} from "@/components/about"
import {Experience} from "@/components/experience"
import {Skills} from "@/components/skills"
import {Projects} from "@/components/projects"
import {Contact} from "@/components/contact"
import {Navigation} from "@/components/navigation"
import {Footer} from "@/components/footer"

import {Loader} from "@/components/ui/loader";
import {CursorGlow} from "@/components/cursor-glow";
import {useProjectsData} from "@/lib/projects-context";
import {useSkillsData} from "@/lib/skills-context";
import {useJobsData} from "@/lib/jobs-context";
import {ProjectPage} from "@/components/project-page";
import {matchProjectSlug, usePathname} from "@/lib/router";
import {useLanguage} from "@/lib/i18n";

export default function App() {
    // "intro": only the loader; "reveal": site mounted under the lifting curtain; "ready": loader gone.
    const [stage, setStage] = useState<"intro" | "reveal" | "ready">("intro");
    const loading = stage === "intro";
    const {loading: projectsLoading} = useProjectsData();
    const {loading: skillsLoading} = useSkillsData();
    const {loading: jobsLoading} = useJobsData();
    const {t} = useLanguage();
    const pathname = usePathname();
    const projectSlug = matchProjectSlug(pathname);

    // Coming back from a project page to "/#section": scroll once the home sections exist.
    useEffect(() => {
        if (loading || projectSlug) return;
        const id = window.location.hash.slice(1);
        if (!id) return;
        const frame = requestAnimationFrame(() => {
            document.getElementById(id)?.scrollIntoView();
        });
        return () => cancelAnimationFrame(frame);
    }, [loading, projectSlug]);

    return (
            <div>
                {stage !== "ready" && (
                    <Loader
                        isReady={!projectsLoading && !skillsLoading && !jobsLoading}
                        onExitStart={() => setStage("reveal")}
                        onComplete={() => setStage("ready")}
                    />
                )}
                {!loading && (
                    <div className="min-h-screen flex flex-col">
                        <a
                            href="#main"
                            onClick={(e) => {
                                e.preventDefault();
                                const el = document.getElementById("main");
                                el?.focus();
                                el?.scrollIntoView();
                            }}
                            className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[200] focus:rounded-md focus:bg-primary focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-primary-foreground"
                        >
                            {t.nav.skipToContent}
                        </a>
                        <CursorGlow/>
                        <Navigation/>
                        <main id="main" tabIndex={-1} className="flex-1 outline-none">
                            {projectSlug ? (
                                <ProjectPage slug={projectSlug}/>
                            ) : (
                                <>
                                    <Hero/>
                                    <About/>
                                    <Experience/>
                                    <Skills/>
                                    <Projects/>
                                    <Contact/>
                                </>
                            )}
                        </main>
                        <Footer/>
                    </div>
                )}
            </div>
    )
}
