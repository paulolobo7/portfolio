"use client"

import { useRef, useState, type KeyboardEvent } from "react"
import { useLanguage } from "@/app/providers/language"
import { SectionHeader } from "@/components/section-header"
import { cn } from "@/lib/utils"

export function Services() {
  const { t } = useLanguage()
  const { sectionHeadings, servicos, ui } = t
  const [activeId, setActiveId] = useState(servicos[0].id)
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([])
  const active = servicos.find((area) => area.id === activeId) ?? servicos[0]
  const ActiveIcon = active.icon

  // Setas do teclado trocam de aba, como pede o padrão de tabs do WAI-ARIA
  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return
    e.preventDefault()
    const index = servicos.findIndex((area) => area.id === activeId)
    const next = (index + (e.key === "ArrowRight" ? 1 : -1) + servicos.length) % servicos.length
    setActiveId(servicos[next].id)
    tabRefs.current[next]?.focus()
  }

  return (
    <section id="servicos" className="pb-12 md:pb-[120px] md:pt-5">
      <SectionHeader heading={sectionHeadings.servicos} className="md:mb-10" />

      <div
        role="tablist"
        aria-label={ui.services.tablist}
        onKeyDown={onKeyDown}
        className="mb-5 flex flex-wrap gap-2 md:mb-9 md:justify-center md:gap-2.5"
      >
        {servicos.map((area, i) => {
          const selected = area.id === activeId
          return (
            <button
              key={area.id}
              ref={(el) => {
                tabRefs.current[i] = el
              }}
              type="button"
              role="tab"
              id={`aba-${area.id}`}
              aria-selected={selected}
              aria-controls="painel-servicos"
              tabIndex={selected ? 0 : -1}
              onClick={() => setActiveId(area.id)}
              className={cn(
                "inline-flex min-h-11 items-center rounded-full border px-[22px] py-[11px] text-sm font-semibold transition-colors duration-200",
                selected
                  ? "border-transparent bg-brand-gradient text-white shadow-[0_8px_26px_-8px_rgba(124,58,237,0.8)]"
                  : "border-line bg-surface/70 text-ink-secondary hover:border-line-strong"
              )}
            >
              {area.label}
            </button>
          )
        })}
      </div>

      <div
        role="tabpanel"
        id="painel-servicos"
        aria-labelledby={`aba-${active.id}`}
        className="flex flex-wrap items-start gap-12 rounded-[20px] border border-line bg-[linear-gradient(135deg,rgba(37,26,77,0.55)_0%,rgba(20,16,41,0.75)_100%)] p-6 shadow-stack md:rounded-3xl md:p-11 wide-desktop:grid wide-desktop:grid-cols-[minmax(0,1fr)_minmax(0,2fr)]"
      >
        <div className="min-w-0 flex-[1_1_320px]">
          <div className="mb-3.5 flex items-center gap-3 md:mb-0 md:block">
            <span className="inline-flex size-11 flex-none items-center justify-center rounded-xl bg-tint-violet text-brand-violet md:mb-[22px] md:size-14 md:rounded-[14px]">
              <ActiveIcon aria-hidden="true" className="size-5 md:size-[26px]" />
            </span>
            <h3 className="text-[21px] font-bold leading-[27px] tracking-[-0.02em] md:mb-3.5 md:text-[30px] md:leading-9">
              {active.label}
            </h3>
          </div>
          <p className="mb-2 text-sm leading-[23px] text-ink-secondary md:mb-5 md:text-[15px] md:leading-[25px] wide-desktop:max-w-[40ch]">
            {active.description}
          </p>
          <p className="text-xs leading-[18px] text-ink-muted md:text-[13px] md:leading-5">{ui.services.usedAt}: {active.usedAt}</p>
        </div>

        <div className="min-w-0 flex-[999_1_460px]">
          <div className="mb-[18px] flex items-center justify-between gap-3">
            <span className="text-xs font-semibold uppercase tracking-[0.08em] text-ink-muted">{ui.services.tools}</span>
            <span className="text-xs text-ink-muted">
              {ui.services.toolCount(active.tools.length)}
            </span>
          </div>

          <ul className="grid grid-cols-3 gap-2.5 md:grid-cols-4 md:gap-3.5">
            {active.tools.map((tool, i) => {
              const Icon = tool.icon
              return (
                <li
                  key={tool.name}
                  className="flex flex-col items-center gap-2 rounded-[14px] border border-line bg-page/60 px-1.5 py-3.5 transition-[transform,border-color] duration-200 hover:-translate-y-[3px] hover:border-line-strong md:gap-2.5 md:rounded-2xl md:px-2.5 md:py-[18px]"
                >
                  <span
                    aria-hidden="true"
                    className={cn(
                      "inline-flex size-[46px] items-center justify-center rounded-xl text-sm font-bold tracking-[-0.01em]",
                      i % 2 === 0 ? "bg-tint-violet text-brand-violet" : "bg-tint-blue text-brand-blue"
                    )}
                  >
                    {Icon ? <Icon className="size-[22px]" /> : tool.mark}
                  </span>
                  <span className="text-center text-[11px] font-medium leading-[15px] text-ink-secondary md:text-xs md:leading-4">
                    {tool.name}
                  </span>
                </li>
              )
            })}
          </ul>
        </div>
      </div>
    </section>
  )
}
