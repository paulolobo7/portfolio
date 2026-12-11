"use client"

import { useEffect, useState } from "react"
import { Menu, X } from "lucide-react"
import { LanguageSwitcher } from "@/components/language-switcher"
import { useLanguage } from "@/app/providers/language"
import { cn } from "@/lib/utils"

export function SiteHeader() {
  const { t } = useLanguage()
  const { navLinks, contactCta, ui } = t
  const [open, setOpen] = useState(false)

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
          <a href="#inicio" className="text-lg font-bold tracking-tight text-ink md:text-xl">
            Paulo<span className="text-brand-violet">Lobo</span>
          </a>

          <nav aria-label={ui.nav.main} className="hidden items-center gap-7 lg:flex">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm text-ink-secondary transition-colors hover:text-brand-violet"
              >
                {link.label}
              </a>
            ))}
            <LanguageSwitcher />
            <a href={contactCta.href} className="btn-primary px-[22px] py-[11px]">
              {contactCta.label}
            </a>
          </nav>

          <div className="flex items-center gap-2 lg:hidden">
            <LanguageSwitcher />
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls="menu-mobile"
              aria-label={open ? ui.nav.closeMenu : ui.nav.openMenu}
              className="inline-flex size-11 items-center justify-center rounded-full border border-line bg-surface/70 text-ink-secondary"
            >
              {open ? <X className="size-5" strokeWidth={1.5} /> : <Menu className="size-5" strokeWidth={1.5} />}
            </button>
          </div>
        </div>

        <nav
          id="menu-mobile"
          aria-label={ui.nav.main}
          className={cn(
            "border-t border-line/80 px-5 pb-5 pt-3 lg:hidden",
            open ? "block" : "hidden"
          )}
        >
          <ul className="flex flex-col gap-1">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="flex min-h-11 items-center rounded-xl px-3 text-[15px] text-ink-secondary hover:bg-surface-hover hover:text-ink"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <a href={contactCta.href} onClick={() => setOpen(false)} className="btn-primary mt-3 w-full">
            {contactCta.label}
          </a>
        </nav>
      </header>

      {/* Atalhos em pílula, só no celular */}
      <nav aria-label={ui.nav.shortcuts} className="flex gap-2 overflow-x-auto px-5 pt-3.5 md:hidden">
        {navLinks
          .filter((link) => link.mobileShortcut)
          .map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="flex-none rounded-full border border-line px-3.5 py-[7px] text-xs font-medium text-ink-secondary"
            >
              {link.label}
            </a>
          ))}
      </nav>
    </>
  )
}
