// Tiny Supabase REST (PostgREST) client for the public site.
// The visitor-facing pages only read three tables and log a visit, so they
// use plain fetch instead of @supabase/supabase-js (which ships auth,
// storage and realtime code). The admin panel still uses supabase-js; it is
// a separate lazily loaded chunk.

const URL_BASE = import.meta.env.VITE_SUPABASE_URL as string | undefined
const ANON_KEY = import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined

function headers(extra?: Record<string, string>): HeadersInit {
    return {
        apikey: ANON_KEY ?? "",
        Authorization: `Bearer ${ANON_KEY ?? ""}`,
        ...extra,
    }
}

async function failure(res: Response): Promise<Error> {
    const body = await res.json().catch(() => null)
    return new Error(body?.message || `${res.status} ${res.statusText}`)
}

/** GET /rest/v1/<table>?<query>, e.g. restSelect("skills", "select=*&order=sort_order.asc") */
export async function restSelect<T>(table: string, query: string): Promise<T[]> {
    if (!URL_BASE || !ANON_KEY) throw new Error("Supabase env vars are not set.")
    const res = await fetch(`${URL_BASE}/rest/v1/${table}?${query}`, { headers: headers() })
    if (!res.ok) throw await failure(res)
    return res.json()
}

/** POST a row; returns nothing (Prefer: return=minimal), so no SELECT policy is needed. */
export async function restInsert(table: string, row: Record<string, unknown>): Promise<void> {
    if (!URL_BASE || !ANON_KEY) throw new Error("Supabase env vars are not set.")
    const res = await fetch(`${URL_BASE}/rest/v1/${table}`, {
        method: "POST",
        headers: headers({ "Content-Type": "application/json", Prefer: "return=minimal" }),
        body: JSON.stringify(row),
        keepalive: true,
    })
    if (!res.ok) throw await failure(res)
}
