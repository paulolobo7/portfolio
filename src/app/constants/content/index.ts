import type { Content, Locale } from "../types"
import { en } from "./en"
import { ptBR } from "./pt-br"

export { toolSkills } from "./shared"

/** Conteúdo do portfólio por idioma. O LanguageProvider escolhe qual entregar. */
export const content: Record<Locale, Content> = {
    "pt-BR": ptBR,
    en,
}

export const locales: { id: Locale; label: string; name: string }[] = [
    { id: "pt-BR", label: "PT", name: "Português (Brasil)" },
    { id: "en", label: "EN", name: "English" },
]

export const defaultLocale: Locale = "pt-BR"
