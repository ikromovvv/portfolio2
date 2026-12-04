import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { createJob, updateJob } from "@/lib/jobs-admin"
import { type JobInput, type JobRow } from "@/lib/jobs-repo"


interface JobFormProps {
    job?: JobRow
    onClose: () => void
    onSaved: () => void
}

function emptyForm(): JobInput {
    return {
        company: "",
        url: "",
        position_en: "",
        position_uz: "",
        position_ru: "",
        period_en: "",
        period_uz: "",
        period_ru: "",
        points_en: [],
        points_uz: [],
        points_ru: [],
        sort_order: 0,
    }
}

// Points are stored as text[] but edited as one bullet per line.
const toLines = (arr: string[]) => arr.join("\n")
const fromLines = (val: string) =>
    val
        .split("\n")
        .map((s) => s.trim())
        .filter(Boolean)

export function JobForm({ job, onClose, onSaved }: JobFormProps) {
    const [form, setForm] = useState<JobInput>(
        job
            ? {
                  company: job.company,
                  url: job.url,
                  position_en: job.position_en,
                  position_uz: job.position_uz,
                  position_ru: job.position_ru,
                  period_en: job.period_en,
                  period_uz: job.period_uz,
                  period_ru: job.period_ru,
                  points_en: job.points_en,
                  points_uz: job.points_uz,
                  points_ru: job.points_ru,
                  sort_order: job.sort_order,
              }
            : emptyForm()
    )
    const [saving, setSaving] = useState(false)
    const [error, setError] = useState<string | null>(null)

    const set = <K extends keyof JobInput>(key: K, value: JobInput[K]) =>
        setForm((f) => ({ ...f, [key]: value }))

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        setSaving(true)
        setError(null)
        const payload: JobInput = { ...form, sort_order: Number(form.sort_order) || 0 }
        try {
            if (job) {
                await updateJob(job.id, payload)
            } else {
                await createJob(payload)
            }
            onSaved()
        } catch {
            setError("Failed to save job.")
        } finally {
            setSaving(false)
        }
    }

    return (
        <form onSubmit={handleSubmit} className="space-y-5">
            <h2 className="text-lg font-semibold text-foreground">{job ? "Edit job" : "Add job"}</h2>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="space-y-1">
                    <label className="text-xs font-mono uppercase text-muted-foreground">Company</label>
                    <Input required value={form.company} onChange={(e) => set("company", e.target.value)} />
                </div>
                <div className="space-y-1">
                    <label className="text-xs font-mono uppercase text-muted-foreground">URL (optional)</label>
                    <Input value={form.url} onChange={(e) => set("url", e.target.value)} />
                </div>
                <div className="space-y-1">
                    <label className="text-xs font-mono uppercase text-muted-foreground">Sort order</label>
                    <Input
                        type="number"
                        value={form.sort_order}
                        onChange={(e) => set("sort_order", Number(e.target.value))}
                    />
                </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="space-y-1">
                    <label className="text-xs font-mono uppercase text-muted-foreground">Position (EN)</label>
                    <Input required value={form.position_en} onChange={(e) => set("position_en", e.target.value)} />
                </div>
                <div className="space-y-1">
                    <label className="text-xs font-mono uppercase text-muted-foreground">Position (UZ)</label>
                    <Input required value={form.position_uz} onChange={(e) => set("position_uz", e.target.value)} />
                </div>
                <div className="space-y-1">
                    <label className="text-xs font-mono uppercase text-muted-foreground">Position (RU)</label>
                    <Input required value={form.position_ru} onChange={(e) => set("position_ru", e.target.value)} />
                </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="space-y-1">
                    <label className="text-xs font-mono uppercase text-muted-foreground">Period (EN)</label>
                    <Input required value={form.period_en} onChange={(e) => set("period_en", e.target.value)} />
                </div>
                <div className="space-y-1">
                    <label className="text-xs font-mono uppercase text-muted-foreground">Period (UZ)</label>
                    <Input required value={form.period_uz} onChange={(e) => set("period_uz", e.target.value)} />
                </div>
                <div className="space-y-1">
                    <label className="text-xs font-mono uppercase text-muted-foreground">Period (RU)</label>
                    <Input required value={form.period_ru} onChange={(e) => set("period_ru", e.target.value)} />
                </div>
            </div>

            <div className="space-y-1">
                <label className="text-xs font-mono uppercase text-muted-foreground">
                    Points EN (one per line)
                </label>
                <Textarea
                    rows={4}
                    value={toLines(form.points_en)}
                    onChange={(e) => set("points_en", fromLines(e.target.value))}
                />
            </div>
            <div className="space-y-1">
                <label className="text-xs font-mono uppercase text-muted-foreground">
                    Points UZ (one per line)
                </label>
                <Textarea
                    rows={4}
                    value={toLines(form.points_uz)}
                    onChange={(e) => set("points_uz", fromLines(e.target.value))}
                />
            </div>
            <div className="space-y-1">
                <label className="text-xs font-mono uppercase text-muted-foreground">
                    Points RU (one per line)
                </label>
                <Textarea
                    rows={4}
                    value={toLines(form.points_ru)}
                    onChange={(e) => set("points_ru", fromLines(e.target.value))}
                />
            </div>

            {error && <p className="text-sm text-destructive">{error}</p>}

            <div className="flex justify-end gap-2 pt-2">
                <Button type="button" variant="outline" onClick={onClose}>
                    Cancel
                </Button>
                <Button type="submit" disabled={saving}>
                    {saving ? "Saving…" : "Save"}
                </Button>
            </div>
        </form>
    )
}
