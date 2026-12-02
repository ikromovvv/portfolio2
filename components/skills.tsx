"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useLanguage } from "@/lib/i18n";
import { useSkillsData } from "@/lib/skills-context";
import { Code2, Layers, Wrench, type LucideIcon } from "lucide-react";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const CATEGORY_ICONS: Record<string, LucideIcon> = {
    languages: Code2,
    frameworks: Layers,
    tools: Wrench,
};

// Monochrome brand logos that vanish on one of the themes: black ones get
// inverted in dark mode, white ones in light mode.
const DARK_LOGOS = new Set(["next.js", "shadcn ui", "vercel"]);
const LIGHT_LOGOS = new Set(["gsap"]);

function iconTone(name: string): string {
    const key = name.trim().toLowerCase();
    if (DARK_LOGOS.has(key)) return "dark:invert";
    if (LIGHT_LOGOS.has(key)) return "invert dark:invert-0";
    return "";
}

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

        const panels = gsap.utils.toArray<HTMLElement>(".cat-panel");
        gsap.from(panels, {
            scrollTrigger: {
                trigger: sectionRef.current,
                start: "top 75%",
                toggleActions: "restart none none reset",
            },
            opacity: 0,
            y: 24,
            stagger: 0.12,
            duration: 0.6,
            ease: "power3.out",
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
            <div className="container mx-auto max-w-6xl">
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

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
                    {t.skills.categories.map((cat) => {
                        const items = rows.filter((skill) => skill.category === cat.id);
                        if (items.length === 0) return null;
                        const isMain = cat.id === "frameworks";
                        const Icon = CATEGORY_ICONS[cat.id] ?? Code2;
                        return (
                            <div
                                key={cat.id}
                                className={`cat-panel group/panel relative overflow-hidden rounded-2xl border border-border bg-card/40 p-5 sm:p-6 transition-colors hover:border-primary/30 ${
                                    isMain ? "lg:col-span-2 lg:order-first" : ""
                                }`}
                            >
                                <div
                                    aria-hidden="true"
                                    className="pointer-events-none absolute -top-24 -right-24 h-56 w-56 rounded-full bg-primary/10 blur-3xl opacity-60 transition-opacity duration-500 group-hover/panel:opacity-100"
                                />

                                <div className="cat-title relative mb-5 flex items-center gap-3">
                                    <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-primary/20 bg-primary/10 text-primary">
                                        <Icon className="h-[18px] w-[18px]" />
                                    </span>
                                    <h3 className="text-base sm:text-lg font-semibold text-foreground">
                                        {cat.label}
                                    </h3>
                                    <span className="ml-auto rounded-full border border-border px-2.5 py-0.5 font-mono text-xs text-muted-foreground">
                                        {String(items.length).padStart(2, "0")}
                                    </span>
                                </div>

                                <ul
                                    className={`relative grid gap-2.5 ${
                                        isMain
                                            ? "grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5"
                                            : "grid-cols-2 sm:grid-cols-3"
                                    }`}
                                >
                                    {items.map((skill) => (
                                        <li
                                            key={skill.id}
                                            className="skill-card group/skill flex items-center gap-3 rounded-xl border border-border/70 bg-background/40 px-3 py-2.5 transition-all duration-200 hover:-translate-y-0.5 hover:border-primary/40 hover:bg-background/80"
                                        >
                                            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-border/70 bg-background transition-transform duration-200 group-hover/skill:scale-110">
                                                <img
                                                    src={skill.icon_url}
                                                    alt=""
                                                    draggable={false}
                                                    loading="lazy"
                                                    className={`h-5 w-5 object-contain select-none ${iconTone(skill.name)}`}
                                                />
                                            </span>
                                            <span className="min-w-0 break-words text-sm font-medium leading-tight text-foreground/90">
                                                {skill.name}
                                            </span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}