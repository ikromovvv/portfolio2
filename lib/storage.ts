import { supabase } from "@/lib/supabase"

export async function uploadFile(bucket: string, file: File): Promise<string> {
    const ext = file.name.split(".").pop()
    const path = `${crypto.randomUUID()}.${ext}`
    const { error } = await supabase.storage.from(bucket).upload(path, file)
    if (error) throw error
    return supabase.storage.from(bucket).getPublicUrl(path).data.publicUrl
}
