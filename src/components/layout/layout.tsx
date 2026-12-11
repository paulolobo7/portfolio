import { useEffect } from "react"
import { Outlet, ScrollRestoration, useLocation } from "react-router-dom"
import { BackgroundGlows } from "@/components/background-glows"
import { useLanguage } from "@/hooks/use-language"
import { Footer } from "./footer"
import { Header } from "./header"

/**
 * Layout principal: Header e Footer fixos em todas as páginas.
 * O <Outlet /> é onde o React Router desenha a página da rota atual.
 */
export function Layout() {
  const { t } = useLanguage()
  const { pathname } = useLocation()

  // Título da aba: nome da página + nome do site (na home, só o título do site)
  useEffect(() => {
    const page = [...t.navLinks, t.contactCta].find((link) => link.to === pathname && link.to !== "/")
    document.title = page ? `${page.label} · ${t.profile.name}` : t.ui.meta.title
  }, [pathname, t])

  return (
    <div className="relative flex min-h-dvh flex-col">
      <BackgroundGlows />
      <Header />

      <main className="page-container relative flex-1">
        <Outlet />
      </main>

      <Footer />
      {/* Volta ao topo ao trocar de página e restaura a posição ao usar o botão voltar */}
      <ScrollRestoration />
    </div>
  )
}
