import { GithubRepos } from "@/components/sections/github-repos"
import { Projects } from "@/components/sections/projects"

// Projetos em destaque + repositórios recentes vindos da API do GitHub
export function ProjectsPage() {
  return (
    <div className="pt-6 md:pt-16">
      <Projects />
      <GithubRepos />
    </div>
  )
}
