import { supabase } from "@/lib/supabase"
import type { Job, Lang } from "@/lib/i18n"

const TABLE = "jobs"

export interface JobRow {
    id: string
    company: string
    url: string
    position_en: string
    position_uz: string
    position_ru: string
    period_en: string
    period_uz: string
    period_ru: string
    points_en: string[]
    points_uz: string[]
    points_ru: string[]
    sort_order: number
    created_at: string
}

export type JobInput = Omit<JobRow, "id" | "created_at">

export function toJob(row: JobRow, lang: Lang): Job {
    return {
        company: row.company,
        url: row.url || undefined,
        position: row[`position_${lang}`],
        period: row[`period_${lang}`],
        points: row[`points_${lang}`],
    }
}

export async function fetchJobs(): Promise<JobRow[]> {
    const { data, error } = await supabase
        .from(TABLE)
        .select("*")
        .order("sort_order", { ascending: true })

    if (error) throw error
    return data ?? []
}

export async function createJob(input: JobInput): Promise<JobRow> {
    const { data, error } = await supabase.from(TABLE).insert(input).select().single()
    if (error) throw error
    return data
}

export async function updateJob(id: string, input: JobInput): Promise<JobRow> {
    const { data, error } = await supabase.from(TABLE).update(input).eq("id", id).select().single()
    if (error) throw error
    return data
}

export async function deleteJob(id: string): Promise<void> {
    const { error } = await supabase.from(TABLE).delete().eq("id", id)
    if (error) throw error
}
