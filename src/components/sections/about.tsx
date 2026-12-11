import { Link } from "react-router-dom"
import { SectionHeader } from "@/components/section-header"
import { Button } from "@/components/ui/button"
import { useLanguage } from "@/hooks/use-language"
import { cn } from "@/lib/utils"

export function About() {
  const { t } = useLanguage()
  const { sobre, ui } = t
  const heading = t.sectionHeadings.sobre

  return (
    <section id="sobre" className="pb-12 md:pb-32 md:pt-5">
      {/* No celular o título vem antes das fotos */}
      <SectionHeader heading={heading} className="md:hidden" />

      <div className="flex flex-wrap items-center gap-11 md:gap-16">
        <div className="relative min-w-0 flex-[1_1_420px]">
          <div className="grid grid-cols-2 gap-3 md:gap-[18px]">
            {sobre.photos.map((photo, i) => (
              <figure
                key={photo.src}
                className={cn(
                  "relative overflow-hidden rounded-[14px] border border-line-strong bg-surface md:rounded-2xl",
                  i % 2 === 1 && "mt-6 md:mt-9"
                )}
              >
                <img
                  src={photo.src}
                  alt={photo.alt}
                  width={480}
                  height={460}
                  loading="lazy"
                  className="h-[150px] w-full object-cover object-top md:h-[230px]"
                />
                <figcaption
                  className={cn(
                    "absolute left-2 top-2 rounded-full px-2.5 py-[3px] text-[10px] font-semibold md:left-3 md:top-3 md:px-3 md:py-1 md:text-[11px]",
                    photo.highlight ? "bg-brand-blue text-ink-on-accent" : "bg-brand-gradient text-white"
                  )}
                >
                  {photo.badge}
                </figcaption>
              </figure>
            ))}
            <div className="mt-6 flex flex-col items-center justify-center gap-3 rounded-[14px] border border-line-strong bg-surface px-2 md:mt-9 md:rounded-2xl">
              <span className="text-sm font-semibold text-ink-secondary">{ui.about.whatIBuild}</span>
              <Button asChild>
                <Link to="/projetos">{ui.about.seeProjects}</Link>
              </Button>
            </div>
          </div>

          <div className="absolute -bottom-[22px] left-4 inline-flex flex-col rounded-[14px] bg-brand-gradient px-[18px] py-2.5 shadow-[0_18px_44px_-14px_rgba(124,58,237,0.9)] md:-bottom-7 md:left-6 md:rounded-2xl md:px-6 md:py-3.5">
            <span className="text-[17px] font-bold leading-[21px] text-white md:text-[22px] md:leading-[26px]">
              {sobre.badge.value}
            </span>
            <span className="text-[11px] leading-[15px] text-[#e6e0ff] md:text-xs md:leading-4">{sobre.badge.label}</span>
          </div>
        </div>

        <div className="min-w-0 flex-[999_1_460px]">
          <SectionHeader heading={heading} align="left" className="hidden md:mb-[18px] md:flex" />

          {sobre.paragraphs.map((text, i) => (
            <p
              key={i}
              className="mb-3 text-sm leading-6 text-ink-secondary last:mb-0 md:mb-3.5 md:text-base md:leading-[26px] md:last:mb-8"
            >
              {text}
            </p>
          ))}

          <ul className="hidden grid-cols-2 gap-[26px] md:grid">
            {sobre.skillGroups.map((group) => {
              const Icon = group.icon
              return (
                <li key={group.title}>
                  <div className="mb-2 flex items-center gap-2.5">
                    <span
                      className={cn(
                        "inline-flex size-[30px] items-center justify-center rounded-lg",
                        group.highlight ? "bg-tint-blue text-brand-blue" : "bg-tint-violet text-brand-violet"
                      )}
                    >
                      <Icon aria-hidden="true" className="size-4" />
                    </span>
                    <span className="text-[15px] font-semibold">{group.title}</span>
                  </div>
                  <p className="text-[13px] leading-[21px] text-ink-muted">{group.items}</p>
                </li>
              )
            })}
          </ul>
        </div>
      </div>
    </section>
  )
}
