"use client"

import { useRef, useState, type KeyboardEvent, type PointerEvent, type ReactNode } from "react"
import { ChevronLeft, ChevronRight } from "lucide-react"
import { useLanguage } from "@/app/providers/language"
import { cn } from "@/lib/utils"

interface Props {
  /** Nome do carrossel, lido por leitores de tela */
  label: string
  /** Um rótulo por slide, usado nos pontos de navegação */
  slideLabels: string[]
  children: ReactNode[]
}

const pad = (n: number) => String(n).padStart(2, "0")

export function Carousel({ label, slideLabels, children }: Props) {
  const { ui } = useLanguage().t
  const [current, setCurrent] = useState(0)
  const viewport = useRef<HTMLDivElement>(null)
  const suppressClick = useRef(false)
  const start = useRef<{ x: number; y: number } | null>(null)
  const total = children.length

  // Distância entre o início de dois slides (largura do slide + gap).
  const step = (track: HTMLDivElement) => {
    const [first, second] = track.children as HTMLCollectionOf<HTMLElement>
    return second ? second.offsetLeft - first.offsetLeft : track.clientWidth
  }

  const go = (index: number) => {
    const track = viewport.current
    if (!track || total === 0) return

    const next = (index + total) % total
    track.scrollTo({ left: next * step(track) })
  }

  const syncCurrent = (track: HTMLDivElement) => {
    if (track.clientWidth === 0) return

    const nearest = Math.round(track.scrollLeft / step(track))
    setCurrent(Math.max(0, Math.min(total - 1, nearest)))
  }

  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "ArrowRight") {
      e.preventDefault()
      go(current + 1)
    } else if (e.key === "ArrowLeft") {
      e.preventDefault()
      go(current - 1)
    }
  }

  // O toque e o trackpad rolam nativamente. O arrasto com mouse também troca de slide.
  const onPointerDown = (e: PointerEvent<HTMLDivElement>) => {
    suppressClick.current = false
    if (e.pointerType === "mouse" && e.button === 0) {
      start.current = { x: e.clientX, y: e.clientY }
    }
  }

  const onPointerUp = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse" || !start.current) return

    const dx = e.clientX - start.current.x
    const dy = e.clientY - start.current.y
    start.current = null
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.5) {
      suppressClick.current = true
      go(current + (dx < 0 ? 1 : -1))
    }
  }

  if (total === 0) return null

  return (
    <div
      role="region"
      aria-roledescription={ui.carousel.roleDescription}
      aria-label={label}
      tabIndex={0}
      onKeyDown={onKeyDown}
      className="relative select-none rounded-[20px] outline-offset-8"
    >
      <div
        ref={viewport}
        tabIndex={-1}
        className="flex gap-4 snap-x snap-mandatory overflow-x-auto overscroll-x-contain scrollbar-none md:gap-6 scroll-smooth rounded-[20px] shadow-stack motion-reduce:scroll-auto"
        onScroll={(e) => syncCurrent(e.currentTarget)}
        onPointerDown={onPointerDown}
        onPointerUp={onPointerUp}
        onPointerLeave={() => (start.current = null)}
        onPointerCancel={() => (start.current = null)}
        onDragStart={(e) => e.preventDefault()}
        onClickCapture={(e) => {
          if (e.detail > 0 && suppressClick.current) {
            e.preventDefault()
            e.stopPropagation()
          }
        }}
      >
        {children.map((slide, i) => (
          <div
            key={i}
            role="group"
            aria-roledescription={ui.carousel.slideRoleDescription}
            aria-label={ui.carousel.slideOf(i + 1, total)}
            inert={i !== current}
            className="flex min-w-0 flex-[0_0_100%] snap-start"
          >
            {slide}
          </div>
        ))}
      </div>

      <div className="mt-11 flex items-center justify-center gap-[18px] md:mt-4">
        <button
          type="button"
          aria-label={ui.carousel.previous}
          onClick={() => go(current - 1)}
          className="inline-flex size-11 items-center justify-center rounded-full border border-line-strong bg-surface/70 text-ink-secondary transition-[transform,border-color] duration-200 hover:scale-[1.08] hover:border-brand-violet hover:text-ink active:scale-95 md:size-[46px]"
        >
          <ChevronLeft aria-hidden="true" className="size-[18px]" strokeWidth={1.8} />
        </button>

        <div role="group" aria-label={ui.carousel.chooseSlide} className="flex items-center">
          {slideLabels.map((slideLabel, i) => (
            <button
              key={slideLabel}
              type="button"
              aria-label={slideLabel}
              aria-current={i === current}
              onClick={() => go(i)}
              className="inline-flex h-11 min-w-[26px] items-center justify-center"
            >
              <span
                aria-hidden="true"
                className={cn(
                  "block h-2 rounded-full transition-[width] duration-300",
                  i === current ? "w-7 bg-brand-gradient" : "w-2 bg-line-strong"
                )}
              />
            </button>
          ))}
        </div>

        <button
          type="button"
          aria-label={ui.carousel.next}
          onClick={() => go(current + 1)}
          className="inline-flex size-11 items-center justify-center rounded-full bg-brand-gradient text-white shadow-accent transition-[transform,box-shadow] duration-200 hover:scale-[1.08] active:scale-95 md:size-[46px]"
        >
          <ChevronRight aria-hidden="true" className="size-[18px]" strokeWidth={1.8} />
        </button>
      </div>

      <p aria-live="polite" className="mt-2.5 text-center text-xs leading-4 tracking-[0.08em] text-ink-muted">
        {pad(current + 1)} / {pad(total)}
      </p>
    </div>
  )
}
