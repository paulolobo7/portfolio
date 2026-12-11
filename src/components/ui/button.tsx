import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { Slot } from "radix-ui"

import { cn } from "@/lib/utils"

/**
 * Botão em pílula do design system (violeta + azul).
 * Com `asChild`, as classes vão para o filho: use assim com <Link> do React Router ou <a>.
 */
const buttonVariants = cva(
  "inline-flex shrink-0 items-center justify-center gap-2.5 rounded-full text-sm font-semibold no-underline transition-[transform,box-shadow,border-color,color,background-color] duration-200 disabled:pointer-events-none disabled:opacity-45 [&_svg]:pointer-events-none [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        /** Ação principal: gradiente violeta → azul com brilho */
        primary: "bg-brand-gradient text-white shadow-accent hover:-translate-y-0.5",
        /** Ação secundária: contorno violeta */
        secondary: "border border-line-strong text-brand-violet hover:border-brand-violet hover:text-ink",
        /** Discreto, para ícones e ações de apoio */
        ghost: "border border-line bg-surface/70 text-ink-secondary hover:border-line-strong hover:text-ink",
      },
      size: {
        md: "min-h-11 px-6 py-3",
        lg: "min-h-12 px-7 py-3 text-[15px]",
        icon: "size-11",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "md",
    },
  }
)

type ButtonProps = React.ComponentProps<"button"> &
  VariantProps<typeof buttonVariants> & {
    asChild?: boolean
  }

function Button({ className, variant, size, asChild = false, type, ...props }: ButtonProps) {
  const Comp = asChild ? Slot.Root : "button"

  return (
    <Comp
      data-slot="button"
      // Um <button> solto em formulário vira "submit" por padrão; aqui o padrão é "button"
      type={asChild ? type : (type ?? "button")}
      className={cn(buttonVariants({ variant, size }), className)}
      {...props}
    />
  )
}

export { Button, buttonVariants }
