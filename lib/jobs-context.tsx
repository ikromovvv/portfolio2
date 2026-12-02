import React, { createContext, useCallback, useContext, useEffect, useState } from "react"
import { fetchJobs, type JobRow } from "@/lib/jobs-repo"

interface JobsContextValue {
    rows: JobRow[]
    loading: boolean
    error: string | null
    refetch: () => void
}

const JobsContext = createContext<JobsContextValue | null>(null)

export function JobsProvider({ children }: { children: React.ReactNode }) {
    const [rows, setRows] = useState<JobRow[]>([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState<string | null>(null)
    const [version, setVersion] = useState(0)

    const refetch = useCallback(() => setVersion((v) => v + 1), [])

    useEffect(() => {
        let cancelled = false
        setLoading(true)
        setError(null)

        fetchJobs()
            .then((data) => {
                if (!cancelled) setRows(data)
            })
            .catch((err) => {
                if (!cancelled) setError(err instanceof Error ? err.message : "Failed to load jobs.")
            })
            .finally(() => {
                if (!cancelled) setLoading(false)
            })

        return () => {
            cancelled = true
        }
    }, [version])

    return <JobsContext.Provider value={{ rows, loading, error, refetch }}>{children}</JobsContext.Provider>
}

export function useJobsData() {
    const ctx = useContext(JobsContext)
    if (!ctx) throw new Error("useJobsData must be used within a JobsProvider")
    return ctx
}
