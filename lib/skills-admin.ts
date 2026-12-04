// Admin-only: skill writes and icon uploads (supabase-js, lazy admin chunk).
import { supabase } from "@/lib/supabase"
import { uploadFile } from "@/lib/storage"
import type { SkillInput, SkillRow } from "@/lib/skills-repo"

const TABLE = "skills"
const BUCKET = "skill-icons"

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
