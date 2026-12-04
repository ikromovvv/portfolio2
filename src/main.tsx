import React, { Suspense } from 'react'
import ReactDOM from 'react-dom/client'
import { ThemeProvider } from "@/components/theme-provider"
import { LanguageProvider } from "@/lib/i18n"
import { ProjectsProvider } from "@/lib/projects-context"
import { SkillsProvider } from "@/lib/skills-context"
import { JobsProvider } from "@/lib/jobs-context"
// Admin is only for the site owner: load it as a separate chunk on /admin.
const AdminApp = React.lazy(() => import("@/components/admin/admin-app").then((m) => ({ default: m.AdminApp })))
import { Analytics } from "@vercel/analytics/react"
import { trackVisit } from "@/lib/analytics"
import App from './App.tsx'
import './index.css'

const isAdmin = window.location.pathname.startsWith("/admin")

if (!isAdmin) {
  trackVisit()
}

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <Suspense fallback={null}>
      <ThemeProvider attribute="class" defaultTheme="dark" enableSystem disableTransitionOnChange>
        <LanguageProvider>
          <ProjectsProvider>
            <SkillsProvider>
              <JobsProvider>
                {isAdmin ? <AdminApp /> : <App />}
              </JobsProvider>
            </SkillsProvider>
          </ProjectsProvider>
        </LanguageProvider>
      </ThemeProvider>
    </Suspense>
    <Analytics />
  </React.StrictMode>,
)
