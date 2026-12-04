import { supabase } from "@/lib/supabase"

export interface CompressOptions {
    /** Longest side in px; larger images are scaled down. */
    maxSize?: number
    /** WebP quality, 0..1. */
    quality?: number
}

// Formats worth re-encoding. SVG stays vector, GIF may be animated.
const COMPRESSIBLE = new Set(["image/png", "image/jpeg", "image/webp", "image/bmp"])

/**
 * Re-encode a raster image as WebP (scaled to maxSize) in the browser before upload.
 * Screenshots straight from the OS are often 1–2 MB PNGs; this brings them to ~50–150 KB.
 * Returns the original file if it is not compressible or the result would not be smaller.
 */
export async function compressImage(file: File, { maxSize = 1600, quality = 0.82 }: CompressOptions = {}): Promise<File> {
    if (!COMPRESSIBLE.has(file.type) || typeof createImageBitmap !== "function") return file
    try {
        const bitmap = await createImageBitmap(file)
        const scale = Math.min(1, maxSize / Math.max(bitmap.width, bitmap.height))
        const width = Math.round(bitmap.width * scale)
        const height = Math.round(bitmap.height * scale)

        const canvas = document.createElement("canvas")
        canvas.width = width
        canvas.height = height
        const ctx = canvas.getContext("2d")
        if (!ctx) return file
        ctx.drawImage(bitmap, 0, 0, width, height)
        bitmap.close()

        const blob = await new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, "image/webp", quality))
        if (!blob || blob.type !== "image/webp" || blob.size >= file.size) return file
        const name = file.name.replace(/\.[^.]+$/, "") + ".webp"
        return new File([blob], name, { type: "image/webp" })
    } catch {
        return file
    }
}

export async function uploadFile(bucket: string, file: File, compress?: CompressOptions | false): Promise<string> {
    const toUpload = compress === false ? file : await compressImage(file, compress)
    const ext = toUpload.name.split(".").pop()
    const path = `${crypto.randomUUID()}.${ext}`
    const { error } = await supabase.storage.from(bucket).upload(path, toUpload, {
        contentType: toUpload.type || undefined,
        cacheControl: "31536000",
    })
    if (error) throw error
    return supabase.storage.from(bucket).getPublicUrl(path).data.publicUrl
}
