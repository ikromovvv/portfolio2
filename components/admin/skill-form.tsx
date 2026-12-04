import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { createSkill, updateSkill, uploadSkillIcon } from "@/lib/skills-admin"
import { type SkillInput, type SkillRow } from "@/lib/skills-repo"

interface SkillFormProps {
    skill?: SkillRow
    onClose: () => void
    onSaved: () => void
}

const CATEGORIES: { id: SkillInput["category"]; label: string }[] = [
    { id: "languages", label: "Languages" },
    { id: "frameworks", label: "Frameworks & Libraries" },
    { id: "tools", label: "Tools" },
]

function emptyForm(): SkillInput {
    return { category: "languages", name: "", icon_url: "", sort_order: 0 }
}

export function SkillForm({ skill, onClose, onSaved }: SkillFormProps) {
    const [form, setForm] = useState<SkillInput>(
        skill
            ? {
                  category: skill.category,
                  name: skill.name,
                  icon_url: skill.icon_url,
                  sort_order: skill.sort_order,
              }
            : emptyForm()
    )
    const [uploading, setUploading] = useState(false)
    const [saving, setSaving] = useState(false)
    const [error, setError] = useState<string | null>(null)

    const handleFile = async (files: FileList | null) => {
        const file = files?.[0]
        if (!file) return
        setUploading(true)
        setError(null)
        try {
            const url = await uploadSkillIcon(file)
            setForm((f) => ({ ...f, icon_url: url }))
        } catch {
            setError("Icon upload failed.")
        } finally {
            setUploading(false)
        }
    }

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        setSaving(true)
        setError(null)
        const payload: SkillInput = { ...form, sort_order: Number(form.sort_order) || 0 }
        try {
            if (skill) {
                await updateSkill(skill.id, payload)
            } else {
                await createSkill(payload)
            }
            onSaved()
        } catch {
            setError("Failed to save skill.")
        } finally {
            setSaving(false)
        }
    }

    return (
        <form onSubmit={handleSubmit} className="space-y-5">
            <h2 className="text-lg font-semibold text-foreground">{skill ? "Edit skill" : "Add skill"}</h2>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="space-y-1">
                    <label className="text-xs font-mono uppercase text-muted-foreground">Category</label>
                    <select
                        required
                        value={form.category}
                        onChange={(e) =>
                            setForm((f) => ({ ...f, category: e.target.value as SkillInput["category"] }))
                        }
                        className="h-9 w-full rounded-md border border-input bg-transparent px-3 text-sm shadow-xs outline-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px]"
                    >
                        {CATEGORIES.map((c) => (
                            <option key={c.id} value={c.id}>
                                {c.label}
                            </option>
                        ))}
                    </select>
                </div>
                <div className="space-y-1">
                    <label className="text-xs font-mono uppercase text-muted-foreground">Name</label>
                    <Input
                        required
                        value={form.name}
                        onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                    />
                </div>
                <div className="space-y-1">
                    <label className="text-xs font-mono uppercase text-muted-foreground">Sort order</label>
                    <Input
                        type="number"
                        value={form.sort_order}
                        onChange={(e) => setForm((f) => ({ ...f, sort_order: Number(e.target.value) }))}
                    />
                </div>
            </div>

            <div className="space-y-2">
                <label className="text-xs font-mono uppercase text-muted-foreground">Icon</label>
                <input
                    type="file"
                    accept="image/*"
                    disabled={uploading}
                    onChange={(e) => handleFile(e.target.files)}
                    className="text-sm text-muted-foreground file:mr-3 file:rounded-md file:border file:border-border file:bg-transparent file:px-3 file:py-1.5 file:text-sm"
                />
                {uploading && <p className="text-xs text-muted-foreground">Uploading…</p>}
                {form.icon_url && (
                    <img
                        src={form.icon_url}
                        alt=""
                        className="h-12 w-12 rounded-md border border-border object-contain p-1"
                    />
                )}
            </div>

            {error && <p className="text-sm text-destructive">{error}</p>}

            <div className="flex justify-end gap-2 pt-2">
                <Button type="button" variant="outline" onClick={onClose}>
                    Cancel
                </Button>
                <Button type="submit" disabled={saving || uploading || !form.icon_url}>
                    {saving ? "Saving…" : "Save"}
                </Button>
            </div>
        </form>
    )
}
