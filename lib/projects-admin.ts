// Admin-only: project writes, image uploads and the admin session.
// Uses supabase-js, so only import this from components/admin/* (lazy chunk).
import type { Session } from "@supabase/supabase-js"
import { supabase } from "@/lib/supabase"
import { uploadFile } from "@/lib/storage"
import type { ProjectInput, ProjectRow } from "@/lib/projects-repo"

const TABLE = "projects"
const BUCKET = "project-images"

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
