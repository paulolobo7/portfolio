import { SiteHeader } from "@/components/site-header"
import { BackgroundGlows } from "@/components/background-glows"
import { Hero } from "@/components/sections/hero"
import { Services } from "@/components/sections/services"
import { About } from "@/components/sections/about"
import { Experience } from "@/components/sections/experience"
import { Projects } from "@/components/sections/projects"
import { Certificates } from "@/components/sections/certificates"

export default function Home() {
  return (
    <div className="relative">
      <BackgroundGlows />
      <SiteHeader />

      <main className="relative mx-auto max-w-[1200px] px-5 md:px-12">
        <div className="flex w-full flex-col gap-8 py-4">
          <Hero />
          <Services />
          <About />
          <Experience />
          <Projects />
          <Certificates />
        </div>
      </main>
    </div>
  )
}
