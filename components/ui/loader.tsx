"use client"

import { useEffect, useState, useRef } from "react"
import { useLanguage } from "@/lib/i18n"

interface LoaderProps {
    duration?: number
    isReady?: boolean
    onComplete?: () => void
}

const HOLD_CAP = 92

export function Loader({ duration = 1.4, isReady = true, onComplete }: LoaderProps) {
    const { t } = useLanguage()
    const [progress, setProgress] = useState(0)
    const [phase, setPhase] = useState<"loading" | "done">("loading")
    const rafRef = useRef<number | null>(null)
    const startRef = useRef<number | null>(null)
    const isReadyRef = useRef(isReady)
    isReadyRef.current = isReady

    useEffect(() => {
        const totalMs = duration * 1000

        const tick = (now: number) => {
            if (!startRef.current) startRef.current = now
            const elapsed = now - startRef.current
            const cap = isReadyRef.current ? 100 : HOLD_CAP
            const pct = Math.min((elapsed / totalMs) * 100, cap)
            setProgress(Math.floor(pct))

            if (pct < 100) {
                rafRef.current = requestAnimationFrame(tick)
            } else {
                setPhase("done")
                setTimeout(() => onComplete?.(), 400)
            }
        }

        rafRef.current = requestAnimationFrame(tick)
        return () => {
            if (rafRef.current) cancelAnimationFrame(rafRef.current)
        }
    }, [duration, isReady, onComplete])

    return (
        <div
            className="relative flex items-center justify-center min-h-screen bg-background"
            style={{
                opacity: phase === "done" ? 0 : 1,
                transition: "opacity 0.4s ease",
            }}
        >
            <div className="flex flex-col items-center gap-8">
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-md border border-border font-mono text-lg text-foreground">
                    S
                </span>

                <div className="flex flex-col items-center gap-3 w-56">
                    <div className="relative w-full h-[2px] rounded-full bg-border overflow-hidden">
                        <div
                            className="h-full rounded-full bg-primary transition-[width] duration-150 ease-out"
                            style={{ width: `${progress}%` }}
                        />
                    </div>
                    <span className="font-mono text-xs tracking-widest text-muted-foreground uppercase">
                        {t.loader.status} — {String(progress).padStart(3, "0")}%
                    </span>
                </div>

                <p className="text-xs text-muted-foreground/60 tracking-[0.2em] uppercase select-none">
                    {t.loader.tagline}
                </p>
            </div>
        </div>
    )
}