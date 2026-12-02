import type { Session } from "@supabase/supabase-js"
import { supabase } from "@/lib/supabase"
import { uploadFile } from "@/lib/storage"
import type { Lang, ProjectItem } from "@/lib/i18n"

const TABLE = "projects"
const BUCKET = "project-images"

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

/** URL slug from the English title, e.g. "OXY Shop — CS2 Skins" -> "oxy-shop". */
export function projectSlug(row: Pick<ProjectRow, "id" | "title_en">): string {
    const base = (row.title_en || "").split(/\s+[—–-]\s+/)[0]
    const slug = base
        .toLowerCase()
        .normalize("NFKD")
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-+|-+$/g, "")
    return slug || row.id
}

export async function fetchProjects(): Promise<ProjectRow[]> {
    const { data, error } = await supabase
        .from(TABLE)
        .select("*")
        .order("sort_order", { ascending: true })
        .order("created_at", { ascending: true })

    if (error) throw error
    return data ?? []
}

export async function createProject(input: ProjectInput): Promise<ProjectRow> {
    const { data, error } = await supabase.from(TABLE).insert(input).select().single()
    if (error) throw error
    return data
}

export async function updateProject(id: string, input: ProjectInput): Promise<ProjectRow> {
    const { data, error } = await supabase.from(TABLE).update(input).eq("id", id).select().single()
    if (error) throw error
    return data
}

export async function deleteProject(id: string): Promise<void> {
    const { error } = await supabase.from(TABLE).delete().eq("id", id)
    if (error) throw error
}

export async function uploadProjectImage(file: File): Promise<string> {
    return uploadFile(BUCKET, file)
}

export async function signInAdmin(password: string): Promise<void> {
    const email = import.meta.env.VITE_ADMIN_EMAIL
    if (!email) throw new Error("VITE_ADMIN_EMAIL is not configured.")
    const { error } = await supabase.auth.signInWithPassword({ email, password })
    if (error) throw error
}

export async function signOutAdmin(): Promise<void> {
    await supabase.auth.signOut()
}

export async function getAdminSession(): Promise<Session | null> {
    const { data } = await supabase.auth.getSession()
    return data.session
}

export function onAdminAuthChange(cb: (session: Session | null) => void) {
    const { data } = supabase.auth.onAuthStateChange((_event, session) => cb(session))
    return () => data.subscription.unsubscribe()
}
