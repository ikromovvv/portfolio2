import { useEffect, useState } from "react"
import { getAdminSession, onAdminAuthChange } from "@/lib/projects-admin"
import { AdminLogin } from "@/components/admin/admin-login"
import { AdminDashboard } from "@/components/admin/admin-dashboard"

export function AdminApp() {
    const [checking, setChecking] = useState(true)
    const [signedIn, setSignedIn] = useState(false)

    useEffect(() => {
        getAdminSession().then((session) => {
            setSignedIn(!!session)
            setChecking(false)
        })
        return onAdminAuthChange((session) => setSignedIn(!!session))
    }, [])

    if (checking) {
        return <div className="min-h-screen bg-background" />
    }

    return signedIn ? <AdminDashboard /> : <AdminLogin />
}
