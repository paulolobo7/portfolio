import { Plus } from "lucide-react"
import { FaGithub } from "react-icons/fa"
import { Carousel } from "@/components/carousel"
import { ProjectPreview } from "@/components/project-preview"
import { SectionHeader } from "@/components/section-header"
import { TagList } from "@/components/tag-list"
import { Button, buttonVariants } from "@/components/ui/button"
import { useLanguage } from "@/hooks/use-language"
import { cn } from "@/lib/utils"

export function Projects() {
  const { t } = useLanguage()
  const { projetos, projetosCta, sectionHeadings, ui } = t
  const slideLabels = [...projetos.map((p, i) => ui.projects.slideLabel(i + 1, p.title)), ui.projects.moreSlideLabel]

  return (
    <section id="projetos" className="pb-12 md:pb-[110px] md:pt-5">
      <SectionHeader heading={sectionHeadings.projetos} />

      <Carousel label={ui.projects.carouselLabel} slideLabels={slideLabels}>
        {[
          ...projetos.map((project) => (
            <article
              key={project.id}
              className="flex w-full flex-wrap overflow-hidden rounded-[20px] wide-desktop:grid wide-desktop:grid-cols-[minmax(0,3fr)_minmax(0,2fr)] border border-line-strong bg-[linear-gradient(135deg,rgba(37,26,77,0.7)_0%,rgba(20,16,41,0.8)_100%)]"
            >
              <div className="flex min-w-0 flex-[999_1_520px] items-center bg-[radial-gradient(ellipse_at_center,#443367_0%,#1d1834_65%,#141029_100%)] p-3 sm:p-5 lg:p-7">
                <div className="w-full overflow-hidden rounded-xl border border-white/15 bg-page shadow-[0_12px_32px_-12px_rgba(0,0,0,0.7)]">
                  <img
                    src={project.img ?? "/capa-projeto.webp"}
                    alt={project.img ? (project.imgAlt ?? project.title) : ""}
                    width={1917}
                    height={965}
                    loading="lazy"
                    className="block h-auto w-full"
                  />
                </div>
              </div>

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
                <p className="mb-[22px] max-w-prose text-sm leading-6 text-ink-secondary md:text-[15px] md:leading-[25px]">
                  {project.description}
                </p>

                <TagList items={project.skills} />

                {(project.iframeUrl || !!project.repositories?.length) && (
                  <div className="mt-[26px] flex flex-wrap gap-3">
                    {project.iframeUrl && <ProjectPreview project={project} />}
                    {project.repositories?.map((repo) => (
                      <Button key={repo.href} asChild variant="secondary" className="min-h-[46px]">
                        <a
                          href={repo.href}
                          aria-label={ui.projects.repositoryAria(repo.label, project.title)}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <FaGithub aria-hidden="true" className="size-4" />
                          {repo.label}
                        </a>
                      </Button>
                    ))}
                  </div>
                )}
              </div>
            </article>
          )),
          <a
            key="cta"
            href={projetosCta.href}
            target="_blank"
            rel="noopener noreferrer"
            className="flex w-full flex-col items-center justify-center gap-3.5 rounded-[20px] border border-dashed border-line-strong/50 bg-[radial-gradient(circle_at_50%_0%,rgba(37,26,77,0.55)_0%,rgba(20,16,41,0.35)_70%)] p-8 text-center text-ink-muted md:p-12"
          >
            <span className="inline-flex size-[60px] items-center justify-center rounded-full bg-tint-violet text-brand-violet">
              <Plus aria-hidden="true" className="size-[26px]" strokeWidth={1.5} />
            </span>
            <span className="text-[22px] font-bold leading-7 tracking-[-0.02em] text-ink md:text-[26px] md:leading-8">
              {projetosCta.title}
            </span>
            <span className="max-w-[440px] text-[15px] leading-6">{projetosCta.text}</span>
            <span className={cn(buttonVariants({ variant: "secondary" }), "mt-2 min-h-[46px]")}>{projetosCta.label}</span>
          </a>,
        ]}
      </Carousel>
    </section>
  )
}
