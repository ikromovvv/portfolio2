import { useSyncExternalStore } from "react"

// Minimal client-side routing: the site is one page plus /projects/:slug.
// Vercel's rewrite already serves index.html for every non-/api path.

const listeners = new Set<() => void>()

function subscribe(listener: () => void) {
    listeners.add(listener)
    window.addEventListener("popstate", listener)
    return () => {
        listeners.delete(listener)
        window.removeEventListener("popstate", listener)
    }
}

export function usePathname(): string {
    return useSyncExternalStore(subscribe, () => window.location.pathname)
}

export function navigate(to: string) {
    const current = window.location.pathname + window.location.hash
    if (to === current) return
    window.history.pushState(null, "", to)
    listeners.forEach((listener) => listener())
}

/** Use as an anchor's onClick so normal clicks stay in the SPA while
 *  ctrl/cmd/middle clicks still open a new tab. */
export function linkHandler(to: string) {
    return (e: React.MouseEvent) => {
        if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
        e.preventDefault()
        navigate(to)
    }
}

export function matchProjectSlug(pathname: string): string | null {
    const m = pathname.match(/^\/projects\/([^/]+)\/?$/)
    return m ? decodeURIComponent(m[1]) : null
}
