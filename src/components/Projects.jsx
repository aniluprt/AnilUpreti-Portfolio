import { featuredProjects, profile, repoMetadata } from '../data/content.js'
import useGithubRepos from '../hooks/useGithubRepos.js'
import Icon from './Icon.jsx'
import ProjectCard from './ProjectCard.jsx'
import Reveal from './Reveal.jsx'
import SectionHeading from './SectionHeading.jsx'

const featuredRepos = new Set(featuredProjects.map((project) => project.repoName))

function toCard(repo) {
  const curated = repoMetadata[repo.name] || {}
  return {
    id: repo.id || repo.name,
    name: curated.name || repo.name,
    url: repo.html_url,
    description: curated.description || repo.description || '',
    tags: curated.tags || (repo.language ? [repo.language] : []),
    accent: curated.accent || 'silver',
    updated_at: repo.updated_at,
  }
}

function CardSkeleton() {
  return (
    <div className="h-[320px] animate-pulse rounded-2xl border border-white/[0.06] bg-ink-800/40">
      <div className="h-28 border-b border-white/[0.05] bg-white/[0.02]" />
      <div className="space-y-4 p-5">
        <div className="h-4 w-2/3 rounded bg-white/[0.06]" />
        <div className="h-3 w-full rounded bg-white/[0.04]" />
        <div className="h-3 w-5/6 rounded bg-white/[0.04]" />
        <div className="h-3 w-1/2 rounded bg-white/[0.04]" />
      </div>
    </div>
  )
}

export default function Projects() {
  const { repos, status, usedFallback } = useGithubRepos()
  const otherRepos = repos.filter((repo) => !featuredRepos.has(repo.name))

  return (
    <section id="projects" className="section-divider py-24 sm:py-28">
      <div className="container-page">
        <SectionHeading
          index="03"
          eyebrow="Featured projects"
          title="Featured Projects"
          description="Selected work from the resume, with every card opening its verified GitHub repository."
        />

        <div className="mt-12 grid gap-5 md:grid-cols-2">
          {featuredProjects.map((project, index) => (
            <Reveal key={project.id} delay={index * 100} className="h-full">
              <ProjectCard project={project} featured />
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-16 flex flex-wrap items-end justify-between gap-4 border-t border-white/[0.06] pt-10">
          <div>
            <h3 className="font-display text-xl font-medium text-white">More from GitHub</h3>
            <p className="mt-1.5 text-xs text-slate-500">
              Public repositories fetched live and sorted by most recently updated.
            </p>
          </div>
          <a
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-400 transition-colors hover:text-white"
          >
            View all repositories
            <Icon name="ArrowUpRight" size={15} />
          </a>
        </Reveal>

        {usedFallback && (
          <Reveal className="mt-6 rounded-xl border border-amber-400/20 bg-amber-400/[0.05] px-4 py-3 text-xs leading-relaxed text-amber-200/80">
            GitHub is unavailable right now, so only the two resume projects with verified repository
            links are shown below.
          </Reveal>
        )}

        {status === 'loading' ? (
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 6 }, (_, index) => (
              <CardSkeleton key={index} />
            ))}
          </div>
        ) : otherRepos.length > 0 ? (
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {otherRepos.map((repo, index) => (
              <Reveal key={repo.id || repo.name} delay={(index % 3) * 70} className="h-full">
                <ProjectCard project={toCard(repo)} />
              </Reveal>
            ))}
          </div>
        ) : null}
      </div>
    </section>
  )
}
