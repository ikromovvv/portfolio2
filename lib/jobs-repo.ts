// Public, read-only side of the jobs table (lightweight REST).
// Writes live in lib/jobs-admin.ts.
import { restSelect } from "@/lib/rest"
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

export function fetchJobs(): Promise<JobRow[]> {
    return restSelect<JobRow>(TABLE, "select=*&order=sort_order.asc")
}
