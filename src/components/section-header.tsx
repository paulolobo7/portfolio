import type { SectionHeading } from "@/app/constants/types"
import { cn } from "@/lib/utils"

interface Props {
  heading: SectionHeading
  align?: "center" | "left"
  className?: string
}

// Abertura de seção: rótulo em pílula, título em duas cores e legenda opcional
export function SectionHeader({ heading, align = "center", className }: Props) {
  return (
    <div
      className={cn(
        "mb-6 flex flex-col md:mb-14",
        align === "center" ? "items-center text-center" : "items-center text-center md:items-start md:text-left",
        className
      )}
    >
      <span className="eyebrow mb-4 text-[11px] md:mb-5 md:text-xs">{heading.eyebrow}</span>
      <h2 className="text-[30px] font-bold leading-9 tracking-[-0.03em] md:text-[44px] md:leading-[50px]">
        {heading.title} <span className="text-brand-violet">{heading.highlight}</span>
      </h2>
      {heading.subtitle && (
        <p className="mt-3 max-w-[560px] text-sm leading-[23px] text-ink-muted md:mt-4 md:text-base md:leading-[26px]">
          {heading.subtitle}
        </p>
      )}
    </div>
  )
}
