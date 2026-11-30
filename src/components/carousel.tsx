"use client"

import { useRef, useState, type KeyboardEvent, type PointerEvent, type ReactNode } from "react"
import { ChevronLeft, ChevronRight } from "lucide-react"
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
  const [current, setCurrent] = useState(0)
  const start = useRef<{ x: number; y: number } | null>(null)
  const total = children.length

  const go = (index: number) => setCurrent((index + total) % total)

  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "ArrowRight") {
      e.preventDefault()
      go(current + 1)
    } else if (e.key === "ArrowLeft") {
      e.preventDefault()
      go(current - 1)
    }
  }

  // Arrastar para os lados troca de slide (toque e mouse)
  const onPointerDown = (e: PointerEvent<HTMLDivElement>) => {
    start.current = { x: e.clientX, y: e.clientY }
  }
  const onPointerUp = (e: PointerEvent<HTMLDivElement>) => {
    if (!start.current) return
    const dx = e.clientX - start.current.x
    const dy = e.clientY - start.current.y
    start.current = null
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.5) go(current + (dx < 0 ? 1 : -1))
  }

  if (total === 0) return null

  return (
    <div
      role="region"
      aria-roledescription="carrossel"
      aria-label={label}
      tabIndex={0}
      onKeyDown={onKeyDown}
      className="relative select-none rounded-[20px] outline-offset-8"
    >
      <div
        className="touch-pan-y overflow-hidden rounded-[20px] shadow-stack"
        onPointerDown={onPointerDown}
        onPointerUp={onPointerUp}
        onPointerCancel={() => (start.current = null)}
      >
        <div
          className="flex items-stretch transition-transform duration-[650ms] ease-[cubic-bezier(0.22,0.8,0.2,1)] will-change-transform"
          style={{ transform: `translate3d(${-100 * current}%, 0, 0)` }}
        >
          {children.map((slide, i) => (
            <div
              key={i}
              role="group"
              aria-roledescription="slide"
              aria-label={`${i + 1} de ${total}`}
              inert={i !== current}
              className={cn(
                "flex min-w-0 flex-[0_0_100%] transition-[visibility]",
                i === current ? "visible duration-0" : "invisible delay-[650ms] duration-0"
              )}
            >
              {slide}
            </div>
          ))}
        </div>
      </div>

      <div className="mt-11 flex items-center justify-center gap-[18px] md:mt-4">
        <button
          type="button"
          aria-label="Anterior"
          onClick={() => go(current - 1)}
          className="inline-flex size-11 items-center justify-center rounded-full border border-line-strong bg-surface/70 text-ink-secondary transition-[transform,border-color] duration-200 hover:scale-[1.08] hover:border-brand-violet active:scale-95 md:size-[46px]"
        >
          <ChevronLeft aria-hidden="true" className="size-[18px]" strokeWidth={1.8} />
        </button>

        <div role="group" aria-label="Escolher slide" className="flex items-center">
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
                  i === current ? "w-7 bg-[linear-gradient(90deg,#7c3aed_0%,#2563eb_100%)]" : "w-2 bg-line-strong"
                )}
              />
            </button>
          ))}
        </div>

        <button
          type="button"
          aria-label="Próximo"
          onClick={() => go(current + 1)}
          className="inline-flex size-11 items-center justify-center rounded-full bg-brand-gradient text-white shadow-[0_8px_24px_-8px_rgba(124,58,237,0.8)] transition-transform duration-200 hover:scale-[1.08] active:scale-95 md:size-[46px]"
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
