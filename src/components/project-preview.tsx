"use client"

import { ArrowRight, Clock, ExternalLink, X } from "lucide-react"
import type { Projects } from "@/app/constants/types"
import { useLanguage } from "@/app/providers/language"
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Iframe } from "@/components/ui/iframe"

// Botão "Dê uma olhada" + modal com o projeto rodando num iframe, sem sair da página
export function ProjectPreview({ project }: { project: Projects }) {
  const { ui } = useLanguage().t

  if (!project.iframeUrl) {
    return (
      <button type="button" disabled className="btn-primary cursor-not-allowed opacity-45 hover:translate-y-0">
        {ui.projects.preview}
      </button>
    )
  }

  const host = new URL(project.iframeUrl).host

  return (
    <Dialog>
      <DialogTrigger asChild>
        <button type="button" className="btn-primary min-h-[46px]">
          {ui.projects.preview}
          <ArrowRight aria-hidden="true" className="size-4" strokeWidth={1.5} />
        </button>
      </DialogTrigger>

      <DialogContent
        showCloseButton={false}
        className="inset-0 flex h-dvh w-screen max-w-none translate-x-0 translate-y-0 flex-col gap-0 overflow-hidden rounded-none border-line-strong bg-page p-0 text-ink shadow-[0_40px_100px_-20px_rgba(124,58,237,0.55),0_32px_80px_-12px_rgba(0,0,0,0.9)] sm:inset-auto sm:left-1/2 sm:top-1/2 sm:h-[min(820px,90dvh)] sm:w-[min(1248px,calc(100vw-48px))] sm:max-w-none sm:-translate-x-1/2 sm:-translate-y-1/2 sm:rounded-3xl"
      >
        <div className="flex min-h-16 flex-none items-center justify-between gap-4 border-b border-line bg-[linear-gradient(180deg,rgba(37,26,77,0.8)_0%,rgba(20,16,41,0.9)_100%)] px-4 py-3 backdrop-blur-md sm:px-5">
          <div className="flex min-w-0 items-center gap-3.5">
            <span className="inline-flex size-[38px] flex-none items-center justify-center rounded-[10px] bg-brand-gradient text-white shadow-[0_6px_20px_-6px_rgba(124,58,237,0.8)]">
              <Clock aria-hidden="true" className="size-[19px]" strokeWidth={1.5} />
            </span>
            <DialogTitle className="truncate text-[17px] font-semibold leading-6">{project.title}</DialogTitle>
            <span className="hidden flex-none items-center gap-2 rounded-full border border-line bg-tint-blue px-3.5 py-[5px] font-mono text-xs leading-4 text-brand-blue md:inline-flex">
              <span aria-hidden="true" className="size-1.5 rounded-full bg-brand-blue" />
              {host}
            </span>
          </div>

          <div className="flex flex-none items-center gap-2.5">
            <a
              href={project.link ?? project.iframeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary hidden px-5 py-2.5 sm:inline-flex"
            >
              {ui.projects.openInNewTab}
              <ExternalLink aria-hidden="true" className="size-[15px]" strokeWidth={1.5} />
            </a>
            <DialogClose
              aria-label={ui.projects.closePreview}
              className="inline-flex size-11 items-center justify-center rounded-full border border-line text-ink-secondary transition-colors hover:border-line-strong hover:text-ink"
            >
              <X aria-hidden="true" className="size-[18px]" strokeWidth={1.5} />
            </DialogClose>
          </div>
        </div>

        <DialogDescription className="sr-only">{ui.projects.previewDescription(project.title)}</DialogDescription>

        <div className="min-h-0 flex-1">
          <Iframe title={project.title} iframeUrl={project.iframeUrl} />
        </div>
      </DialogContent>
    </Dialog>
  )
}
