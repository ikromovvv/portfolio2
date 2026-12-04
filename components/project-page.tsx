"use client";

import { lazy, Suspense, useEffect, useMemo, useState } from "react";
import { ArrowLeft, ArrowRight, ExternalLink, Github, Folder, Images, Maximize2 } from "lucide-react";
import fallbackImg from "./img.webp";
import { useLanguage } from "@/lib/i18n";
import { useProjectsData } from "@/lib/projects-context";
import { projectSlug, toProjectItem } from "@/lib/projects-repo";
import { linkHandler } from "@/lib/router";

const ImagePreview = lazy(() => import("@/components/image-preview"));

function hostOf(url: string): string {
    try {
        return new URL(url).hostname.replace(/^www\./, "");
    } catch {
        return "";
    }
}

export function ProjectPage({ slug }: { slug: string }) {
    const { t, lang } = useLanguage();
    const { rows } = useProjectsData();
    const [active, setActive] = useState(0);
    const [previewOpen, setPreviewOpen] = useState(false);
    // Mount (and download) the antd preview only after the first click.
    const [previewRequested, setPreviewRequested] = useState(false);

    const index = rows.findIndex((row) => projectSlug(row) === slug || row.id === slug);
    const row = index >= 0 ? rows[index] : null;
    const project = useMemo(() => {
        if (!row) return null;
        const p = toProjectItem(row, lang);
        return p.image.length === 0 ? { ...p, image: [fallbackImg] } : p;
    }, [row, lang]);

    const prev = index > 0 ? rows[index - 1] : null;
    const next = index >= 0 && index < rows.length - 1 ? rows[index + 1] : null;

    useEffect(() => {
        window.scrollTo({ top: 0 });
        setActive(0);
    }, [slug]);

    useEffect(() => {
        if (!project) return;
        const previous = document.title;
        document.title = `${project.title} — Sardor Ikromov`;
        return () => {
            document.title = previous;
        };
    }, [project]);

    const backHref = "/#projects";

    if (!project || !row) {
        return (
            <section className="min-h-[70vh] flex flex-col items-center justify-center gap-6 px-4 pt-24">
                <Folder className="h-12 w-12 text-muted-foreground" />
                <p className="text-lg text-muted-foreground">{t.projects.notFound}</p>
                <a href={backHref} onClick={linkHandler(backHref)} className="inline-flex items-center gap-2 text-primary hover:underline">
                    <ArrowLeft className="h-4 w-4" />
                    {t.projects.backToProjects}
                </a>
            </section>
        );
    }

    const host = hostOf(project.demo);
    const current = project.image[Math.min(active, project.image.length - 1)];
    const number = String(index + 1).padStart(2, "0");
    const total = String(rows.length).padStart(2, "0");

    return (
        <article className="px-4 sm:px-6 pt-28 pb-24">
            <div className="container mx-auto max-w-6xl">
                <a
                    href={backHref}
                    onClick={linkHandler(backHref)}
                    className="inline-flex items-center gap-2 font-mono text-sm text-muted-foreground transition-colors hover:text-primary"
                >
                    <ArrowLeft className="h-4 w-4" />
                    {t.projects.backToProjects}
                </a>

                <header className="mt-8 grid gap-6 lg:grid-cols-[1fr_auto] lg:items-end">
                    <div>
                        <p className="font-mono text-xs sm:text-sm text-primary tracking-widest">
                            {t.projects.projectLabel} {number} / {total}
                        </p>
                        <h1 className="mt-3 text-3xl sm:text-4xl md:text-5xl font-bold text-foreground leading-tight">
                            {project.title}
                        </h1>
                    </div>
                    <div className="flex flex-wrap items-center gap-3">
                        {project.demo && (
                            <a
                                href={project.demo}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-2 rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
                            >
                                <ExternalLink className="h-4 w-4" />
                                {host || t.projects.liveAria}
                            </a>
                        )}
                        {project.github && (
                            <a
                                href={project.github}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-2 rounded-md border border-border px-4 py-2 text-sm text-foreground transition-colors hover:border-primary/50 hover:text-primary"
                            >
                                <Github className="h-4 w-4" />
                                {t.projects.githubAria}
                            </a>
                        )}
                    </div>
                </header>

                <div className="mt-10 overflow-hidden rounded-xl border border-border bg-card/60">
                    <div className="flex items-center gap-1.5 px-4 py-2.5 border-b border-border bg-background/60">
                        <span className="h-3 w-3 rounded-full bg-red-400/70" />
                        <span className="h-3 w-3 rounded-full bg-yellow-400/70" />
                        <span className="h-3 w-3 rounded-full bg-green-400/70" />
                        {host && (
                            <span className="ml-3 truncate rounded bg-muted px-2.5 py-0.5 font-mono text-xs text-foreground/70">
                                {host}
                            </span>
                        )}
                        <span className="ml-auto flex items-center gap-1.5 font-mono text-xs text-muted-foreground">
                            <Images className="h-3.5 w-3.5" />
                            {Math.min(active, project.image.length - 1) + 1} / {project.image.length}
                        </span>
                    </div>
                    <button
                        type="button"
                        onClick={() => {
                            setPreviewRequested(true);
                            setPreviewOpen(true);
                        }}
                        onMouseEnter={() => { void import("@/components/image-preview"); }}
                        className="group relative block w-full bg-muted/40"
                        aria-label={t.projects.galleryHeading}
                    >
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                            key={current}
                            src={current}
                            alt={project.title}
                            className="w-full max-h-[70vh] object-contain object-top animate-in fade-in duration-300"
                        />
                        <span className="absolute right-4 bottom-4 flex items-center gap-1.5 rounded-full border border-white/15 bg-black/60 px-3 py-1.5 text-xs text-white opacity-0 backdrop-blur-sm transition-opacity group-hover:opacity-100">
                            <Maximize2 className="h-3.5 w-3.5" />
                        </span>
                    </button>
                </div>

                {project.image.length > 1 && (
                    <div className="mt-4 grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-3">
                        {project.image.map((src, i) => (
                            <button
                                key={`${src}-${i}`}
                                type="button"
                                onClick={() => setActive(i)}
                                aria-label={`${t.projects.galleryHeading} ${i + 1}`}
                                className={`overflow-hidden rounded-lg border transition-all ${
                                    i === active
                                        ? "border-primary ring-2 ring-primary/30"
                                        : "border-border opacity-70 hover:opacity-100"
                                }`}
                            >
                                {/* eslint-disable-next-line @next/next/no-img-element */}
                                <img src={src} alt="" loading="lazy" className="aspect-[16/10] w-full object-cover object-left-top" />
                            </button>
                        ))}
                    </div>
                )}

                {previewRequested && (
                    <Suspense fallback={null}>
                        <ImagePreview
                            images={project.image}
                            open={previewOpen}
                            current={active}
                            onOpenChange={setPreviewOpen}
                            onChange={setActive}
                        />
                    </Suspense>
                )}

                <div className="mt-14 grid gap-10 lg:grid-cols-[1fr_320px]">
                    <section>
                        <h2 className="flex items-center gap-3 text-xl sm:text-2xl font-bold text-foreground">
                            {t.projects.overviewHeading}
                            <span className="h-px flex-1 bg-border" />
                        </h2>
                        <p className="mt-5 text-base sm:text-lg text-muted-foreground leading-relaxed whitespace-pre-line">
                            {project.description}
                        </p>
                    </section>

                    <div className="space-y-6">
                        <div className="rounded-xl border border-border bg-card/60 p-5">
                            <h3 className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
                                {t.projects.modalTagsHeading}
                            </h3>
                            <ul className="mt-4 flex flex-wrap gap-2">
                                {project.tags.map((tag, i) => (
                                    <li
                                        key={`${tag}-${i}`}
                                        className="rounded-full border border-border bg-background/50 px-3 py-1 font-mono text-xs text-foreground"
                                    >
                                        {tag}
                                    </li>
                                ))}
                            </ul>
                        </div>

                        {(project.demo || project.github) && (
                            <div className="rounded-xl border border-border bg-card/60 p-5">
                                <h3 className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
                                    {t.projects.linksHeading}
                                </h3>
                                <ul className="mt-4 space-y-3 text-sm">
                                    {project.demo && (
                                        <li>
                                            <a href={project.demo} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-foreground hover:text-primary">
                                                <ExternalLink className="h-4 w-4 shrink-0" />
                                                <span className="truncate">{host || project.demo}</span>
                                            </a>
                                        </li>
                                    )}
                                    {project.github && (
                                        <li>
                                            <a href={project.github} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-foreground hover:text-primary">
                                                <Github className="h-4 w-4 shrink-0" />
                                                <span className="truncate">{project.github.replace(/^https?:\/\/(www\.)?/, "")}</span>
                                            </a>
                                        </li>
                                    )}
                                </ul>
                            </div>
                        )}
                    </div>
                </div>

                <nav
                    aria-label={`${t.projects.prevProject} / ${t.projects.nextProject}`}
                    className="mt-16 grid gap-4 sm:grid-cols-2 border-t border-border pt-8"
                >
                    {prev ? (
                        <ProjectNavLink row={prev} label={t.projects.prevProject} lang={lang} direction="prev" />
                    ) : (
                        <span />
                    )}
                    {next && <ProjectNavLink row={next} label={t.projects.nextProject} lang={lang} direction="next" />}
                </nav>
            </div>
        </article>
    );
}

function ProjectNavLink({
    row,
    label,
    lang,
    direction,
}: {
    row: Parameters<typeof projectSlug>[0] & Parameters<typeof toProjectItem>[0];
    label: string;
    lang: Parameters<typeof toProjectItem>[1];
    direction: "prev" | "next";
}) {
    const href = `/projects/${projectSlug(row)}`;
    const title = toProjectItem(row, lang).title;
    const isNext = direction === "next";
    return (
        <a
            href={href}
            onClick={linkHandler(href)}
            className={`group flex flex-col gap-1 rounded-xl border border-border p-5 transition-colors hover:border-primary/40 ${
                isNext ? "sm:items-end sm:text-right sm:col-start-2" : ""
            }`}
        >
            <span className="flex items-center gap-2 font-mono text-xs text-muted-foreground">
                {!isNext && <ArrowLeft className="h-3.5 w-3.5 transition-transform group-hover:-translate-x-1" />}
                {label}
                {isNext && <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />}
            </span>
            <span className="text-base font-semibold text-foreground group-hover:text-primary">{title}</span>
        </a>
    );
}
