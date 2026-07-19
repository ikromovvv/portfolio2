"use client"

import { LANGS, useLanguage } from "@/lib/i18n"
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

export function LanguageSwitcher() {
    const { lang, setLang } = useLanguage()

    return (
        <DropdownMenu>
            <DropdownMenuTrigger asChild>
                <button
                    type="button"
                    aria-label="Change language"
                    className="inline-flex h-9 items-center justify-center gap-1 rounded-md px-2.5 text-sm font-mono text-foreground/80 transition-colors hover:bg-accent/50 hover:text-foreground"
                >
                    {lang.toUpperCase()}
                </button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="min-w-[6rem]">
                {LANGS.map((l) => (
                    <DropdownMenuItem
                        key={l.code}
                        onSelect={() => setLang(l.code)}
                        className={`font-mono text-sm ${lang === l.code ? "text-primary" : ""}`}
                    >
                        {l.label}
                    </DropdownMenuItem>
                ))}
            </DropdownMenuContent>
        </DropdownMenu>
    )
}