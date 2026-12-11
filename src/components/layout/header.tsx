import { useEffect, useState } from "react"
import { Link, NavLink, useLocation } from "react-router-dom"
import { Menu, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { LanguageSwitcher } from "@/components/language-switcher"
import { useLanguage } from "@/hooks/use-language"
import { cn } from "@/lib/utils"

// Link do menu: violeta quando a página está aberta (o NavLink também marca aria-current="page")
const desktopLink = ({ isActive }: { isActive: boolean }) =>
  cn("text-sm transition-colors hover:text-brand-violet", isActive ? "font-semibold text-brand-violet" : "text-ink-secondary")

export function Header() {
  const { t } = useLanguage()
  const { navLinks, contactCta, ui } = t
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()

  // Fecha o menu do celular ao trocar de página
  const [lastPath, setLastPath] = useState(pathname)
  if (pathname !== lastPath) {
    setLastPath(pathname)
    setOpen(false)
  }

  // Fecha o menu com Esc
  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false)
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [open])

  return (
    <>
      <header className="sticky top-0 z-50 border-b border-line/80 bg-page/80 backdrop-blur-[14px]">
        <div className="page-container flex min-h-[62px] items-center justify-between gap-5 md:min-h-[76px]">
          <Link to="/" className="text-lg font-bold tracking-tight text-ink md:text-xl">
            Paulo<span className="text-brand-violet">Lobo</span>
          </Link>

          <nav aria-label={ui.nav.main} className="hidden items-center gap-7 lg:flex">
            {navLinks.map((link) => (
              <NavLink key={link.to} to={link.to} end className={desktopLink}>
                {link.label}
              </NavLink>
            ))}
            <LanguageSwitcher />
            <Button asChild className="px-[22px] py-[11px]">
              <NavLink to={contactCta.to}>{contactCta.label}</NavLink>
            </Button>
          </nav>

          <div className="flex items-center gap-2 lg:hidden">
            <LanguageSwitcher />
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls="menu-mobile"
              aria-label={open ? ui.nav.closeMenu : ui.nav.openMenu}
            >
              {open ? <X className="size-5" strokeWidth={1.5} /> : <Menu className="size-5" strokeWidth={1.5} />}
            </Button>
          </div>
        </div>

        <nav
          id="menu-mobile"
          aria-label={ui.nav.main}
          className={cn("border-t border-line/80 px-5 pb-5 pt-3 lg:hidden", open ? "block" : "hidden")}
        >
          <ul className="flex flex-col gap-1">
            {navLinks.map((link) => (
              <li key={link.to}>
                <NavLink
                  to={link.to}
                  end
                  className={({ isActive }) =>
                    cn(
                      "flex min-h-11 items-center rounded-xl px-3 text-[15px] hover:bg-surface-hover hover:text-ink",
                      isActive ? "bg-surface-hover font-semibold text-brand-violet" : "text-ink-secondary"
                    )
                  }
                >
                  {link.label}
                </NavLink>
              </li>
            ))}
          </ul>
          <Button asChild className="mt-3 w-full">
            <NavLink to={contactCta.to}>{contactCta.label}</NavLink>
          </Button>
        </nav>
      </header>

      {/* Atalhos em pílula, só no celular */}
      <nav aria-label={ui.nav.shortcuts} className="flex gap-2 overflow-x-auto px-5 pt-3.5 md:hidden">
        {navLinks
          .filter((link) => link.mobileShortcut)
          .map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end
              className={({ isActive }) =>
                cn(
                  "flex-none rounded-full border px-3.5 py-[7px] text-xs font-medium",
                  isActive ? "border-brand-violet bg-tint-violet text-brand-violet" : "border-line text-ink-secondary"
                )
              }
            >
              {link.label}
            </NavLink>
          ))}
      </nav>
    </>
  )
}
