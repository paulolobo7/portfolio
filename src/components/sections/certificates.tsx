"use client"

import Image from "next/image"
import { Award, ExternalLink } from "lucide-react"
import { useLanguage } from "@/app/providers/language"
import { Carousel } from "@/components/carousel"
import { SectionHeader } from "@/components/section-header"
import { TagList } from "@/components/tag-list"
import { cn } from "@/lib/utils"

export function Certificates() {
  const { t } = useLanguage()
  const { certificados, sectionHeadings, ui } = t
  const total = certificados.length

  return (
    <section id="certificados" className="pb-12 md:pb-[110px] md:pt-5">
      <SectionHeader heading={sectionHeadings.certificados} />

      <Carousel
        label={ui.certificates.carouselLabel}
        slideLabels={certificados.map((cert, i) => ui.certificates.slideLabel(i + 1, cert.name))}
      >
        {certificados.map((cert, i) => {
          // Alterna violeta e azul de um slide para o outro
          const blue = i % 2 === 1
          return (
            <article
              key={cert.id}
              className="flex w-full flex-wrap overflow-hidden rounded-[20px] border border-line-strong bg-[linear-gradient(135deg,rgba(37,26,77,0.7)_0%,rgba(20,16,41,0.8)_100%)]"
            >
              <div
                className={cn(
                  "flex max-w-full flex-[1_1_100%] items-center justify-center p-6 md:flex-[0_0_400px] md:p-8",
                  blue
                    ? "bg-[radial-gradient(circle_at_30%_20%,rgba(21,41,77,0.75)_0%,#0a0813_85%)]"
                    : "bg-[radial-gradient(circle_at_30%_20%,rgba(37,26,77,0.75)_0%,#0a0813_85%)]"
                )}
              >
                {cert.img && !cert.hours ? (
                  <Image
                    src={cert.img}
                    alt=""
                    width={800}
                    height={620}
                    className="h-auto w-full rounded-lg"
                  />
                ) : (
                  <div className="w-full rounded-2xl border border-brand-violet/45 bg-page/45 px-6 py-6 text-center md:py-[34px]">
                    <span
                      className={cn(
                        "mb-4 inline-flex size-[52px] items-center justify-center rounded-full bg-tint-violet",
                        blue ? "text-brand-blue" : "text-brand-violet"
                      )}
                    >
                      <Award aria-hidden="true" className="size-6" strokeWidth={1.5} />
                    </span>
                    <p className="text-xs font-semibold uppercase leading-4 tracking-[0.1em] text-ink-muted">{ui.certificates.workload}</p>
                    <p
                      className={cn(
                        "mt-1.5 text-[56px] font-bold leading-[60px] tracking-[-0.04em] md:text-[76px] md:leading-[80px]",
                        blue ? "text-brand-blue" : "text-brand-violet"
                      )}
                    >
                      {cert.hours ?? "—"}
                    </p>
                  </div>
                )}
              </div>

              <div className="flex min-w-0 flex-[1_1_380px] flex-col justify-center p-6 md:p-10">
                <span
                  className={cn(
                    "mb-3.5 self-start text-xs font-semibold uppercase leading-4 tracking-[0.06em]",
                    blue ? "text-brand-blue" : "text-brand-violet"
                  )}
                >
                  {ui.certificates.counter(i + 1, total)}
                </span>
                <h3 className="mb-2 text-2xl font-bold leading-[30px] tracking-[-0.02em] md:text-[30px] md:leading-9">
                  {cert.name}
                </h3>
                <p className="mb-[18px] text-sm leading-[21px] text-ink-muted">
                  {cert.institution} · {cert.date}
                </p>
                {cert.description && (
                  <p className="mb-6 text-sm leading-6 text-ink-secondary md:text-[15px] md:leading-[25px]">
                    {cert.description}
                  </p>
                )}
                {cert.topics && <TagList items={cert.topics} />}
                {cert.link && (
                  <a
                    href={cert.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-6 inline-flex items-center gap-2 self-start text-sm font-medium text-brand-violet underline-offset-4 hover:underline"
                  >
                    {ui.certificates.view}
                    <ExternalLink aria-hidden="true" className="size-4" strokeWidth={1.5} />
                  </a>
                )}
              </div>
            </article>
          )
        })}
      </Carousel>
    </section>
  )
}
