import { restInsert } from "@/lib/rest"

const SESSION_KEY = "site_visit_logged"

/**
 * Logs one row per browser session to `public.site_visits`.
 * If the page was opened with `?ref=telegram`, the visit is tagged as
 * coming from the Telegram channel link — this is how we know how many
 * people came in from https://t.me/ikromovl9.
 */
export function trackVisit() {
  try {
    if (sessionStorage.getItem(SESSION_KEY)) return
    sessionStorage.setItem(SESSION_KEY, "1")

    const params = new URLSearchParams(window.location.search)
    const source = params.get("ref") === "telegram" ? "telegram" : "direct"

    restInsert("site_visits", { source, path: window.location.pathname }).catch((error) => {
      console.warn("trackVisit insert failed", error)
    })
  } catch (err) {
    console.warn("trackVisit failed", err)
  }
}
