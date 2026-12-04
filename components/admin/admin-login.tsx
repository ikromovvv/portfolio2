import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { signInAdmin } from "@/lib/projects-admin"

export function AdminLogin() {
    const [password, setPassword] = useState("")
    const [error, setError] = useState<string | null>(null)
    const [submitting, setSubmitting] = useState(false)

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        setSubmitting(true)
        setError(null)
        try {
            await signInAdmin(password)
        } catch {
            setError("Incorrect password.")
        } finally {
            setSubmitting(false)
        }
    }

    return (
        <div className="flex min-h-screen items-center justify-center bg-background px-4">
            <form
                onSubmit={handleSubmit}
                className="w-full max-w-xs space-y-4 rounded-md border border-border bg-card p-6"
            >
                <div className="flex flex-col items-center gap-2 pb-2">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-border font-mono text-base text-foreground">
                        S
                    </span>
                    <h1 className="text-sm font-mono uppercase tracking-widest text-muted-foreground">
                        Admin
                    </h1>
                </div>

                <Input
                    type="password"
                    autoFocus
                    placeholder="Password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    aria-invalid={!!error}
                />

                {error && <p className="text-sm text-destructive">{error}</p>}

                <Button type="submit" className="w-full" disabled={submitting || !password}>
                    {submitting ? "Signing in…" : "Sign in"}
                </Button>
            </form>
        </div>
    )
}
