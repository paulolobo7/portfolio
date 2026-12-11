"use client"

import { createContext, useCallback, useContext, useEffect, useMemo, useSyncExternalStore, type ReactNode } from "react"
import { content, defaultLocale, locales } from "@/app/constants/content"
import type { Content, Locale } from "@/app/constants/types"

/** Chave usada para lembrar o idioma escolhido entre as visitas */
const STORAGE_KEY = "portfolio:locale"

interface LanguageContextValue {
  /** Idioma atual */
  locale: Locale
  /** Troca o idioma e salva a escolha no localStorage */
  setLocale: (locale: Locale) => void
  /** Todo o conteúdo do portfólio no idioma atual */
  t: Content
}

const LanguageContext = createContext<LanguageContextValue | null>(null)

const isLocale = (value: unknown): value is Locale => locales.some((locale) => locale.id === value)

// O idioma fica no localStorage; os componentes inscritos são avisados quando ele muda
const listeners = new Set<() => void>()

function subscribe(listener: () => void) {
  listeners.add(listener)
  // Mantém abas diferentes em sincronia
  const onStorage = (e: StorageEvent) => e.key === STORAGE_KEY && listener()
  window.addEventListener("storage", onStorage)
  return () => {
    listeners.delete(listener)
    window.removeEventListener("storage", onStorage)
  }
}

// Ordem de preferência: escolha salva > idioma do navegador > português
function getSnapshot(): Locale {
  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    if (isLocale(saved)) return saved
  } catch {
    // localStorage bloqueado: segue para o idioma do navegador
  }
  return navigator.language?.toLowerCase().startsWith("en") ? "en" : defaultLocale
}

// No servidor não há localStorage: a página sai em português e troca no navegador, se preciso
const getServerSnapshot = (): Locale => defaultLocale

export function LanguageProvider({ children }: { children: ReactNode }) {
  const locale = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot)
  const t = content[locale]

  const setLocale = useCallback((next: Locale) => {
    try {
      localStorage.setItem(STORAGE_KEY, next)
    } catch {
      // Sem localStorage a escolha não é lembrada entre visitas
    }
    listeners.forEach((listener) => listener())
  }, [])

  // Mantém <html lang>, o título da aba e a meta description no idioma atual.
  // O Next.js aplica os metadados (em português) depois da hidratação, então
  // o observer reaplica o título traduzido se ele for sobrescrito.
  useEffect(() => {
    const apply = () => {
      document.documentElement.lang = locale
      if (document.title !== t.ui.meta.title) document.title = t.ui.meta.title
      const description = document.querySelector('meta[name="description"]')
      if (description && description.getAttribute("content") !== t.ui.meta.description) {
        description.setAttribute("content", t.ui.meta.description)
      }
    }

    apply()
    const observer = new MutationObserver(apply)
    observer.observe(document.head, { childList: true, subtree: true, characterData: true, attributes: true })
    return () => observer.disconnect()
  }, [locale, t])

  const value = useMemo(() => ({ locale, setLocale, t }), [locale, setLocale, t])

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
}

/** Acessa o idioma atual, a função de troca e o conteúdo traduzido */
export function useLanguage() {
  const context = useContext(LanguageContext)
  if (!context) {
    throw new Error("useLanguage precisa estar dentro de <LanguageProvider>")
  }
  return context
}
