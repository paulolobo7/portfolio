import { Mail } from "lucide-react"
import { contato, profile } from "@/app/constants/sections"
import { socialMedia } from "@/app/constants/social-media"

const isExternal = (href: string) => href.startsWith("http")

export function Contact() {
  const [before, highlight, after] = contato.title
  // O e-mail já é o botão principal; os outros canais viram botões de contorno
  const others = socialMedia.filter((social) => !social.href.startsWith("mailto:"))

  return (
    <section id="contato" className="pb-9 md:pb-[110px] md:pt-5">
      <div className="relative overflow-hidden rounded-3xl border border-line-strong bg-[linear-gradient(135deg,rgba(124,58,237,0.26)_0%,rgba(37,99,235,0.18)_55%,rgba(20,16,41,0.85)_100%)] px-6 py-12 text-center md:rounded-[28px] md:px-12 md:py-[72px]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-40 left-1/2 h-[420px] w-[620px] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(167,139,250,0.35)_0%,transparent_70%)]"
        />

        <div className="relative">
          <h2 className="mx-auto max-w-[720px] text-[30px] font-bold leading-9 tracking-[-0.03em] md:text-[46px] md:leading-[54px]">
            {before} <span className="text-brand-violet">{highlight}</span> {after}
          </h2>
          <p className="mx-auto mt-5 max-w-[540px] text-[15px] leading-[25px] text-ink-secondary md:text-[17px] md:leading-[27px]">
            {contato.text}
          </p>

          <div className="mt-9 flex flex-col justify-center gap-3.5 md:flex-row md:flex-wrap">
            <a href={`mailto:${contato.email}`} className="btn-primary min-h-[52px] break-all px-[30px] text-[15px] md:text-base">
              <Mail aria-hidden="true" className="size-[18px] flex-none" strokeWidth={1.5} />
              {contato.email}
            </a>
            {others.map(({ name, href, icon: Icon }) => (
              <a
                key={name}
                href={href}
                target={isExternal(href) ? "_blank" : undefined}
                rel={isExternal(href) ? "noopener noreferrer" : undefined}
                className="btn-secondary min-h-[52px] px-[30px] text-[15px] text-ink md:text-base"
              >
                <Icon aria-hidden="true" className="size-[18px]" />
                {name}
              </a>
            ))}
          </div>
        </div>
      </div>

      <footer className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-line pt-7 text-center md:flex-row md:text-left">
        <span className="text-[13px] text-ink-muted">
          {profile.name} · {profile.location}
        </span>
        <ul className="flex flex-wrap justify-center gap-6">
          {socialMedia.map(({ name, href }) => (
            <li key={name}>
              <a
                href={href}
                target={isExternal(href) ? "_blank" : undefined}
                rel={isExternal(href) ? "noopener noreferrer" : undefined}
                className="text-[13px] text-ink-muted transition-colors hover:text-brand-violet"
              >
                {name}
              </a>
            </li>
          ))}
        </ul>
      </footer>
    </section>
  )
}
