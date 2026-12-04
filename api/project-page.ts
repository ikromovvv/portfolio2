import { createClient } from "@supabase/supabase-js"
// ".js" is required: the project is ESM and Node won't resolve extensionless paths on Vercel.
import { projectSlug } from "../lib/slug.js"

// Served for /projects/:slug (see vercel.json). Link previews (Telegram,
// LinkedIn, X, ...) don't run JavaScript, so the SPA's index.html would give
// every project the same generic card. This returns the same index.html with
// the project's own title, description and screenshot in the meta tags; the
// React app then boots exactly as before.

interface VercelRequest {
    headers: Record<string, string | string[] | undefined>
    query: Record<string, string | string[] | undefined>
}

interface VercelResponse {
    status: (code: number) => VercelResponse
    setHeader: (name: string, value: string) => void
    send: (body: string) => void
}

const SITE = "https://portfolio2-seven-fawn.vercel.app"

function esc(s: string): string {
    return s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
}

function setMeta(html: string, attr: "name" | "property", key: string, value: string): string {
    const re = new RegExp(`(<meta\\s+${attr}="${key.replace(/[:.]/g, "\\$&")}"\\s+content=")[^"]*(")`)
    return re.test(html) ? html.replace(re, `$1${esc(value)}$2`) : html
}

export default async function handler(req: VercelRequest, res: VercelResponse) {
    const slug = String(req.query.slug ?? "")
    const host = String(req.headers["x-forwarded-host"] ?? req.headers.host ?? "")
    const proto = String(req.headers["x-forwarded-proto"] ?? (host.startsWith("localhost") ? "http" : "https"))
    const origin = host ? `${proto}://${host}` : SITE

    let html: string
    try {
        const r = await fetch(`${origin}/index.html`)
        if (!r.ok) throw new Error(String(r.status))
        html = await r.text()
    } catch {
        res.status(502).send("Could not load the page shell.")
        return
    }

    try {
        const url = process.env.VITE_SUPABASE_URL
        const key = process.env.VITE_SUPABASE_ANON_KEY
        if (url && key && slug) {
            const { data } = await createClient(url, key)
                .from("projects")
                .select("id,title_en,description_en,images")
            const row = (data ?? []).find((p) => projectSlug(p) === slug || p.id === slug)
            if (row) {
                const title = `${row.title_en} — Sardor Ikromov`
                const desc = String(row.description_en ?? "").slice(0, 300)
                const pageUrl = `${SITE}/projects/${encodeURIComponent(slug)}`
                const first = (row.images as string[] | null)?.[0]
                const image = first ? (first.startsWith("http") ? first : `${SITE}${first}`) : `${SITE}/og-image.png`

                html = html.replace(/<title>[^<]*<\/title>/, `<title>${esc(title)}</title>`)
                html = html.replace(/(<link rel="canonical" href=")[^"]*(")/, `$1${esc(pageUrl)}$2`)
                html = setMeta(html, "name", "description", desc)
                html = setMeta(html, "property", "og:type", "article")
                html = setMeta(html, "property", "og:title", title)
                html = setMeta(html, "property", "og:description", desc)
                html = setMeta(html, "property", "og:url", pageUrl)
                html = setMeta(html, "property", "og:image", image)
                html = setMeta(html, "property", "og:image:alt", row.title_en)
                html = setMeta(html, "name", "twitter:title", title)
                html = setMeta(html, "name", "twitter:description", desc)
                html = setMeta(html, "name", "twitter:image", image)
                // Screenshot size differs from the default 1200x630 card.
                html = html.replace(/\s*<meta property="og:image:(width|height)"[^>]*>/g, "")
            }
        }
    } catch {
        // Fall back to the generic card; the page itself still works.
    }

    res.setHeader("Content-Type", "text/html; charset=utf-8")
    res.setHeader("Cache-Control", "public, s-maxage=600, stale-while-revalidate=86400")
    res.status(200).send(html)
}
