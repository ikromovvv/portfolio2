"use client";

import { useRef } from "react";
import { ExternalLink, Github, Folder, Images, ArrowUpRight } from "lucide-react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import img from "./img.webp";
import { useGSAP } from "@gsap/react";
import { useLanguage } from "@/lib/i18n";
import { useProjectsData } from "@/lib/projects-context";
import { projectSlug, toProjectItem } from "@/lib/projects-repo";
import { linkHandler, navigate } from "@/lib/router";

gsap.registerPlugin(ScrollTrigger);

function hostOf(url: string): string {
    try {
        return new URL(url).hostname.replace(/^www\./, "");
    } catch {
        return "";
    }
}

export function Projects() {
    const { t, lang } = useLanguage();
    const { rows, loading, error } = useProjectsData();
    const containerRef = useRef<HTMLDivElement>(null);
    const titleRef = useRef<HTMLDivElement | null>(null);
    const subTitleRef = useRef<HTMLParagraphElement | null>(null);
    // Turon Platform has no remote screenshots — fall back to the bundled local asset.
    const projects = rows.map((row) => {
        const p = toProjectItem(row, lang);
        return {
            ...(p.image.length === 0 ? { ...p, image: [img] } : p),
            href: `/projects/${projectSlug(row)}`,
        };
    });

    useGSAP(
        () => {
            gsap.from(titleRef.current, {
                scrollTrigger: {
                    trigger: containerRef.current,
                    start: "top 80%",
                    toggleActions: "restart none none reset",
                },
                y: -22,
                opacity: 0,
                duration: 0.7,
                ease: "power3.out",
                clearProps: "transform,opacity",
            });
            gsap.from(subTitleRef.current, {
                scrollTrigger: {
                    trigger: containerRef.current,
                    start: "top 78%",
                    toggleActions: "restart none none reset",
                },
                y: 16,
                opacity: 0,
                duration: 0.6,
                delay: 0.1,
                ease: "power3.out",
                clearProps: "transform,opacity",
            });

            const cards = gsap.utils.toArray<HTMLElement>(".feature-card");
            ScrollTrigger.batch(cards, {
                start: "top 88%",
                onEnter: (batch) => {
                    gsap.from(batch, {
                        autoAlpha: 0,
                        y: 40,
                        duration: 0.6,
                        ease: "power3.out",
                        stagger: 0.1,
                        clearProps: "transform,opacity,visibility",
                    });
                },
            });
        },
        { scope: containerRef, dependencies: [t, projects.length] }
    );

    return (
        <section
            id="projects"
            className="flex items-center justify-center px-4 sm:px-6 py-24"
            ref={containerRef}
        >
            <div className="container mx-auto max-w-6xl">
                <div className="space-y-16">
                    <div>
                        <div ref={titleRef} className="flex items-center gap-4">
                            <h2 className="flex items-center gap-3 text-2xl sm:text-3xl md:text-4xl font-bold text-foreground whitespace-nowrap">
                                <span className="text-primary font-mono text-base sm:text-lg md:text-xl">
                                    {t.projects.number}
                                </span>
                                {t.projects.heading}
                            </h2>
                            <span className="h-px flex-1 bg-border" />
                        </div>
                        <p
                            ref={subTitleRef}
                            className="mt-4 text-base sm:text-lg text-muted-foreground"
                        >
                            {t.projects.subtitle}
                        </p>
                    </div>

                    {loading && (
                        <p className="font-mono text-sm text-muted-foreground">{t.loader.status}…</p>
                    )}
                    {error && !loading && (
                        <p className="font-mono text-sm text-destructive">{error}</p>
                    )}

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
                        {projects.map((project, index) => {
                            const isWide = index === 0;
                            const host = hostOf(project.demo);
                            const tags = project.tags.slice(0, isWide ? 8 : 5);
                            const hiddenTags = project.tags.length - tags.length;
                            return (
                                <article
                                    key={`${project.title}-${index}`}
                                    onClick={(e) => {
                                        // Whole card opens the project page; inner links/buttons keep their own action.
                                        if ((e.target as HTMLElement).closest("a,button")) return;
                                        navigate(project.href);
                                    }}
                                    className={`feature-card group relative flex flex-col overflow-hidden rounded-xl border border-border bg-card/60 cursor-pointer transition-[border-color,box-shadow,transform] duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-xl hover:shadow-primary/5 ${
                                        isWide ? "md:col-span-2 lg:flex-row" : ""
                                    }`}
                                >
                                    <a
                                        href={project.href}
                                        onClick={linkHandler(project.href)}
                                        aria-label={`${t.projects.detailsAria}: ${project.title}`}
                                        className={`relative block w-full border-b border-border bg-muted/40 ${
                                            isWide ? "lg:w-[58%] lg:shrink-0 lg:border-b-0 lg:border-r" : ""
                                        }`}
                                    >
                                        <div className="flex items-center gap-1.5 px-3 py-2 border-b border-border bg-background/60">
                                            <span className="h-2.5 w-2.5 rounded-full bg-red-400/70" />
                                            <span className="h-2.5 w-2.5 rounded-full bg-yellow-400/70" />
                                            <span className="h-2.5 w-2.5 rounded-full bg-green-400/70" />
                                            {host && (
                                                <span className="ml-3 truncate rounded bg-muted px-2 py-0.5 font-mono text-[11px] text-muted-foreground">
                                                    {host}
                                                </span>
                                            )}
                                        </div>
                                        <div className={`relative overflow-hidden ${isWide ? "aspect-[16/10] lg:aspect-auto lg:h-[calc(100%-37px)]" : "aspect-[16/10]"}`}>
                                            {project.image[0] ? (
                                                // eslint-disable-next-line @next/next/no-img-element
                                                <img
                                                    src={project.image[0]}
                                                    alt={project.title}
                                                    loading="lazy"
                                                    className="absolute inset-0 h-full w-full object-cover object-left-top origin-top-left transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                                                />
                                            ) : (
                                                <div className="absolute inset-0 flex items-center justify-center">
                                                    <Folder className="h-12 w-12 text-muted-foreground" />
                                                </div>
                                            )}
                                            {project.image.length > 1 && (
                                                <span className="absolute right-3 bottom-3 flex items-center gap-1.5 rounded-full border border-white/15 bg-black/60 px-2.5 py-1 font-mono text-[11px] text-white backdrop-blur-sm">
                                                    <Images className="h-3.5 w-3.5" />
                                                    {project.image.length}
                                                </span>
                                            )}
                                        </div>
                                    </a>

                                    <div className={`flex flex-1 flex-col p-5 sm:p-6 ${isWide ? "lg:p-8 lg:justify-center" : ""}`}>
                                        <p className="font-mono text-xs text-primary tracking-widest">
                                            {String(index + 1).padStart(2, "0")}
                                            {isWide && <span className="text-muted-foreground"> / {t.projects.featuredLabel}</span>}
                                        </p>
                                        <h3 className={`mt-2 font-bold text-foreground leading-snug transition-colors group-hover:text-primary ${isWide ? "text-2xl sm:text-[28px]" : "text-xl"}`}>
                                            <a href={project.href} onClick={linkHandler(project.href)}>
                                                {project.title}
                                            </a>
                                        </h3>
                                        <p className={`mt-3 text-sm sm:text-[15px] text-muted-foreground leading-relaxed ${isWide ? "line-clamp-5" : "line-clamp-3"}`}>
                                            {project.description}
                                        </p>

                                        {tags.length > 0 && (
                                            <ul className="mt-5 flex flex-wrap gap-2">
                                                {tags.map((tag, i) => (
                                                    <li
                                                        key={`${tag}-${i}`}
                                                        className="rounded-full border border-border bg-background/50 px-2.5 py-0.5 font-mono text-[11px] text-muted-foreground"
                                                    >
                                                        {tag}
                                                    </li>
                                                ))}
                                                {hiddenTags > 0 && (
                                                    <li className="rounded-full px-1.5 py-0.5 font-mono text-[11px] text-muted-foreground">
                                                        +{hiddenTags}
                                                    </li>
                                                )}
                                            </ul>
                                        )}

                                        <div className="mt-auto flex flex-wrap items-center gap-2 pt-6">
                                            <a
                                                href={project.href}
                                                onClick={linkHandler(project.href)}
                                                className="inline-flex items-center gap-2 rounded-md border border-border px-3 py-1.5 text-sm text-foreground transition-colors hover:border-primary/50 hover:text-primary"
                                            >
                                                {t.projects.detailsAria}
                                                <ArrowUpRight className="h-4 w-4" />
                                            </a>
                                            {project.demo && (
                                                <a
                                                    href={project.demo}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    className="inline-flex items-center gap-2 rounded-md bg-primary/10 px-3 py-1.5 text-sm text-primary transition-colors hover:bg-primary/20"
                                                >
                                                    <ExternalLink className="h-4 w-4" />
                                                    {t.projects.liveAria}
                                                </a>
                                            )}
                                            {project.github && (
                                                <a
                                                    href={project.github}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    aria-label={t.projects.githubAria}
                                                    className="ml-auto rounded-md p-1.5 text-muted-foreground transition-colors hover:text-primary"
                                                >
                                                    <Github className="h-5 w-5" />
                                                </a>
                                            )}
                                        </div>
                                    </div>
                                </article>
                            );
                        })}
                    </div>
                </div>
            </div>
        </section>
    );
}