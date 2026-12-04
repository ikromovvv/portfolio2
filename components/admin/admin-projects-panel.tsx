import { useState } from "react"
import { Pencil, Plus, Trash2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import Modal from "@/components/ui/modal"
import { useProjectsData } from "@/lib/projects-context"
import { deleteProject } from "@/lib/projects-admin"
import { type ProjectRow } from "@/lib/projects-repo"
import { ProjectForm } from "@/components/admin/project-form"

export function AdminProjectsPanel() {
    const { rows, loading, refetch } = useProjectsData()
    const [formOpen, setFormOpen] = useState(false)
    const [editing, setEditing] = useState<ProjectRow | undefined>(undefined)
    const [deletingId, setDeletingId] = useState<string | null>(null)

    const openCreate = () => {
        setEditing(undefined)
        setFormOpen(true)
    }

    const openEdit = (row: ProjectRow) => {
        setEditing(row)
        setFormOpen(true)
    }

    const handleSaved = () => {
        setFormOpen(false)
        refetch()
    }

    const handleDelete = async (id: string) => {
        if (!window.confirm("Delete this project?")) return
        setDeletingId(id)
        try {
            await deleteProject(id)
            refetch()
        } finally {
            setDeletingId(null)
        }
    }

    return (
        <div className="space-y-4">
            <div className="flex justify-end">
                <Button size="sm" onClick={openCreate}>
                    <Plus className="h-4 w-4" />
                    Add project
                </Button>
            </div>

            {loading && <p className="text-sm text-muted-foreground">Loading…</p>}

            <div className="space-y-3">
                {rows.map((row) => (
                    <Card key={row.id} className="flex items-center justify-between gap-4 p-4">
                        <div className="min-w-0">
                            <p className="truncate font-medium text-foreground">{row.title_en}</p>
                            <p className="truncate text-xs text-muted-foreground">
                                {row.tags.join(", ") || "—"} · order {row.sort_order}
                            </p>
                        </div>
                        <div className="flex shrink-0 items-center gap-1">
                            <Button size="icon-sm" variant="ghost" aria-label="Edit" onClick={() => openEdit(row)}>
                                <Pencil className="h-4 w-4" />
                            </Button>
                            <Button
                                size="icon-sm"
                                variant="ghost"
                                aria-label="Delete"
                                disabled={deletingId === row.id}
                                onClick={() => handleDelete(row.id)}
                            >
                                <Trash2 className="h-4 w-4" />
                            </Button>
                        </div>
                    </Card>
                ))}
                {!loading && rows.length === 0 && <p className="text-sm text-muted-foreground">No projects yet.</p>}
            </div>

            <Modal isOpen={formOpen} onClose={() => setFormOpen(false)} className="max-w-3xl">
                <ProjectForm project={editing} onClose={() => setFormOpen(false)} onSaved={handleSaved} />
            </Modal>
        </div>
    )
}
