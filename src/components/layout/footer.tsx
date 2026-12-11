import { NavLink } from "react-router-dom"
import { useLanguage } from "@/hooks/use-language"

export function Footer() {
  const { t } = useLanguage()
  const { profile, navLinks, contactCta, ui } = t

  return (
    <footer className="page-container relative">
      <div className="flex flex-col items-center justify-between gap-4 border-t border-line pb-9 pt-7 text-center md:flex-row md:text-left">
        <span className="text-[13px] text-ink-muted">
          © {new Date().getFullYear()} {profile.name} · {profile.location}
        </span>
        <nav aria-label={ui.nav.main}>
          <ul className="flex flex-wrap justify-center gap-6">
            {[...navLinks, contactCta].map((link) => (
              <li key={link.to}>
                <NavLink
                  to={link.to}
                  end
                  className="text-[13px] text-ink-muted transition-colors hover:text-brand-violet aria-[current=page]:text-brand-violet"
                >
                  {link.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </footer>
  )
}
