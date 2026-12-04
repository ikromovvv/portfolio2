import { useState } from "react"
import { Button } from "@/components/ui/button"
import { signOutAdmin } from "@/lib/projects-admin"

import { AdminProjectsPanel } from "@/components/admin/admin-projects-panel"
import { AdminSkillsPanel } from "@/components/admin/admin-skills-panel"
import { AdminJobsPanel } from "@/components/admin/admin-jobs-panel"

const TABS = [
    { id: "projects", label: "Projects" },
    { id: "skills", label: "Skills" },
    { id: "experience", label: "Experience" },
] as const

type Tab = (typeof TABS)[number]["id"]

export function AdminDashboard() {
    const [tab, setTab] = useState<Tab>("projects")

    return (
        <div className="min-h-screen bg-background px-4 py-10 sm:px-8">
            <div className="mx-auto max-w-4xl space-y-6">
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-1 rounded-md border border-border p-1">
                        {TABS.map((t) => (
                            <button
                                key={t.id}
                                onClick={() => setTab(t.id)}
                                className={`rounded-sm px-3 py-1.5 text-sm font-medium transition-colors ${
                                    tab === t.id
                                        ? "bg-primary text-primary-foreground"
                                        : "text-muted-foreground hover:text-foreground"
                                }`}
                            >
                                {t.label}
                            </button>
                        ))}
                    </div>
                    <Button size="sm" variant="outline" onClick={() => signOutAdmin()}>
                        Sign out
                    </Button>
                </div>

                {tab === "projects" && <AdminProjectsPanel />}
                {tab === "skills" && <AdminSkillsPanel />}
                {tab === "experience" && <AdminJobsPanel />}
            </div>
        </div>
    )
}
