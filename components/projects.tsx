"use client";

import { useRef, useState } from "react";
import { Badge } from "@/components/ui/badge";
import { ExternalLink, Github, Folder } from "lucide-react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Collapse, Modal, Image } from "antd";
import img from "./img.png";
import { useGSAP } from "@gsap/react";
import { ProjectItem, useLanguage } from "@/lib/i18n";
import { useProjectsData } from "@/lib/projects-context";
import { toProjectItem } from "@/lib/projects-repo";

gsap.registerPlugin(ScrollTrigger);

const emptyProject: ProjectItem = {
    demo: "",
    description: "",
    github: "",
    image: [],
    tags: [],
    title: "",
};

export function Projects() {
    const { t, lang } = useLanguage();
    const { rows, loading, error } = useProjectsData();
    const containerRef = useRef<HTMLDivElement>(null);
    const titleRef = useRef<HTMLDivElement | null>(null);
    const subTitleRef = useRef<HTMLParagraphElement | null>(null);
    const [showModal, setShowModal] = useState(false);
    const [item, setItem] = useState<ProjectItem>(emptyProject);

    // Turon Platform has no remote screenshots — fall back to the bundled local asset.
    const projects = rows
        .map((row) => toProjectItem(row, lang))
        .map((p) => (p.image.length === 0 ? { ...p, image: [img] } : p));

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

                    <div className="space-y-24 sm:space-y-32">
                        {projects.map((project, index) => {
                            const isReversed = index % 2 === 1;
                            return (
                                <article
                                    key={project.title}
                                    className="feature-card relative grid grid-cols-1 md:grid-cols-12 items-center gap-y-6 md:gap-y-0"
                                >
                                    <div
                                        className={`md:col-span-7 md:row-start-1 ${
                                            isReversed
                                                ? "md:col-start-6"
                                                : "md:col-start-1"
                                        }`}
                                    >
                                        <a
                                            href={project.demo}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="relative block group rounded-md overflow-hidden border border-border"
                                        >
                                            {project.image[0] ? (
                                                // eslint-disable-next-line @next/next/no-img-element
                                                <img
                                                    src={project.image[0]}
                                                    alt={project.title}
                                                    className="w-full h-full object-cover aspect-[16/10] transition-transform duration-500 group-hover:scale-[1.02]"
                                                />
                                            ) : (
                                                <div className="aspect-[16/10] flex items-center justify-center bg-muted">
                                                    <Folder className="h-12 w-12 text-muted-foreground" />
                                                </div>
                                            )}
                                        </a>
                                    </div>

                                    <div
                                        className={`md:col-span-6 md:row-start-1 z-20 ${
                                            isReversed
                                                ? "md:col-start-1 md:text-left"
                                                : "md:col-start-7 md:text-right"
                                        }`}
                                    >
                                        <p className="font-mono text-xs sm:text-sm text-primary tracking-widest">
                                            {t.projects.featuredLabel}
                                        </p>
                                        <h3 className="mt-2 text-xl sm:text-2xl md:text-[28px] font-bold text-foreground">
                                            <a
                                                href={project.demo}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="hover:text-primary transition-colors"
                                            >
                                                {project.title}
                                            </a>
                                        </h3>

                                        <div
                                            className={`mt-5 p-5 sm:p-6 rounded-md bg-card border border-border ${
                                                isReversed ? "" : "md:-ml-16"
                                            }`}
                                        >
                                            <p className="text-sm sm:text-[15px] text-muted-foreground leading-relaxed">
                                                {project.description}
                                            </p>
                                        </div>

                                        <ul
                                            className={`mt-5 flex flex-wrap gap-x-4 gap-y-2 font-mono text-xs text-muted-foreground ${
                                                isReversed
                                                    ? "justify-start"
                                                    : "md:justify-end"
                                            }`}
                                        >
                                            {project.tags.map((tag) => (
                                                <li key={tag}>{tag}</li>
                                            ))}
                                        </ul>

                                        <div
                                            className={`mt-5 flex items-center gap-4 text-foreground ${
                                                isReversed ? "" : "md:justify-end"
                                            }`}
                                        >
                                            <button
                                                onClick={() => {
                                                    setShowModal(true);
                                                    setItem(project);
                                                }}
                                                aria-label={t.projects.detailsAria}
                                                className="hover:text-primary transition-colors"
                                            >
                                                <Folder className="h-5 w-5" />
                                            </button>
                                            <a
                                                href={project.github}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                aria-label={t.projects.githubAria}
                                                className="hover:text-primary transition-colors"
                                            >
                                                <Github className="h-5 w-5" />
                                            </a>
                                            <a
                                                href={project.demo}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                aria-label={t.projects.liveAria}
                                                className="hover:text-primary transition-colors"
                                            >
                                                <ExternalLink className="h-5 w-5" />
                                            </a>
                                        </div>
                                    </div>
                                </article>
                            );
                        })}
                    </div>
                </div>
            </div>

            <Modal
                title={item.title}
                closable={{ "aria-label": "Close" }}
                open={showModal}
                onOk={() => setShowModal(false)}
                onCancel={() => setShowModal(false)}
            >
                <div className="flex flex-col gap-2">
                    <h2>{item.description}</h2>

                    <Collapse
                        size="small"
                        items={[
                            {
                                key: "1",
                                label: t.projects.modalTagsHeading,
                                children: (
                                    <div className="flex flex-wrap gap-2">
                                        {item.tags.map((tag) => (
                                            <Badge key={tag} variant="default">
                                                <span className="text-[14px] cursor-pointer">{tag}</span>
                                            </Badge>
                                        ))}
                                    </div>
                                ),
                            },
                        ]}
                    />
                    {item.image.length > 0 && (
                        <div className="flex flex-wrap gap-2 justify-center">
                            {item.image.map((src) =>
                                src ? (
                                    <Image
                                        key={src}
                                        width={"49%"}
                                        className="rounded-md"
                                        src={src}
                                        alt="Project preview"
                                    />
                                ) : null
                            )}
                        </div>
                    )}
                </div>
            </Modal>
        </section>
    );
}