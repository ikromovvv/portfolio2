"use client"

import { useEffect, useRef, useState, type CSSProperties } from "react"
import { useLanguage } from "@/lib/i18n"

interface LoaderProps {
    /** Data is loaded; until then the bar holds at HOLD_CAP. */
    isReady?: boolean
    /** Fired when the exit starts: mount the site underneath now. */
    onExitStart?: () => void
    /** Fired when the loader is fully gone: unmount it. */
    onComplete?: () => void
}

/**
 * Intro loader, in the style of the OXY / VELTRA intros: the "SI" monogram is
 * drawn like a pen stroke, "SARDOR IKROMOV" types out underneath, then a thin
 * line fills and the whole thing zooms out of the way to reveal the site.
 *
 * The full intro plays on every page load (owner's choice). Only
 * prefers-reduced-motion gets the short, static version.
 */

const HOLD_CAP = 90
const FAILSAFE_MS = 8000

const NAME = "SARDOR IKROMOV"

/** "SI" monogram. Animated: the S is drawn like a pen stroke, then the I. */
function Monogram({ animated = false }: { animated?: boolean }) {
    const cls = (delay: number) => (animated ? { className: "intro-stroke", style: { animationDelay: `${delay}ms` } } : {})
    return (
        <svg
            viewBox="0 0 104 92"
            className={animated ? "intro-mono h-24 w-28 sm:h-28 sm:w-32" : "intro-mono h-12 w-14"}
            fill="none"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
        >
            <defs>
                {/* userSpaceOnUse: with the default bbox units, the straight I strokes
                    (zero-width/height boxes) would not be painted at all. */}
                <linearGradient id="intro-mono-grad" gradientUnits="userSpaceOnUse" x1="0" y1="12" x2="0" y2="80">
                    <stop offset="0%" stopColor="var(--foreground)" />
                    <stop offset="100%" stopColor="color-mix(in oklab, var(--foreground) 55%, var(--background))" />
                </linearGradient>
            </defs>
            <g stroke="url(#intro-mono-grad)" strokeWidth="7">
                <path
                    pathLength={1}
                    d="M52 28 C52 21 45 16 36 16 C26 16 19 22 19 30 C19 39 27 42 36 45 C46 48 55 52 55 61 C55 70 47 76 36 76 C26 76 19 71 18 63"
                    {...cls(150)}
                />
                <path pathLength={1} d="M75 16 V76" {...cls(780)} />
                <path pathLength={1} d="M65 16 H85" {...cls(960)} />
                <path pathLength={1} d="M65 76 H85" {...cls(1020)} />
            </g>
            {animated && <circle cx="97" cy="76" r="3.5" className="intro-dot fill-primary" />}
        </svg>
    )
}

type Mode = "full" | "reduced"

function pickMode(): Mode {
    if (typeof window !== "undefined" && window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return "reduced"
    return "full"
}

const TIMING: Record<Mode, { minMs: number; exitMs: number }> = {
    full: { minMs: 2300, exitMs: 700 },
    reduced: { minMs: 300, exitMs: 250 },
}

export function Loader({ isReady = true, onExitStart, onComplete }: LoaderProps) {
    const { t } = useLanguage()
    const [mode] = useState<Mode>(pickMode)
    const [progress, setProgress] = useState(0)
    const [exiting, setExiting] = useState(false)
    const isReadyRef = useRef(isReady)
    isReadyRef.current = isReady
    const callbacks = useRef({ onExitStart, onComplete })
    callbacks.current = { onExitStart, onComplete }

    useEffect(() => {
        const { minMs, exitMs } = TIMING[mode]
        const start = performance.now()
        const ease = (x: number) => 1 - Math.pow(1 - x, 3)
        let raf = 0
        let timer: ReturnType<typeof setTimeout> | undefined
        let finished = false

        const finish = () => {
            if (finished) return
            finished = true
            setProgress(100)
            timer = setTimeout(() => {
                setExiting(true)
                callbacks.current.onExitStart?.()
                timer = setTimeout(() => callbacks.current.onComplete?.(), exitMs)
            }, mode === "full" ? 200 : 0)
        }

        const tick = () => {
            if (finished) return
            const elapsed = performance.now() - start
            const timePct = ease(Math.min(elapsed / minMs, 1)) * 100
            const pct = isReadyRef.current ? timePct : Math.min(timePct, HOLD_CAP)
            setProgress(pct)
            if ((pct >= 100 && isReadyRef.current) || elapsed > FAILSAFE_MS) finish()
            else raf = requestAnimationFrame(tick)
        }
        raf = requestAnimationFrame(tick)
        // rAF is paused in background tabs; keep going so the page is ready when shown.
        const bg = setInterval(() => { if (document.hidden) tick() }, 250)

        const html = document.documentElement
        const prevOverflow = html.style.overflow
        html.style.overflow = "hidden"

        return () => {
            cancelAnimationFrame(raf)
            clearInterval(bg)
            if (timer) clearTimeout(timer)
            html.style.overflow = prevOverflow
        }
    }, [mode])

    const label = `${t.loader.status} ${Math.floor(progress)}%`

    if (mode !== "full") {
        return (
            <div
                role="status"
                aria-label={label}
                className={`intro-root fixed inset-0 z-[100] flex items-center justify-center bg-background ${exiting ? "intro-fade-out" : ""}`}
                style={{ "--intro-exit": `${TIMING[mode].exitMs}ms` } as CSSProperties}
            >
                <div className="flex flex-col items-center gap-6">
                    <Monogram />
                    <div className="relative h-px w-24 overflow-hidden rounded-full bg-border">
                        <div className="intro-bar absolute inset-y-0 left-0" style={{ width: `${progress}%` }} />
                    </div>
                </div>
            </div>
        )
    }

    return (
        <div
            role="status"
            aria-label={label}
            className={`intro-root fixed inset-0 z-[100] flex items-center justify-center overflow-hidden bg-background ${exiting ? "intro-fade-out" : ""}`}
            style={{ "--intro-exit": `${TIMING.full.exitMs}ms` } as CSSProperties}
        >
            <div aria-hidden="true" className="intro-glow pointer-events-none absolute inset-0" />

            <div className={`relative flex flex-col items-center ${exiting ? "intro-zoom-out" : ""}`} aria-hidden="true">
                <Monogram animated />

                <p className="mt-8 flex font-mono text-xs sm:text-sm font-semibold tracking-[0.5em] pl-[0.5em] text-foreground/85">
                    {NAME.split("").map((ch, i) => (
                        <span key={i} className="intro-type inline-block" style={{ animationDelay: `${1150 + i * 40}ms` }}>
                            {ch === " " ? " " : ch}
                        </span>
                    ))}
                </p>

                <p className="intro-role mt-4 font-mono text-[11px] uppercase tracking-[0.35em] text-muted-foreground">
                    Frontend Developer
                </p>

                <div className="intro-track relative mt-10 h-px w-[min(60vw,240px)] overflow-hidden rounded-full bg-border">
                    <div className="intro-bar absolute inset-y-0 left-0" style={{ width: `${progress}%` }} />
                </div>
            </div>
        </div>
    )
}
