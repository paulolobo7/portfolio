import { About } from "@/components/sections/about"
import { Certificates } from "@/components/sections/certificates"
import { Experience } from "@/components/sections/experience"

// Sobre mim: história, trajetória profissional e certificados
export function AboutPage() {
  return (
    <div className="pt-6 md:pt-16">
      <About />
      <Experience />
      <Certificates />
    </div>
  )
}
