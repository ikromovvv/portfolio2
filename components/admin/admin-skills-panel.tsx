import { useState } from "react"
import { Pencil, Plus, Trash2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import Modal from "@/components/ui/modal"
import { useSkillsData } from "@/lib/skills-context"
import { deleteSkill } from "@/lib/skills-admin"
import { type SkillRow } from "@/lib/skills-repo"
import { SkillForm } from "@/components/admin/skill-form"

const CATEGORY_LABELS: Record<SkillRow["category"], string> = {
    languages: "Languages",
    frameworks: "Frameworks & Libraries",
    tools: "Tools",
}

export function AdminSkillsPanel() {
    const { rows, loading, refetch } = useSkillsData()
    const [formOpen, setFormOpen] = useState(false)
    const [editing, setEditing] = useState<SkillRow | undefined>(undefined)
    const [deletingId, setDeletingId] = useState<string | null>(null)

    const openCreate = () => {
        setEditing(undefined)
        setFormOpen(true)
    }

    const openEdit = (row: SkillRow) => {
        setEditing(row)
        setFormOpen(true)
    }

    const handleSaved = () => {
        setFormOpen(false)
        refetch()
    }

    const handleDelete = async (id: string) => {
        if (!window.confirm("Delete this skill?")) return
        setDeletingId(id)
        try {
            await deleteSkill(id)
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
                    Add skill
                </Button>
            </div>

            {loading && <p className="text-sm text-muted-foreground">Loading…</p>}

            <div className="space-y-3">
                {rows.map((row) => (
                    <Card key={row.id} className="flex items-center justify-between gap-4 p-4">
                        <div className="flex min-w-0 items-center gap-3">
                            {row.icon_url && (
                                <img src={row.icon_url} alt="" className="h-8 w-8 shrink-0 object-contain" />
                            )}
                            <div className="min-w-0">
                                <p className="truncate font-medium text-foreground">{row.name}</p>
                                <p className="truncate text-xs text-muted-foreground">
                                    {CATEGORY_LABELS[row.category]} · order {row.sort_order}
                                </p>
                            </div>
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
                {!loading && rows.length === 0 && <p className="text-sm text-muted-foreground">No skills yet.</p>}
            </div>

            <Modal isOpen={formOpen} onClose={() => setFormOpen(false)} className="max-w-xl">
                <SkillForm skill={editing} onClose={() => setFormOpen(false)} onSaved={handleSaved} />
            </Modal>
        </div>
    )
}
