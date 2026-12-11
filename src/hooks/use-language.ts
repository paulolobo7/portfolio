import { useContext } from "react"
import { LanguageContext } from "@/contexts/language-context"

/** Acessa o idioma atual, a função de troca e o conteúdo traduzido */
export function useLanguage() {
  const context = useContext(LanguageContext)
  if (!context) {
    throw new Error("useLanguage precisa estar dentro de <LanguageProvider>")
  }
  return context
}
