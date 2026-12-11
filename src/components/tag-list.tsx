import { toolSkills } from "@/app/constants/sections"
import { cn } from "@/lib/utils"

interface Props {
  items: string[]
  className?: string
}

// Lista de skills. Ferramentas/infra em azul, linguagens e bibliotecas em violeta.
export function TagList({ items, className }: Props) {
  if (items.length === 0) return null

  return (
    <ul className={cn("flex flex-wrap gap-1.5 md:gap-2", className)}>
      {items.map((item) => (
        <li
          key={item}
          className={cn(
            "tag text-[11px] md:text-xs",
            toolSkills.has(item) ? "bg-tint-blue" : "bg-tint-violet"
          )}
        >
          {item}
        </li>
      ))}
    </ul>
  )
}
