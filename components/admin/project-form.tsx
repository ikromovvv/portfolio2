import { useState } from "react"
import { X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { createProject, updateProject, uploadProjectImage } from "@/lib/projects-admin"
import { type ProjectInput, type ProjectRow } from "@/lib/projects-repo"

interface ProjectFormProps {
    project?: ProjectRow
    onClose: () => void
    onSaved: () => void
}

function emptyForm(): ProjectInput {
    return {
        title_en: "",
        title_uz: "",
        title_ru: "",
        description_en: "",
        description_uz: "",
        description_ru: "",
        tags: [],
        github: "",
        demo: "",
        images: [],
        sort_order: 0,
    }
}

export function ProjectForm({ project, onClose, onSaved }: ProjectFormProps) {
    const [form, setForm] = useState<ProjectInput>(
        project
            ? {
                  title_en: project.title_en,
                  title_uz: project.title_uz,
                  title_ru: project.title_ru,
                  description_en: project.description_en,
                  description_uz: project.description_uz,
                  description_ru: project.description_ru,
                  tags: project.tags,
                  github: project.github,
                  demo: project.demo,
                  images: project.images,
                  sort_order: project.sort_order,
              }
            : emptyForm()
    )
    const [tagsInput, setTagsInput] = useState(form.tags.join(", "))
    const [uploading, setUploading] = useState(false)
    const [saving, setSaving] = useState(false)
    const [error, setError] = useState<string | null>(null)

    const field = (key: keyof ProjectInput) => ({
        value: form[key] as string,
        onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
            setForm((f) => ({ ...f, [key]: e.target.value })),
    })

    const handleFiles = async (files: FileList | null) => {
        if (!files || files.length === 0) return
        setUploading(true)
        setError(null)
        try {
            const urls = await Promise.all(Array.from(files).map(uploadProjectImage))
            setForm((f) => ({ ...f, images: [...f.images, ...urls] }))
        } catch {
            setError("Image upload failed.")
        } finally {
            setUploading(false)
        }
    }

    const removeImage = (url: string) => {
        setForm((f) => ({ ...f, images: f.images.filter((img) => img !== url) }))
    }

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        setSaving(true)
        setError(null)
        const payload: ProjectInput = {
            ...form,
            tags: tagsInput
                .split(",")
                .map((tag) => tag.trim())
                .filter(Boolean),
            sort_order: Number(form.sort_order) || 0,
        }
        try {
            if (project) {
                await updateProject(project.id, payload)
            } else {
                await createProject(payload)
            }
            onSaved()
        } catch {
            setError("Failed to save project.")
        } finally {
            setSaving(false)
        }
    }

    return (
        <form onSubmit={handleSubmit} className="space-y-5">
            <h2 className="text-lg font-semibold text-foreground">
                {project ? "Edit project" : "Add project"}
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="space-y-1">
                    <label className="text-xs font-mono uppercase text-muted-foreground">Title (EN)</label>
                    <Input required {...field("title_en")} />
                </div>
                <div className="space-y-1">
                    <label className="text-xs font-mono uppercase text-muted-foreground">Title (UZ)</label>
                    <Input required {...field("title_uz")} />
                </div>
                <div className="space-y-1">
                    <label className="text-xs font-mono uppercase text-muted-foreground">Title (RU)</label>
                    <Input required {...field("title_ru")} />
                </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="space-y-1">
                    <label className="text-xs font-mono uppercase text-muted-foreground">Description (EN)</label>
                    <Textarea required rows={4} {...field("description_en")} />
                </div>
                <div className="space-y-1">
                    <label className="text-xs font-mono uppercase text-muted-foreground">Description (UZ)</label>
                    <Textarea required rows={4} {...field("description_uz")} />
                </div>
                <div className="space-y-1">
                    <label className="text-xs font-mono uppercase text-muted-foreground">Description (RU)</label>
                    <Textarea required rows={4} {...field("description_ru")} />
                </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="space-y-1">
                    <label className="text-xs font-mono uppercase text-muted-foreground">GitHub URL</label>
                    <Input {...field("github")} />
                </div>
                <div className="space-y-1">
                    <label className="text-xs font-mono uppercase text-muted-foreground">Demo URL</label>
                    <Input {...field("demo")} />
                </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="space-y-1">
                    <label className="text-xs font-mono uppercase text-muted-foreground">Tags (comma separated)</label>
                    <Input value={tagsInput} onChange={(e) => setTagsInput(e.target.value)} />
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
                <label className="text-xs font-mono uppercase text-muted-foreground">Images</label>
                <input
                    type="file"
                    accept="image/*"
                    multiple
                    disabled={uploading}
                    onChange={(e) => handleFiles(e.target.files)}
                    className="text-sm text-muted-foreground file:mr-3 file:rounded-md file:border file:border-border file:bg-transparent file:px-3 file:py-1.5 file:text-sm"
                />
                {uploading && <p className="text-xs text-muted-foreground">Uploading…</p>}
                {form.images.length > 0 && (
                    <div className="flex flex-wrap gap-2 pt-1">
                        {form.images.map((url) => (
                            <div key={url} className="relative">
                                <img src={url} alt="" className="h-16 w-16 rounded-md object-cover border border-border" />
                                <button
                                    type="button"
                                    onClick={() => removeImage(url)}
                                    aria-label="Remove image"
                                    className="absolute -right-1.5 -top-1.5 flex h-5 w-5 items-center justify-center rounded-full bg-destructive text-white"
                                >
                                    <X className="h-3 w-3" />
                                </button>
                            </div>
                        ))}
                    </div>
                )}
            </div>

            {error && <p className="text-sm text-destructive">{error}</p>}

            <div className="flex justify-end gap-2 pt-2">
                <Button type="button" variant="outline" onClick={onClose}>
                    Cancel
                </Button>
                <Button type="submit" disabled={saving || uploading}>
                    {saving ? "Saving…" : "Save"}
                </Button>
            </div>
        </form>
    )
}
