import "./globals.css"
import type { Metadata } from "next"
import { Geist, Geist_Mono } from "next/font/google"
import { LanguageProvider } from "./providers/language"
import { ThemeProvider } from "./providers/theme"

const geist = Geist({ subsets: ["latin"], variable: "--font-geist" })
const geistMono = Geist_Mono({ subsets: ["latin"], variable: "--font-geist-mono" })

export const metadata: Metadata = {
  title: "Paulo Lobo — Desenvolvedor Fullstack",
  description:
    "Portfólio de Paulo Lobo, desenvolvedor fullstack júnior: TypeScript e React no front-end, Node.js, Java e Spring Boot no back-end.",
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" className={`dark ${geist.variable} ${geistMono.variable}`} suppressHydrationWarning>
      <body className="min-h-screen bg-page bg-page-gradient font-sans text-ink antialiased">
        <ThemeProvider attribute="class" defaultTheme="dark" forcedTheme="dark">
          <LanguageProvider>{children}</LanguageProvider>
        </ThemeProvider>
      </body>
    </html>
  )
}
