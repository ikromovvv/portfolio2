// Admin-only: job writes (supabase-js, lazy admin chunk).
import { supabase } from "@/lib/supabase"
import type { JobInput, JobRow } from "@/lib/jobs-repo"

const TABLE = "jobs"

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
