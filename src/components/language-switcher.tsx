"use client"

import { Languages } from "lucide-react"
import { locales } from "@/app/constants/content"
import { useLanguage } from "@/app/providers/language"
import { cn } from "@/lib/utils"

// Seletor PT | EN em pílula. A escolha fica salva no localStorage pelo LanguageProvider.
export function LanguageSwitcher({ className }: { className?: string }) {
  const { locale, setLocale, t } = useLanguage()

  return (
    <div
      role="group"
      aria-label={t.ui.nav.language}
      className={cn("inline-flex items-center gap-1 rounded-full border border-line bg-surface/70 p-1", className)}
    >
      <Languages aria-hidden="true" className="mx-1.5 hidden size-4 text-ink-muted sm:block" strokeWidth={1.5} />
      {locales.map((option) => {
        const active = option.id === locale
        return (
          <button
            key={option.id}
            type="button"
            lang={option.id}
            aria-pressed={active}
            aria-label={option.name}
            title={option.name}
            onClick={() => setLocale(option.id)}
            className={cn(
              "inline-flex min-h-9 min-w-10 items-center justify-center rounded-full px-2.5 text-xs font-semibold tracking-[0.06em] transition-colors duration-200",
              active
                ? "bg-brand-gradient text-white shadow-[0_6px_18px_-6px_rgba(124,58,237,0.8)]"
                : "text-ink-secondary hover:text-ink"
            )}
          >
            {option.label}
          </button>
        )
      })}
    </div>
  )
}
