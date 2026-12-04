import { supabase } from "@/lib/supabase"
import { uploadFile } from "@/lib/storage"
import type { SkillCategory } from "@/lib/i18n"

const TABLE = "skills"
const BUCKET = "skill-icons"

export interface SkillRow {
    id: string
    category: SkillCategory["id"]
    name: string
    icon_url: string
    sort_order: number
    created_at: string
}

export type SkillInput = Omit<SkillRow, "id" | "created_at">

export async function fetchSkills(): Promise<SkillRow[]> {
    const { data, error } = await supabase
        .from(TABLE)
        .select("*")
        .order("category", { ascending: true })
        .order("sort_order", { ascending: true })

    if (error) throw error
    return data ?? []
}

export async function createSkill(input: SkillInput): Promise<SkillRow> {
    const { data, error } = await supabase.from(TABLE).insert(input).select().single()
    if (error) throw error
    return data
}

export async function updateSkill(id: string, input: SkillInput): Promise<SkillRow> {
    const { data, error } = await supabase.from(TABLE).update(input).eq("id", id).select().single()
    if (error) throw error
    return data
}

export async function deleteSkill(id: string): Promise<void> {
    const { error } = await supabase.from(TABLE).delete().eq("id", id)
    if (error) throw error
}

export async function uploadSkillIcon(file: File): Promise<string> {
    // Icons render at ~20px; 256px is plenty even for high-DPI screens.
    return uploadFile(BUCKET, file, { maxSize: 256, quality: 0.9 })
}
