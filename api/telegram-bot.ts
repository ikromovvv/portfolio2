import { createClient } from "@supabase/supabase-js"

// Vercel serverless function (Node runtime). This is the webhook target for
// the *stats* Telegram bot — a separate bot from the one used by the contact
// form. It answers /stats with visit counts pulled from public.site_visits.

interface VercelRequest {
  method?: string
  body: any
}

interface VercelResponse {
  status: (code: number) => VercelResponse
  send: (body: string) => void
  json: (body: unknown) => void
}

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== "POST") {
    res.status(200).send("OK")
    return
  }

  const botToken = process.env.TELEGRAM_STATS_BOT_TOKEN
  if (!botToken) {
    res.status(500).send("Bot token not configured")
    return
  }

  const update = typeof req.body === "string" ? JSON.parse(req.body) : req.body
  const message = update?.message
  const chatId = message?.chat?.id
  const text: string = (message?.text ?? "").trim()

  if (!chatId) {
    res.status(200).send("OK")
    return
  }

  let replyText: string | null = null

  if (text === "/start") {
    replyText =
      "Salom! Bu bot sayt statistikasini kuzatib boradi.\n\n/stats — joriy statistikani ko'rish"
  } else if (text === "/stats") {
    const supabaseUrl = process.env.VITE_SUPABASE_URL
    const supabaseKey = process.env.VITE_SUPABASE_ANON_KEY

    if (!supabaseUrl || !supabaseKey) {
      replyText = "Supabase sozlanmagan."
    } else {
      const supabase = createClient(supabaseUrl, supabaseKey)

      const [{ count: total }, { count: telegram }, { count: last24h }] = await Promise.all([
        supabase.from("site_visits").select("*", { count: "exact", head: true }),
        supabase
          .from("site_visits")
          .select("*", { count: "exact", head: true })
          .eq("source", "telegram"),
        supabase
          .from("site_visits")
          .select("*", { count: "exact", head: true })
          .gte("created_at", new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString()),
      ])

      replyText = [
        "📊 Sayt statistikasi",
        "",
        `Jami tashriflar: ${total ?? 0}`,
        `Oxirgi 24 soat: ${last24h ?? 0}`,
        `Telegram kanal linki orqali: ${telegram ?? 0}`,
      ].join("\n")
    }
  }

  if (replyText) {
    await fetch(`https://api.telegram.org/bot${botToken}/sendMessage`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ chat_id: chatId, text: replyText }),
    })
  }

  res.status(200).send("OK")
}
