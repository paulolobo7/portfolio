import Image from "next/image"
import { Plus } from "lucide-react"
import { FaGithub } from "react-icons/fa"
import { projetos, projetosCta, sectionHeadings } from "@/app/constants/sections"
import { Carousel } from "@/components/carousel"
import { ProjectPreview } from "@/components/project-preview"
import { SectionHeader } from "@/components/section-header"
import { TagList } from "@/components/tag-list"

export function Projects() {
  const slideLabels = [...projetos.map((p, i) => `Projeto ${i + 1}: ${p.title}`), "Mais projetos"]

  return (
    <section id="projetos" className="pb-12 md:pb-[110px] md:pt-5">
      <SectionHeader heading={sectionHeadings.projetos} />

      <Carousel label="Projetos" slideLabels={slideLabels}>
        {[
          ...projetos.map((project) => (
            <article
              key={project.id}
              className="flex w-full flex-wrap overflow-hidden rounded-[20px] border border-line-strong bg-[linear-gradient(135deg,rgba(37,26,77,0.7)_0%,rgba(20,16,41,0.8)_100%)] shadow-glow"
            >
              {project.img && (
                <div className="relative min-h-[200px] min-w-0 flex-[999_1_520px] bg-page md:min-h-[340px]">
                  <Image
                    src={project.img}
                    alt={project.imgAlt ?? project.title}
                    fill
                    sizes="(min-width: 1024px) 640px, 100vw"
                    className="object-cover object-top"
                  />
                </div>
              )}

              <div className="flex min-w-0 flex-[1_1_380px] flex-col justify-center p-6 md:p-10">
                {project.status && (
                  <span className="mb-[18px] inline-flex items-center gap-[7px] self-start rounded-full bg-tint-blue px-[13px] py-[5px] text-[11px] font-semibold uppercase tracking-[0.06em] text-brand-blue">
                    <span aria-hidden="true" className="size-[7px] rounded-full bg-brand-blue" />
                    {project.status}
                  </span>
                )}
                <h3 className="mb-3 text-2xl font-bold leading-[30px] tracking-[-0.02em] md:text-[32px] md:leading-[38px]">
                  {project.title}
                </h3>
                <p className="mb-[22px] text-sm leading-6 text-ink-secondary md:text-[15px] md:leading-[25px]">
                  {project.description}
                </p>

                <TagList items={project.skills} className="mb-[26px]" />

                <div className="flex flex-wrap gap-3">
                  <ProjectPreview project={project} />
                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-secondary min-h-[46px]"
                    >
                      <FaGithub aria-hidden="true" className="size-4" />
                      Código
                    </a>
                  )}
                </div>
              </div>
            </article>
          )),
          <a
            key="cta"
            href={projetosCta.href}
            target="_blank"
            rel="noopener noreferrer"
            className="flex w-full flex-col items-center justify-center gap-3.5 rounded-[20px] border border-dashed border-[#3d3468] bg-[radial-gradient(circle_at_50%_0%,rgba(37,26,77,0.55)_0%,rgba(20,16,41,0.35)_70%)] p-8 text-center text-ink-muted md:p-12"
          >
            <span className="inline-flex size-[60px] items-center justify-center rounded-full bg-tint-violet text-brand-violet">
              <Plus aria-hidden="true" className="size-[26px]" strokeWidth={1.5} />
            </span>
            <span className="text-[22px] font-bold leading-7 tracking-[-0.02em] text-ink md:text-[26px] md:leading-8">
              {projetosCta.title}
            </span>
            <span className="max-w-[440px] text-[15px] leading-6">{projetosCta.text}</span>
            <span className="btn-secondary mt-2 min-h-[46px]">{projetosCta.label}</span>
          </a>,
        ]}
      </Carousel>
    </section>
  )
}
