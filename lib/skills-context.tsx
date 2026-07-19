import React, { createContext, useCallback, useContext, useEffect, useState } from "react"
import { fetchSkills, type SkillRow } from "@/lib/skills-repo"

interface SkillsContextValue {
    rows: SkillRow[]
    loading: boolean
    error: string | null
    refetch: () => void
}

const SkillsContext = createContext<SkillsContextValue | null>(null)

export function SkillsProvider({ children }: { children: React.ReactNode }) {
    const [rows, setRows] = useState<SkillRow[]>([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState<string | null>(null)
    const [version, setVersion] = useState(0)

    const refetch = useCallback(() => setVersion((v) => v + 1), [])

    useEffect(() => {
        let cancelled = false
        setLoading(true)
        setError(null)

        fetchSkills()
            .then((data) => {
                if (!cancelled) setRows(data)
            })
            .catch((err) => {
                if (!cancelled) setError(err instanceof Error ? err.message : "Failed to load skills.")
            })
            .finally(() => {
                if (!cancelled) setLoading(false)
            })

        return () => {
            cancelled = true
        }
    }, [version])

    return (
        <SkillsContext.Provider value={{ rows, loading, error, refetch }}>{children}</SkillsContext.Provider>
    )
}

export function useSkillsData() {
    const ctx = useContext(SkillsContext)
    if (!ctx) throw new Error("useSkillsData must be used within a SkillsProvider")
    return ctx
}
