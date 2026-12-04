// Public, read-only side of the skills table (lightweight REST).
// Writes and icon uploads live in lib/skills-admin.ts.
import { restSelect } from "@/lib/rest"
import type { SkillCategory } from "@/lib/i18n"

export interface SkillRow {
    id: string
    category: SkillCategory["id"]
    name: string
    icon_url: string
    sort_order: number
    created_at: string
}

export type SkillInput = Omit<SkillRow, "id" | "created_at">

export function fetchSkills(): Promise<SkillRow[]> {
    return restSelect<SkillRow>("skills", "select=*&order=category.asc,sort_order.asc")
}
