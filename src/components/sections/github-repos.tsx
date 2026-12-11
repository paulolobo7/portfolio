import { ExternalLink, GitBranch, RotateCw, Star } from "lucide-react"
import { SectionHeader } from "@/components/section-header"
import { Button } from "@/components/ui/button"
import { Card, CardDescription, CardTitle } from "@/components/ui/card"
import { Skeleton } from "@/components/ui/skeleton"
import { githubProfileUrl, githubUser } from "@/constants/content/shared"
import { useGithubRepos } from "@/hooks/use-github-repos"
import { useLanguage } from "@/hooks/use-language"

const REPO_LIMIT = 6

// Repositórios recentes, buscados na API do GitHub pelo serviço em src/services/api.ts
export function GithubRepos() {
  const { locale, t } = useLanguage()
  const { github } = t.ui
  const { status, repos, retry } = useGithubRepos(githubUser, REPO_LIMIT)

  const formatDate = (iso: string) =>
    new Intl.DateTimeFormat(locale, { day: "2-digit", month: "short", year: "numeric" }).format(new Date(iso))

  return (
    <section id="github" aria-busy={status === "loading"} className="pb-12 md:pb-[110px] md:pt-5">
      <SectionHeader heading={github.heading} />

      {status === "loading" && (
        <ul aria-label={github.loading} className="grid gap-4 md:grid-cols-2 md:gap-[18px] lg:grid-cols-3">
          {Array.from({ length: REPO_LIMIT }, (_, i) => (
            <li key={i}>
              <Skeleton className="h-[172px] rounded-2xl border border-line bg-surface/60" />
            </li>
          ))}
        </ul>
      )}

      {status === "error" && (
        <Card className="flex flex-col items-center gap-4 text-center" role="alert">
          <CardDescription className="text-ink-secondary md:text-[15px]">{github.error}</CardDescription>
          <Button variant="secondary" onClick={retry}>
            <RotateCw aria-hidden="true" className="size-4" strokeWidth={1.5} />
            {github.retry}
          </Button>
        </Card>
      )}

      {status === "success" && repos.length === 0 && (
        <Card className="text-center">
          <CardDescription>{github.empty}</CardDescription>
        </Card>
      )}

      {status === "success" && repos.length > 0 && (
        <ul className="grid gap-4 md:grid-cols-2 md:gap-[18px] lg:grid-cols-3">
          {repos.map((repo, i) => (
            <li key={repo.id}>
              <Card asChild variant={i % 2 === 0 ? "violet" : "blue"} interactive className="flex h-full flex-col">
                <a href={repo.html_url} target="_blank" rel="noopener noreferrer">
                  <div className="mb-2 flex items-start justify-between gap-3">
                    <CardTitle className="flex min-w-0 items-center gap-2">
                      <GitBranch aria-hidden="true" className="size-4 flex-none text-brand-violet" strokeWidth={1.5} />
                      <span className="truncate">{repo.name}</span>
                    </CardTitle>
                    <ExternalLink aria-hidden="true" className="size-4 flex-none text-ink-muted" strokeWidth={1.5} />
                  </div>

                  <CardDescription className="mb-5 line-clamp-3 flex-1">
                    {repo.description ?? github.noDescription}
                  </CardDescription>

                  <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-ink-muted">
                    {repo.language && (
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-tint-blue px-2.5 py-[3px] font-medium text-brand-blue">
                        <span aria-hidden="true" className="size-1.5 rounded-full bg-brand-blue" />
                        {repo.language}
                      </span>
                    )}
                    <span className="inline-flex items-center gap-1" aria-label={github.stars(repo.stargazers_count)}>
                      <Star aria-hidden="true" className="size-3.5" strokeWidth={1.5} />
                      {repo.stargazers_count}
                    </span>
                    <span>{github.updatedAt(formatDate(repo.updated_at))}</span>
                  </div>
                </a>
              </Card>
            </li>
          ))}
        </ul>
      )}

      <div className="mt-8 flex justify-center">
        <Button asChild variant="secondary">
          <a href={githubProfileUrl} target="_blank" rel="noopener noreferrer">
            {github.viewAll}
            <ExternalLink aria-hidden="true" className="size-4" strokeWidth={1.5} />
          </a>
        </Button>
      </div>
    </section>
  )
}
