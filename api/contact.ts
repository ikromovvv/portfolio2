// Vercel serverless function: contact form -> Telegram.
// The bot token stays on the server (it used to be bundled into the client
// as VITE_TELEGRAM_BOT_TOKEN, which exposed it to every visitor).

interface VercelRequest {
    method?: string
    body: unknown
}

interface VercelResponse {
    status: (code: number) => VercelResponse
    json: (body: unknown) => void
}

const LIMITS = { name: 100, email: 200, phone: 40, username: 100, message: 4000 } as const
type Field = keyof typeof LIMITS

export default async function handler(req: VercelRequest, res: VercelResponse) {
    if (req.method !== "POST") {
        res.status(405).json({ success: false, error: "Method not allowed" })
        return
    }

    const token = process.env.TELEGRAM_BOT_TOKEN || process.env.VITE_TELEGRAM_BOT_TOKEN
    const chatId = process.env.TELEGRAM_CHAT_ID || process.env.VITE_TELEGRAM_CHAT_ID
    if (!token || !chatId) {
        res.status(500).json({ success: false, error: "Telegram is not configured" })
        return
    }

    let body: Record<string, unknown>
    try {
        body = (typeof req.body === "string" ? JSON.parse(req.body) : req.body) as Record<string, unknown>
    } catch {
        res.status(400).json({ success: false, error: "Invalid JSON" })
        return
    }

    const data = {} as Record<Field, string>
    for (const key of Object.keys(LIMITS) as Field[]) {
        data[key] = String(body?.[key] ?? "").trim().slice(0, LIMITS[key])
    }
    // Honeypot: real users never fill the hidden "website" field.
    if (String(body?.website ?? "").trim()) {
        res.status(200).json({ success: true })
        return
    }
    if (!data.name || !data.message) {
        res.status(400).json({ success: false, error: "Name and message are required" })
        return
    }

    const text = [
        "New Message from Portfolio:",
        `Name: ${data.name}`,
        `Email: ${data.email || "-"}`,
        `Phone: ${data.phone || "-"}`,
        `Username: ${data.username || "-"}`,
        `Message: ${data.message}`,
    ].join("\n")

    try {
        const tg = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ chat_id: chatId, text }),
        })
        if (!tg.ok) {
            res.status(502).json({ success: false, error: "Failed to send message to Telegram." })
            return
        }
        res.status(200).json({ success: true, message: "Message sent successfully!" })
    } catch {
        res.status(502).json({ success: false, error: "Failed to reach Telegram." })
    }
}
