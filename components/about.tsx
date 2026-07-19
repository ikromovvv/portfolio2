"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { interpolate, useLanguage } from "@/lib/i18n";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const techStack = [
    "JavaScript (ES6+)",
    "TypeScript",
    "React",
    "Next.js",
    "Redux Toolkit",
    "Tailwind CSS",
    "GSAP",
    "Framer Motion",
];

export function About() {
    const { t } = useLanguage();
    const sectionRef = useRef<HTMLElement | null>(null);
    const headerRef = useRef<HTMLDivElement | null>(null);
    const textRef = useRef<HTMLDivElement | null>(null);
    const imageRef = useRef<HTMLDivElement | null>(null);

    useGSAP(
        () => {
            const tl = gsap.timeline({
                scrollTrigger: {
                    trigger: sectionRef.current,
                    start: "top 78%",
                    toggleActions: "restart none none reset",
                },
                defaults: { duration: 0.7, ease: "power3.out" },
            });

            tl.from(headerRef.current, { y: -22, opacity: 0 }, 0);
            tl.from(textRef.current, { x: -28, opacity: 0 }, 0.1);
            tl.from(imageRef.current, { x: 28, opacity: 0 }, 0.2);

            const items = gsap.utils.toArray<HTMLElement>(".tech-item");
            gsap.from(items, {
                scrollTrigger: {
                    trigger: textRef.current,
                    start: "top 80%",
                    toggleActions: "restart none none reset",
                },
                opacity: 0,
                x: -10,
                stagger: 0.05,
                duration: 0.4,
                ease: "power2.out",
                clearProps: "transform,opacity",
            });
        },
        { scope: sectionRef, dependencies: [t] }
    );

    return (
        <section
            id="about"
            ref={sectionRef}
            className="flex items-center justify-center px-4 sm:px-6 py-24"
        >
            <div className="container mx-auto max-w-4xl">
                <div ref={headerRef} className="flex items-center gap-4 mb-12">
                    <h2 className="flex items-center gap-3 text-2xl sm:text-3xl md:text-4xl font-bold text-foreground whitespace-nowrap">
                        <span className="text-primary font-mono text-base sm:text-lg md:text-xl">{t.about.number}</span>
                        {t.about.heading}
                    </h2>
                    <span className="h-px flex-1 bg-border" />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-5 gap-10 md:gap-14 items-start">
                    <div ref={textRef} className="md:col-span-3 space-y-4 text-muted-foreground leading-relaxed">
                        <p>{t.about.p1}</p>
                        <p>
                            {interpolate(t.about.p2, {
                                edu: <span className="text-foreground">{t.about.eduCenters}</span>,
                                classrooms: <span className="text-foreground">{t.about.classrooms}</span>,
                                gov: <span className="text-foreground">{t.about.govProjects}</span>,
                            })}
                        </p>
                        <p>{t.about.p3}</p>

                        <ul className="grid grid-cols-2 gap-x-4 gap-y-2 pt-2 font-mono text-sm">
                            {techStack.map((tech) => (
                                <li key={tech} className="tech-item flex items-start gap-2">
                                    <span className="text-primary mt-[2px]">▹</span>
                                    <span>{tech}</span>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div ref={imageRef} className="md:col-span-2">
                        <div className="relative group max-w-[280px] mx-auto">
                            <div className="absolute inset-0 rounded-lg border border-border translate-x-3 translate-y-3 transition-transform duration-300 group-hover:translate-x-2 group-hover:translate-y-2" />
                            <div className="relative rounded-lg overflow-hidden border border-border bg-card aspect-square flex items-center justify-center">
                                <div className="relative text-center px-4">
                                    <div className="text-6xl sm:text-7xl font-bold text-foreground/90 tracking-tight">
                                        SI
                                    </div>
                                    <div className="mt-2 text-xs sm:text-sm font-mono text-muted-foreground">
                                        {t.about.name}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}