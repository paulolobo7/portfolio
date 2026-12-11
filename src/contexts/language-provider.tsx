import { useEffect, useMemo, useState, type ReactNode } from "react"
import { content, defaultLocale, locales } from "@/constants/content"
import type { Locale } from "@/constants/types"
import { LanguageContext, type LanguageContextValue } from "./language-context"

/** Chave usada para lembrar o idioma escolhido entre as visitas */
export const LOCALE_STORAGE_KEY = "portfolio:locale"

const isLocale = (value: unknown): value is Locale => locales.some((locale) => locale.id === value)

// Ordem de preferência: escolha salva > idioma do navegador > português
function getInitialLocale(): Locale {
  try {
    const saved = localStorage.getItem(LOCALE_STORAGE_KEY)
    if (isLocale(saved)) return saved
  } catch {
    // localStorage bloqueado (modo privado restrito): segue para o idioma do navegador
  }
  return navigator.language?.toLowerCase().startsWith("en") ? "en" : defaultLocale
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [locale, setLocale] = useState<Locale>(getInitialLocale)
  const t = content[locale]

  // Salva a preferência e mantém <html lang> e a meta description em sincronia
  useEffect(() => {
    try {
      localStorage.setItem(LOCALE_STORAGE_KEY, locale)
    } catch {
      // Sem localStorage a troca continua funcionando, só não é lembrada
    }
    document.documentElement.lang = locale
    document.querySelector('meta[name="description"]')?.setAttribute("content", t.ui.meta.description)
  }, [locale, t])

  const value = useMemo<LanguageContextValue>(() => ({ locale, setLocale, t }), [locale, t])

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
}
