import { profile } from '../data/content.js'
import Icon from './Icon.jsx'

const socials = [
  { label: 'GitHub', href: profile.github, icon: 'Github' },
  { label: 'LinkedIn', href: profile.linkedin, icon: 'Linkedin' },
  { label: 'Email', href: `mailto:${profile.email}`, icon: 'Mail' },
]

export default function Footer() {
  return (
    <footer className="section-divider pb-10 pt-14">
      <div className="container-page">
        <div className="flex flex-col gap-8 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <a href="#home" className="font-display text-lg font-semibold tracking-tight text-white">
              Anil Upreti
            </a>
            <p className="mt-2 text-sm text-slate-500">Designed &amp; Built with passion.</p>
          </div>

          <div className="flex items-center gap-2.5">
            {socials.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target={social.href.startsWith('mailto:') ? undefined : '_blank'}
                rel={social.href.startsWith('mailto:') ? undefined : 'noopener noreferrer'}
                aria-label={social.label}
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/[0.08] bg-white/[0.02] text-slate-500 transition-all duration-300 hover:-translate-y-0.5 hover:border-accent/35 hover:text-white"
              >
                <Icon name={social.icon} size={17} />
              </a>
            ))}
          </div>
        </div>

        <div className="mt-12 flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.06] pt-6 text-xs text-slate-600">
          <p>© {new Date().getFullYear()} Anil Upreti. All rights reserved.</p>
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="inline-flex items-center gap-1.5 transition-colors hover:text-white"
          >
            Back to top
            <Icon name="ArrowUp" size={14} />
          </button>
        </div>
      </div>
    </footer>
  )
}
