import { Link } from "react-router-dom"
import { ArrowLeft } from "lucide-react"
import { SectionHeader } from "@/components/section-header"
import { Button } from "@/components/ui/button"
import { useLanguage } from "@/hooks/use-language"

// Qualquer rota que não existe cai aqui, ainda dentro do Layout
export function NotFoundPage() {
  const { notFound } = useLanguage().t.ui

  return (
    <section className="flex flex-col items-center pb-24 pt-16 md:pt-28">
      <SectionHeader heading={notFound.heading} />
      <Button asChild size="lg">
        <Link to="/">
          <ArrowLeft aria-hidden="true" className="size-[17px]" strokeWidth={1.5} />
          {notFound.back}
        </Link>
      </Button>
    </section>
  )
}
