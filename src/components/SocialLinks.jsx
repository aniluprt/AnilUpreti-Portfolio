import { profile } from '../data/content.js'
import Icon from './Icon.jsx'

const links = [
  { label: 'GitHub', href: profile.github, icon: 'Github' },
  { label: 'LinkedIn', href: profile.linkedin, icon: 'Linkedin' },
  { label: 'Email', href: `mailto:${profile.email}`, icon: 'Mail' },
]

export default function SocialLinks({ className = '' }) {
  return (
    <div className={`flex items-center gap-2.5 ${className}`}>
      {links.map((link) => (
        <a
          key={link.label}
          href={link.href}
          target={link.href.startsWith('mailto:') ? undefined : '_blank'}
          rel={link.href.startsWith('mailto:') ? undefined : 'noopener noreferrer'}
          aria-label={link.label}
          className="group flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.025] text-slate-400 transition-all duration-300 hover:-translate-y-0.5 hover:border-accent/40 hover:bg-accent/10 hover:text-white"
        >
          <Icon name={link.icon} size={17} className="transition-transform duration-300 group-hover:scale-110" />
        </a>
      ))}
    </div>
  )
}
