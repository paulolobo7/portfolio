"use client"

import { GraduationCap } from "lucide-react"
import { useLanguage } from "@/app/providers/language"
import { SectionHeader } from "@/components/section-header"
import { TagList } from "@/components/tag-list"
import { cn } from "@/lib/utils"

const dateChip =
  "inline-flex rounded-full bg-tint-blue px-2.5 py-[3px] text-[11px] font-medium text-brand-blue md:px-3 md:py-1 md:text-xs"

export function Experience() {
  const { t } = useLanguage()
  const { educacao, experiencias, sectionHeadings } = t

  return (
    <section id="experiencia" className="pb-12 md:pb-[110px] md:pt-5">
      <SectionHeader heading={sectionHeadings.experiencia} className="md:mb-[60px]" />

      <div className="relative pl-8 md:pl-11">
        <div
          aria-hidden="true"
          className="absolute bottom-2 left-[7px] top-2 w-0.5 rounded-sm bg-[linear-gradient(180deg,#7c3aed_0%,#2563eb_55%,rgba(39,33,69,0)_100%)] md:bottom-2.5 md:left-[11px] md:top-2.5"
        />

        <ol className="flex flex-col gap-4 md:gap-[26px]">
          {experiencias.map((exp, i) => (
            <li key={exp.id}>
              <article
                className={cn(
                  "card-hover relative rounded-2xl border border-line p-5 shadow-card md:p-7",
                  i % 2 === 0
                    ? "bg-[linear-gradient(180deg,rgba(37,26,77,0.55)_0%,rgba(20,16,41,0.72)_100%)]"
                    : "bg-[linear-gradient(180deg,rgba(21,41,77,0.5)_0%,rgba(20,16,41,0.72)_100%)]"
                )}
              >
                <span
                  aria-hidden="true"
                  className={cn(
                    "absolute -left-8 top-[22px] size-[18px] rounded-full border-[3px] border-page md:-left-11 md:top-[30px] md:size-6",
                    i % 2 === 0
                      ? "bg-brand-gradient shadow-[0_0_20px_4px_rgba(124,58,237,0.65)]"
                      : "bg-[linear-gradient(135deg,#2563eb_0%,#7dd3fc_100%)] shadow-[0_0_20px_4px_rgba(37,99,235,0.6)]"
                  )}
                />
                <div className="mb-1 flex flex-col-reverse items-start gap-2.5 md:mb-1.5 md:flex-row md:flex-wrap md:items-baseline md:justify-between">
                  <h3 className="text-base font-semibold leading-[22px] md:text-[21px] md:leading-7">{exp.cargo}</h3>
                  {exp.date && <span className={dateChip}>{exp.date}</span>}
                </div>
                <p className="mb-2.5 text-[13px] font-medium leading-5 text-brand-violet md:mb-3.5 md:text-[15px] md:leading-[22px]">
                  {exp.empresa}
                </p>
                <p className="max-w-[760px] text-[13px] leading-[21px] text-ink-secondary md:text-[15px] md:leading-[25px]">
                  {exp.description}
                </p>
                <TagList items={exp.skills} className="mt-3.5 md:mt-[18px]" />
              </article>
            </li>
          ))}
        </ol>

        <ol className="mt-4 grid gap-4 md:mt-[26px] md:grid-cols-2 md:gap-[18px]">
          {educacao.map((edu, i) => (
            <li key={edu.id}>
              <article className="card-hover relative h-full rounded-2xl border border-line bg-surface/60 p-5 md:p-6">
                {i === 0 && (
                  <span
                    aria-hidden="true"
                    className="absolute -left-8 top-[22px] ml-0.5 size-3.5 rounded-full border-[3px] border-page bg-line-strong md:-left-11 md:top-7 md:ml-[3px] md:size-[18px]"
                  />
                )}
                <div className="mb-2.5 flex items-center gap-2.5">
                  <span
                    className={cn(
                      "hidden size-8 items-center justify-center rounded-lg md:inline-flex",
                      i % 2 === 0 ? "bg-tint-violet text-brand-violet" : "bg-tint-blue text-brand-blue"
                    )}
                  >
                    <GraduationCap aria-hidden="true" strokeWidth={1.5} className="size-[17px]" />
                  </span>
                  <span className={dateChip}>{edu.date}</span>
                </div>
                <h3 className="mb-1 text-base font-semibold leading-[22px] md:text-[17px] md:leading-6">{edu.curso}</h3>
                <p className="mb-2.5 text-[13px] font-medium leading-5 text-brand-violet md:mb-2 md:text-sm md:leading-[21px]">
                  {edu.institution}
                </p>
                <p className="text-[13px] leading-[21px] text-ink-muted md:text-sm md:leading-[22px]">{edu.description}</p>
              </article>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
