/**
 * Camada de acesso a APIs. As páginas e componentes não chamam fetch direto:
 * usam as funções daqui, que concentram URL base, cabeçalhos e tratamento de erro.
 */

export const GITHUB_API_URL = "https://api.github.com"

/** Erro de uma requisição que voltou com status diferente de 2xx */
export class ApiError extends Error {
  readonly status: number

  constructor(status: number, message: string) {
    super(message)
    this.name = "ApiError"
    this.status = status
  }
}

/**
 * Função de fetch base: monta a URL, envia os cabeçalhos padrão,
 * lança ApiError quando a resposta não é ok e devolve o JSON já tipado.
 */
export async function request<T>(baseUrl: string, path: string, init: RequestInit = {}): Promise<T> {
  const response = await fetch(`${baseUrl}${path}`, {
    ...init,
    headers: {
      Accept: "application/json",
      ...init.headers,
    },
  })

  if (!response.ok) {
    throw new ApiError(response.status, `Falha ao buscar ${path}: ${response.status} ${response.statusText}`)
  }

  return response.json() as Promise<T>
}

/** Campos do repositório que o portfólio usa (a API devolve muitos outros) */
export interface GithubRepo {
  id: number
  name: string
  description: string | null
  html_url: string
  homepage: string | null
  language: string | null
  stargazers_count: number
  fork: boolean
  updated_at: string
}

/**
 * Rota conectada: GET /users/{username}/repos da API pública do GitHub.
 * Devolve os repositórios próprios (sem forks), do mais recente para o mais antigo.
 */
export async function getGithubRepos(username: string, { limit = 6, signal }: { limit?: number; signal?: AbortSignal } = {}) {
  const repos = await request<GithubRepo[]>(
    GITHUB_API_URL,
    `/users/${encodeURIComponent(username)}/repos?sort=updated&per_page=30`,
    { signal, headers: { Accept: "application/vnd.github+json" } }
  )

  // O repositório com o mesmo nome do usuário é o README do perfil, não um projeto
  return repos.filter((repo) => !repo.fork && repo.name.toLowerCase() !== username.toLowerCase()).slice(0, limit)
}
