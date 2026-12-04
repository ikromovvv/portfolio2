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
import {ConfigProvider} from "antd";
import {useProjectsData} from "@/lib/projects-context";
import {useSkillsData} from "@/lib/skills-context";
import {useJobsData} from "@/lib/jobs-context";
import {ProjectPage} from "@/components/project-page";
import {matchProjectSlug, usePathname} from "@/lib/router";

export default function App() {
    // "intro": only the loader; "reveal": site mounted under the lifting curtain; "ready": loader gone.
    const [stage, setStage] = useState<"intro" | "reveal" | "ready">("intro");
    const loading = stage === "intro";
    const {loading: projectsLoading} = useProjectsData();
    const {loading: skillsLoading} = useSkillsData();
    const {loading: jobsLoading} = useJobsData();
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
        <ConfigProvider
            theme={{
                token: {colorPrimary: "#3f5b6b"},
                components: {
                    Button: {
                        borderRadius: 8,
                        primaryShadow: "0px 0px 0px 1px rgba(10, 13, 18, 0.18) inset",
                        controlHeight: 36,
                        colorPrimary: "#3f5b6b",
                    },
                    Input: {
                        boxShadow: "0px 0px 0px 1px rgba(10, 13, 18, 0.18)",
                        controlHeight: 44,
                    },
                },
            }}
        >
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
                        <CursorGlow/>
                        <Navigation/>
                        <main className="flex-1">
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
        </ConfigProvider>
    )
}
