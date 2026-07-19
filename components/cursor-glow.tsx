"use client";

import { useEffect, useRef, useState } from "react";

interface Ripple {
    id: number;
    x: number;
    y: number;
}

export function CursorGlow() {
    const ref = useRef<HTMLDivElement | null>(null);
    const [ripples, setRipples] = useState<Ripple[]>([]);
    const rippleIdRef = useRef(0);

    useEffect(() => {
        const el = ref.current;
        if (!el) return;

        const canHover = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
        const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

        let raf = 0;
        let x = 0;
        let y = 0;

        const apply = () => {
            el.style.setProperty("--mx", `${x}px`);
            el.style.setProperty("--my", `${y}px`);
            raf = 0;
        };

        const onMove = (e: MouseEvent) => {
            x = e.clientX;
            y = e.clientY;
            if (!raf) raf = requestAnimationFrame(apply);
            el.dataset.active = "true";
        };

        const onPointerDown = (e: PointerEvent) => {
            const id = ++rippleIdRef.current;
            setRipples((prev) => [...prev, { id, x: e.clientX, y: e.clientY }]);
            window.setTimeout(() => {
                setRipples((prev) => prev.filter((r) => r.id !== id));
            }, 600);
        };

        if (canHover && !reducedMotion) {
            window.addEventListener("mousemove", onMove);
        }
        if (!reducedMotion) {
            window.addEventListener("pointerdown", onPointerDown);
        }

        return () => {
            window.removeEventListener("mousemove", onMove);
            window.removeEventListener("pointerdown", onPointerDown);
            if (raf) cancelAnimationFrame(raf);
        };
    }, []);

    return (
        <div ref={ref} aria-hidden className="cursor-glow pointer-events-none fixed inset-0 -z-10">
            {ripples.map((r) => (
                <span key={r.id} className="click-ripple" style={{ left: r.x, top: r.y }} />
            ))}
        </div>
    );
}
