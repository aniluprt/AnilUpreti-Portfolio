import { useEffect, useState } from 'react'
import { fallbackProjects, profile } from '../data/content.js'

let cachedRepos = null

export default function useGithubRepos() {
  const [state, setState] = useState(() =>
    cachedRepos
      ? { status: 'ready', repos: cachedRepos, usedFallback: false }
      : { status: 'loading', repos: [], usedFallback: false },
  )

  useEffect(() => {
    if (cachedRepos) {
      setState({ status: 'ready', repos: cachedRepos, usedFallback: false })
      return undefined
    }

    const controller = new AbortController()

    fetch(profile.githubApi, {
      headers: { Accept: 'application/vnd.github+json' },
      signal: controller.signal,
    })
      .then((response) => {
        if (!response.ok) throw new Error(`GitHub API responded with ${response.status}`)
        return response.json()
      })
      .then((data) => {
        if (!Array.isArray(data)) throw new Error('Unexpected GitHub API response')

        const repos = data
          .filter((repo) => !repo.fork && !repo.archived && repo.size > 0)
          .sort((a, b) => new Date(b.updated_at) - new Date(a.updated_at))

        cachedRepos = repos
        setState({ status: 'ready', repos, usedFallback: false })
      })
      .catch((error) => {
        if (error.name === 'AbortError') return
        // No invented links: fall back to the two resume projects only.
        setState({ status: 'fallback', repos: fallbackProjects, usedFallback: true })
      })

    return () => controller.abort()
  }, [])

  return state
}
