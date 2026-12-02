/** URL slug from a project's English title, e.g. "OXY Shop — CS2 Skins" -> "oxy-shop".
 *  Dependency-free so both the client and the /api functions can import it. */
export function projectSlug(row: { id: string; title_en: string }): string {
    const base = (row.title_en || "").split(/\s+[—–-]\s+/)[0]
    const slug = base
        .toLowerCase()
        .normalize("NFKD")
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-+|-+$/g, "")
    return slug || row.id
}
