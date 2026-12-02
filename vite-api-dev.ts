import type { Plugin, ViteDevServer } from "vite"
import { loadEnv } from "vite"
import type { IncomingMessage, ServerResponse } from "node:http"

// Dev-only: run the Vercel functions in /api/*.ts under `vite dev`, so the
// contact form and keep-alive work locally the same way they do on Vercel.
export function vercelApiDev(): Plugin {
    return {
        name: "vercel-api-dev",
        apply: "serve",
        configureServer(server: ViteDevServer) {
            const env = loadEnv(server.config.mode, server.config.root, "")
            for (const [k, v] of Object.entries(env)) {
                if (process.env[k] === undefined) process.env[k] = v
            }

            server.middlewares.use(async (req: IncomingMessage, res: ServerResponse, next) => {
                const url = new URL(req.url ?? "/", "http://localhost")
                const m = url.pathname.match(/^\/api\/([a-z0-9-]+)\/?$/i)
                if (!m) return next()

                let mod: { default?: (req: unknown, res: unknown) => unknown }
                try {
                    mod = await server.ssrLoadModule(`/api/${m[1]}.ts`)
                } catch {
                    return next()
                }
                if (typeof mod.default !== "function") return next()

                const chunks: Buffer[] = []
                for await (const chunk of req) chunks.push(chunk as Buffer)
                const raw = Buffer.concat(chunks).toString("utf8")
                let body: unknown = raw
                if ((req.headers["content-type"] ?? "").includes("application/json") && raw) {
                    try { body = JSON.parse(raw) } catch { body = raw }
                }

                const vreq = { method: req.method, headers: req.headers, query: Object.fromEntries(url.searchParams), body }
                const vres = {
                    status(code: number) { res.statusCode = code; return vres },
                    setHeader(name: string, value: string) { res.setHeader(name, value); return vres },
                    json(data: unknown) { res.setHeader("Content-Type", "application/json; charset=utf-8"); res.end(JSON.stringify(data)) },
                    send(data: string) { res.end(data) },
                }
                try {
                    await mod.default(vreq, vres)
                } catch (e) {
                    server.config.logger.error(`[api] ${m[1]}: ${(e as Error).message}`)
                    if (!res.writableEnded) { res.statusCode = 500; res.end("Internal error") }
                }
            })
        },
    }
}
