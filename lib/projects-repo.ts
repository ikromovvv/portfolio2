// Public, read-only side of the projects table (lightweight REST).
// Writes, uploads and admin auth live in lib/projects-admin.ts.
import { restSelect } from "@/lib/rest"
import type { Lang, ProjectItem } from "@/lib/i18n"

export interface ProjectRow {
    id: string
    title_en: string
    title_uz: string
    title_ru: string
    description_en: string
    description_uz: string
    description_ru: string
    tags: string[]
    github: string
    demo: string
    images: string[]
    sort_order: number
    created_at: string
}

export type ProjectInput = Omit<ProjectRow, "id" | "created_at">

export function toProjectItem(row: ProjectRow, lang: Lang): ProjectItem {
    return {
        title: row[`title_${lang}`],
        description: row[`description_${lang}`],
        tags: row.tags,
        github: row.github,
        demo: row.demo,
        image: row.images,
    }
}

export { projectSlug } from "@/lib/slug"

export function fetchProjects(): Promise<ProjectRow[]> {
    return restSelect<ProjectRow>("projects", "select=*&order=sort_order.asc,created_at.asc")
}
