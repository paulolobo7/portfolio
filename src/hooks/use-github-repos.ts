import { useCallback, useEffect, useState } from "react"
import { getGithubRepos, type GithubRepo } from "@/services/api"

type State =
  | { status: "loading"; repos: GithubRepo[] }
  | { status: "success"; repos: GithubRepo[] }
  | { status: "error"; repos: GithubRepo[] }

/** Busca os repositórios do GitHub e expõe o estado da requisição para a página */
export function useGithubRepos(username: string, limit = 6) {
  const [state, setState] = useState<State>({ status: "loading", repos: [] })
  const [attempt, setAttempt] = useState(0)

  useEffect(() => {
    // Cancela a requisição se a página for desmontada antes da resposta
    const controller = new AbortController()

    getGithubRepos(username, { limit, signal: controller.signal })
      .then((repos) => setState({ status: "success", repos }))
      .catch((error: unknown) => {
        if (controller.signal.aborted) return
        console.error(error)
        setState({ status: "error", repos: [] })
      })

    return () => controller.abort()
  }, [username, limit, attempt])

  const retry = useCallback(() => {
    setState({ status: "loading", repos: [] })
    setAttempt((n) => n + 1)
  }, [])

  return { ...state, retry }
}
