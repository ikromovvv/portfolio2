"use client";

import { useEffect, useRef, useState } from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useLanguage } from "@/lib/i18n";
import { useJobsData } from "@/lib/jobs-context";
import { toJob } from "@/lib/jobs-repo";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export function Experience() {
    const { t, lang } = useLanguage();
    const { rows } = useJobsData();
    const jobs = rows.map((row) => toJob(row, lang));
    const sectionRef = useRef<HTMLElement | null>(null);
    const headerRef = useRef<HTMLDivElement | null>(null);
    const panelRef = useRef<HTMLDivElement | null>(null);
    const [active, setActive] = useState(0);

    useEffect(() => {
        if (active >= jobs.length) setActive(0);
    }, [jobs, active]);

    useGSAP(
        () => {
            gsap.from(headerRef.current, {
                scrollTrigger: {
                    trigger: sectionRef.current,
                    start: "top 80%",
                    toggleActions: "restart none none reset",
                },
                y: -22,
                opacity: 0,
                duration: 0.7,
                ease: "power3.out",
                clearProps: "transform,opacity",
            });
        },
        { scope: sectionRef, dependencies: [t] }
    );

    useGSAP(
        () => {
            if (!panelRef.current) return;
            gsap.fromTo(
                panelRef.current,
                { opacity: 0, x: 12 },
                { opacity: 1, x: 0, duration: 0.45, ease: "power2.out" }
            );
        },
        { dependencies: [active, t] }
    );

    const job = jobs[active];

    if (!job) return null;

    return (
        <section
            id="experience"
            ref={sectionRef}
            className="flex items-center justify-center px-4 sm:px-6 py-24"
        >
            <div className="container mx-auto max-w-3xl">
                <div ref={headerRef} className="flex items-center gap-4 mb-12">
                    <h2 className="flex items-center gap-3 text-2xl sm:text-3xl md:text-4xl font-bold text-foreground whitespace-nowrap">
                        <span className="text-primary font-mono text-base sm:text-lg md:text-xl">{t.experience.number}</span>
                        {t.experience.heading}
                    </h2>
                    <span className="h-px flex-1 bg-border" />
                </div>

                <div className="flex flex-col md:flex-row gap-6 md:gap-10">
                    <div className="flex md:flex-col overflow-x-auto md:overflow-visible md:min-w-[180px]">
                        <div className="relative flex md:flex-col">
                            <span className="hidden md:block absolute left-0 top-0 bottom-0 w-px bg-border" />
                            <span className="md:hidden absolute left-0 right-0 bottom-0 h-px bg-border" />
                            {jobs.map((j, i) => (
                                <button
                                    key={j.company}
                                    onClick={() => setActive(i)}
                                    className={`relative px-4 py-3 text-sm font-mono whitespace-nowrap transition-colors duration-200 text-left
                                        ${active === i
                                        ? "text-primary bg-primary/5"
                                        : "text-muted-foreground hover:text-foreground hover:bg-accent/40"}
                                    `}
                                >
                                    <span
                                        className={`hidden md:block absolute left-0 top-0 bottom-0 w-[2px] transition-all duration-300
                                            ${active === i ? "bg-primary" : "bg-transparent"}
                                        `}
                                    />
                                    <span
                                        className={`md:hidden absolute left-0 right-0 bottom-0 h-[2px] transition-all duration-300
                                            ${active === i ? "bg-primary" : "bg-transparent"}
                                        `}
                                    />
                                    {j.company}
                                </button>
                            ))}
                        </div>
                    </div>

                    <div ref={panelRef} className="flex-1 min-h-[260px]">
                        <h3 className="text-lg sm:text-xl font-semibold text-foreground">
                            <span>{job.position}</span>{" "}
                            {job.url ? (
                                <a
                                    href={job.url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="text-primary hover:underline underline-offset-4"
                                >
                                    @ {job.company}
                                </a>
                            ) : (
                                <span className="text-primary">@ {job.company}</span>
                            )}
                        </h3>
                        <p className="mt-1 text-xs sm:text-sm font-mono text-muted-foreground">
                            {job.period}
                        </p>

                        <ul className="mt-5 space-y-3 text-sm sm:text-base text-muted-foreground leading-relaxed">
                            {job.points.map((p, i) => (
                                <li key={i} className="flex gap-3">
                                    <span className="text-primary mt-[6px] shrink-0">▹</span>
                                    <span>{p}</span>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            </div>
        </section>
    );
}