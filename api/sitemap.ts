import { createClient } from "@supabase/supabase-js"
// ".js" is required: the project is ESM and Node won't resolve extensionless paths on Vercel.
import { projectSlug } from "../lib/slug.js"

// Served at /sitemap.xml (see vercel.json). Built from the projects table on
// each request, so new projects show up without a redeploy.

interface VercelRequest {
    headers: Record<string, string | string[] | undefined>
}

interface VercelResponse {
    status: (code: number) => VercelResponse
    setHeader: (name: string, value: string) => void
    send: (body: string) => void
}

const SITE = "https://portfolio2-seven-fawn.vercel.app"

export default async function handler(_req: VercelRequest, res: VercelResponse) {
    const urls: { loc: string; lastmod?: string; priority: string }[] = [
        { loc: `${SITE}/`, priority: "1.0" },
    ]

    const url = process.env.VITE_SUPABASE_URL
    const key = process.env.VITE_SUPABASE_ANON_KEY
    if (url && key) {
        const { data } = await createClient(url, key)
            .from("projects")
            .select("id,title_en,created_at")
            .order("sort_order", { ascending: true })
        for (const row of data ?? []) {
            urls.push({
                loc: `${SITE}/projects/${encodeURIComponent(projectSlug(row))}`,
                lastmod: row.created_at?.slice(0, 10),
                priority: "0.8",
            })
        }
    }

    const xml =
        `<?xml version="1.0" encoding="UTF-8"?>\n` +
        `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
        urls
            .map((u) => `  <url><loc>${u.loc}</loc>${u.lastmod ? `<lastmod>${u.lastmod}</lastmod>` : ""}<priority>${u.priority}</priority></url>`)
            .join("\n") +
        `\n</urlset>\n`

    res.setHeader("Content-Type", "application/xml; charset=utf-8")
    res.setHeader("Cache-Control", "public, s-maxage=3600, stale-while-revalidate=86400")
    res.status(200).send(xml)
}
