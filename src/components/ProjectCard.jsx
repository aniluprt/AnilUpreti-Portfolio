import Icon from './Icon.jsx'

const accents = {
  blue: {
    glow: 'from-[#6d8cff]/25 to-transparent',
    border: 'group-hover:border-accent/45',
    tag: 'border-accent/20 bg-accent/[0.08] text-accent-soft',
    letter: 'text-accent/20',
  },
  violet: {
    glow: 'from-[#9a7bff]/25 to-transparent',
    border: 'group-hover:border-accent-violet/45',
    tag: 'border-accent-violet/20 bg-accent-violet/[0.08] text-[#c4b2ff]',
    letter: 'text-accent-violet/20',
  },
  silver: {
    glow: 'from-white/[0.14] to-transparent',
    border: 'group-hover:border-white/25',
    tag: 'border-white/10 bg-white/[0.05] text-slate-300',
    letter: 'text-white/10',
  },
}

function initials(name) {
  return name
    .replace(/[^a-zA-Z0-9 ]/g, '')
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((word) => word[0])
    .join('')
    .toUpperCase()
}

function formatUpdated(value) {
  if (!value) return null
  const date = new Date(value)
  if (Number.isNaN(date.getTime())) return null
  return date.toLocaleDateString('en-US', { month: 'short', year: 'numeric' })
}

export default function ProjectCard({ project, featured = false }) {
  const accent = accents[project.accent] || accents.silver
  const updated = formatUpdated(project.updated_at)

  return (
    <a
      href={project.url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`View ${project.name} on GitHub`}
      className={`group flex h-full flex-col overflow-hidden rounded-2xl border border-white/[0.08] bg-ink-800/60 shadow-card transition-all duration-300 hover:-translate-y-1.5 hover:shadow-glow ${accent.border}`}
    >
      <div className={`relative h-24 overflow-hidden border-b border-white/[0.05] sm:h-28 ${featured ? 'lg:h-32' : ''}`}>
        <div className={`project-grid-bg absolute inset-0 bg-gradient-to-br ${accent.glow}`} />
        <div className="absolute -right-6 -top-10 h-32 w-32 rounded-full border border-white/[0.06]" />
        <div className="absolute -right-2 -top-6 h-20 w-20 rounded-full border border-dashed border-white/[0.07]" />
        <span className={`absolute bottom-3 left-5 font-display text-4xl font-bold tracking-tighter ${accent.letter}`}>
          {initials(project.name)}
        </span>
        <span className="absolute right-4 top-4 flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 bg-ink-950/70 text-slate-400 backdrop-blur transition-all duration-300 group-hover:border-white/30 group-hover:text-white">
          <Icon name="Github" size={16} />
        </span>
        {featured && (
          <span className="absolute bottom-3 right-4 rounded-md border border-accent/25 bg-accent/10 px-2 py-1 text-[9px] font-semibold uppercase tracking-[0.16em] text-accent-soft">
            Featured
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-start justify-between gap-3">
          <h3 className="font-display text-[15px] font-semibold leading-snug text-white transition-colors group-hover:text-accent-soft sm:text-base">
            {project.name}
          </h3>
          {updated && <span className="shrink-0 pt-0.5 text-[10px] text-slate-600">{updated}</span>}
        </div>

        <p className="mt-2.5 line-clamp-3 text-[12.5px] leading-[1.65] text-slate-400 sm:text-[13px]">
          {project.description ||
            'A public project by Anil Upreti. View the repository on GitHub.'}
        </p>

        {featured && project.highlights?.length > 0 && (
          <ul className="mt-3 space-y-1.5">
            {project.highlights.map((highlight) => (
              <li key={highlight} className="flex gap-2 text-[11.5px] leading-snug text-slate-500">
                <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-accent" />
                <span className="line-clamp-2">{highlight}</span>
              </li>
            ))}
          </ul>
        )}

        <div className="mt-auto pt-5">
          <div className="flex flex-wrap gap-1.5">
            {(project.tags || []).slice(0, 6).map((tag) => (
              <span key={tag} className={`chip ${accent.tag}`}>
                {tag}
              </span>
            ))}
          </div>
          <div className="mt-4 flex items-center justify-between border-t border-white/[0.06] pt-4">
            <span className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-300 transition-colors group-hover:text-white">
              View Project
              <Icon name="ArrowUpRight" size={15} className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </span>
            <span className="font-mono text-[10px] text-slate-600">GitHub</span>
          </div>
        </div>
      </div>
    </a>
  )
}
