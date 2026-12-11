import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { Slot } from "radix-ui"

import { cn } from "@/lib/utils"

/** Card translúcido do design system. As variantes alternam violeta e azul. */
const cardVariants = cva("relative rounded-2xl border shadow-card", {
  variants: {
    variant: {
      /** Superfície neutra */
      surface: "border-line bg-surface/60",
      /** Gradiente com o tom violeta */
      violet: "border-line bg-[linear-gradient(180deg,rgba(37,26,77,0.55)_0%,rgba(20,16,41,0.72)_100%)]",
      /** Gradiente com o tom azul */
      blue: "border-line bg-[linear-gradient(180deg,rgba(21,41,77,0.5)_0%,rgba(20,16,41,0.72)_100%)]",
    },
    padding: {
      none: "",
      md: "p-5 md:p-6",
      lg: "p-5 md:p-7",
    },
    /** Sobe e destaca a borda ao passar o ponteiro */
    interactive: {
      true: "transition-[transform,border-color,box-shadow] duration-200 hover:-translate-y-[3px] hover:border-line-strong hover:shadow-card-hover",
      false: "",
    },
  },
  defaultVariants: {
    variant: "surface",
    padding: "md",
    interactive: false,
  },
})

type CardProps = React.ComponentProps<"article"> &
  VariantProps<typeof cardVariants> & {
    asChild?: boolean
  }

function Card({ className, variant, padding, interactive, asChild = false, ...props }: CardProps) {
  const Comp = asChild ? Slot.Root : "article"
  return <Comp data-slot="card" className={cn(cardVariants({ variant, padding, interactive }), className)} {...props} />
}

function CardTitle({ className, ...props }: React.ComponentProps<"h3">) {
  return <h3 className={cn("text-base font-semibold leading-[22px] md:text-[17px] md:leading-6", className)} {...props} />
}

function CardDescription({ className, ...props }: React.ComponentProps<"p">) {
  return <p className={cn("text-[13px] leading-[21px] text-ink-muted md:text-sm md:leading-[22px]", className)} {...props} />
}

export { Card, CardTitle, CardDescription, cardVariants }
