import React, { createContext, useCallback, useContext, useEffect, useState } from "react"
import { fetchProjects, type ProjectRow } from "@/lib/projects-repo"

interface ProjectsContextValue {
    rows: ProjectRow[]
    loading: boolean
    error: string | null
    refetch: () => void
}

const ProjectsContext = createContext<ProjectsContextValue | null>(null)

export function ProjectsProvider({ children }: { children: React.ReactNode }) {
    const [rows, setRows] = useState<ProjectRow[]>([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState<string | null>(null)
    const [version, setVersion] = useState(0)

    const refetch = useCallback(() => setVersion((v) => v + 1), [])

    useEffect(() => {
        let cancelled = false
        setLoading(true)
        setError(null)

        fetchProjects()
            .then((data) => {
                if (!cancelled) setRows(data)
            })
            .catch((err) => {
                if (!cancelled) setError(err instanceof Error ? err.message : "Failed to load projects.")
            })
            .finally(() => {
                if (!cancelled) setLoading(false)
            })

        return () => {
            cancelled = true
        }
    }, [version])

    return (
        <ProjectsContext.Provider value={{ rows, loading, error, refetch }}>
            {children}
        </ProjectsContext.Provider>
    )
}

export function useProjectsData() {
    const ctx = useContext(ProjectsContext)
    if (!ctx) throw new Error("useProjectsData must be used within a ProjectsProvider")
    return ctx
}
