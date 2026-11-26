import { useEffect, useState } from 'react'
import { navLinks, profile, resumeAsset } from '../data/content.js'
import Icon from './Icon.jsx'

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [active, setActive] = useState('#home')

  useEffect(() => {
    const updateActive = () => {
      let current = '#home'
      navLinks.forEach(({ href }) => {
        const section = document.querySelector(href)
        if (section && section.getBoundingClientRect().top <= 140) current = href
      })
      setActive(current)
    }

    updateActive()
    window.addEventListener('scroll', updateActive, { passive: true })
    window.addEventListener('resize', updateActive)
    return () => {
      window.removeEventListener('scroll', updateActive)
      window.removeEventListener('resize', updateActive)
    }
  }, [])

  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key === 'Escape') setMenuOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])

  return (
    <header className="sticky top-0 z-50 border-b border-white/[0.06] bg-ink-950/80 backdrop-blur-xl">
      <div className="container-page flex h-[72px] items-center justify-between">
        <a
          href="#home"
          onClick={() => setMenuOpen(false)}
          className="group flex items-center gap-3"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/[0.12] bg-white/[0.04] font-display text-xs font-bold tracking-tight text-white transition-colors group-hover:border-accent/50">
            AU
          </span>
          <span className="font-display text-sm font-semibold uppercase tracking-[0.18em] text-white">
            Anil Upreti
          </span>
        </a>

        <nav className="hidden items-center gap-7 md:flex" aria-label="Main navigation">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={`nav-link ${active === link.href ? 'nav-link-active' : ''}`}
              aria-current={active === link.href ? 'page' : undefined}
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href={resumeAsset}
            download="Anil_Upreti_Resume.pdf"
            className="hidden items-center gap-2 rounded-xl border border-accent/30 bg-accent/10 px-4 py-2.5 text-xs font-semibold text-accent-soft transition-all duration-300 hover:-translate-y-0.5 hover:border-accent/60 hover:bg-accent/20 hover:text-white sm:inline-flex"
          >
            <Icon name="Download" size={15} />
            Download Resume
          </a>
          <button
            type="button"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            onClick={() => setMenuOpen((open) => !open)}
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] text-slate-300 transition-colors hover:border-white/25 hover:text-white md:hidden"
          >
            <Icon name={menuOpen ? 'X' : 'Menu'} size={20} />
          </button>
        </div>
      </div>

      <div
        id="mobile-menu"
        className={`overflow-hidden border-t border-white/[0.06] bg-ink-900/95 backdrop-blur-xl transition-[max-height,opacity] duration-300 md:hidden ${
          menuOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <nav className="container-page flex flex-col gap-1 py-4" aria-label="Mobile navigation">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className={`rounded-lg px-3 py-2.5 text-sm transition-colors ${
                active === link.href
                  ? 'bg-white/[0.06] text-white'
                  : 'text-slate-400 hover:bg-white/[0.04] hover:text-white'
              }`}
            >
              {link.label}
            </a>
          ))}
          <a
            href={resumeAsset}
            download="Anil_Upreti_Resume.pdf"
            onClick={() => setMenuOpen(false)}
            className="mt-2 inline-flex items-center justify-center gap-2 rounded-xl bg-white px-4 py-3 text-sm font-semibold text-ink-950"
          >
            <Icon name="Download" size={16} />
            Download Resume
          </a>
          <a
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-1 px-3 py-2 text-xs text-slate-500 hover:text-slate-300"
          >
            github.com/aniluprt ↗
          </a>
        </nav>
      </div>
    </header>
  )
}
