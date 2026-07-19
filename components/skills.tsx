"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useLanguage } from "@/lib/i18n";
import { useSkillsData } from "@/lib/skills-context";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export function Skills() {
    const { t } = useLanguage();
    const { rows } = useSkillsData();
    const sectionRef  = useRef<HTMLElement | null>(null);
    const headerRef   = useRef<HTMLDivElement | null>(null);
    const subtitleRef = useRef<HTMLParagraphElement | null>(null);

    useGSAP(() => {
        gsap.from([headerRef.current, subtitleRef.current], {
            scrollTrigger: {
                trigger: sectionRef.current,
                start: "top 80%",
                toggleActions: "restart none none reset",
            },
            opacity: 0,
            y: -22,
            stagger: 0.1,
            duration: 0.7,
            ease: "power3.out",
            clearProps: "transform,opacity",
        });

        const catTitles = gsap.utils.toArray<HTMLElement>(".cat-title");
        gsap.from(catTitles, {
            scrollTrigger: {
                trigger: sectionRef.current,
                start: "top 75%",
                toggleActions: "restart none none reset",
            },
            opacity: 0,
            x: -18,
            stagger: 0.1,
            duration: 0.55,
            ease: "power2.out",
            clearProps: "transform,opacity",
        });

        const cards = gsap.utils.toArray<HTMLElement>(".skill-card");
        gsap.from(cards, {
            scrollTrigger: {
                trigger: sectionRef.current,
                start: "top 72%",
                toggleActions: "restart none none reset",
            },
            opacity: 0,
            y: 14,
            stagger: { each: 0.03, from: "start" },
            duration: 0.4,
            ease: "power2.out",
            clearProps: "transform,opacity",
        });
    }, { scope: sectionRef, dependencies: [t, rows.length] });

    return (
        <section
            id="skills"
            ref={sectionRef}
            className="flex items-center justify-center px-4 sm:px-6 py-24"
        >
            <div className="container mx-auto max-w-4xl">
                <div ref={headerRef} className="flex items-center gap-4 mb-12">
                    <h2 className="flex items-center gap-3 text-2xl sm:text-3xl md:text-4xl font-bold text-foreground whitespace-nowrap">
                        <span className="text-primary font-mono text-base sm:text-lg md:text-xl">{t.skills.number}</span>
                        {t.skills.heading}
                    </h2>
                    <span className="h-px flex-1 bg-border" />
                </div>
                <p ref={subtitleRef} className="-mt-6 mb-16 text-base sm:text-lg text-muted-foreground">
                    {t.skills.subtitle}
                </p>

                <div className="flex flex-col gap-14">
                    {t.skills.categories.map((cat) => (
                        <div key={cat.id}>
                            <p className="cat-title mb-6 text-[11px] font-semibold uppercase tracking-[0.18em] text-muted-foreground/55">
                                {cat.label}
                            </p>

                            <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 gap-3">
                                {rows
                                    .filter((skill) => skill.category === cat.id)
                                    .map((skill) => (
                                        <div
                                            key={skill.id}
                                            className="skill-card flex flex-col items-center justify-center gap-2.5 rounded-lg border border-border bg-card/60 px-3 py-4 transition-colors hover:border-primary/40 hover:bg-card"
                                        >
                                            <img
                                                src={skill.icon_url}
                                                alt={skill.name}
                                                draggable={false}
                                                className="h-8 w-8 object-contain select-none"
                                            />
                                            <span className="text-[11px] font-medium text-center text-muted-foreground leading-tight">
                                                {skill.name}
                                            </span>
                                        </div>
                                    ))}
                            </div>

                            <div className="mt-14 h-px bg-border/60" />
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}