import { createClient } from "@supabase/supabase-js"

// Vercel Cron target (see "crons" in vercel.json). Supabase pauses free-tier
// projects after ~7 days without activity, which takes skills/projects/jobs
// offline. A tiny daily query keeps the project awake.

interface VercelRequest {
  headers: Record<string, string | string[] | undefined>
}

interface VercelResponse {
  status: (code: number) => VercelResponse
  json: (body: unknown) => void
}

export default async function handler(req: VercelRequest, res: VercelResponse) {
  // If CRON_SECRET is set in Vercel, it sends it as a Bearer token on cron calls.
  const secret = process.env.CRON_SECRET
  if (secret && req.headers.authorization !== `Bearer ${secret}`) {
    res.status(401).json({ ok: false, error: "unauthorized" })
    return
  }

  const url = process.env.VITE_SUPABASE_URL
  const key = process.env.VITE_SUPABASE_ANON_KEY
  if (!url || !key) {
    res.status(500).json({ ok: false, error: "Supabase env vars not set" })
    return
  }

  const supabase = createClient(url, key)
  const { error } = await supabase.from("skills").select("id").limit(1)

  if (error) {
    res.status(502).json({ ok: false, error: error.message.slice(0, 200) })
    return
  }

  res.status(200).json({ ok: true, at: new Date().toISOString() })
}
