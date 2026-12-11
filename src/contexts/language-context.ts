import { createContext } from "react"
import type { Content, Locale } from "@/constants/types"

export interface LanguageContextValue {
  /** Idioma atual */
  locale: Locale
  /** Troca o idioma e salva a escolha no localStorage */
  setLocale: (locale: Locale) => void
  /** Todo o conteúdo do portfólio no idioma atual */
  t: Content
}

export const LanguageContext = createContext<LanguageContextValue | null>(null)
