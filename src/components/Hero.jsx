import { profile } from '../data/content.js'
import Icon from './Icon.jsx'
import Reveal from './Reveal.jsx'
import SocialLinks from './SocialLinks.jsx'

function TerminalVisual() {
  return (
    <div className="relative mx-auto w-full max-w-[560px]">
      <div className="pointer-events-none absolute -inset-10 rounded-full bg-accent/10 blur-[90px]" aria-hidden="true" />
      <div
        className="pointer-events-none absolute left-1/2 top-1/2 h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/[0.05] sm:h-[520px] sm:w-[520px]"
        aria-hidden="true"
      >
        <div className="absolute inset-8 animate-spin-slow rounded-full border border-dashed border-white/[0.06]" />
        <div className="absolute inset-20 rounded-full border border-accent/10" />
      </div>

      <div className="relative animate-float rounded-2xl border border-white/10 bg-ink-800/85 p-1 shadow-card backdrop-blur-xl sm:p-1.5">
        <div className="rounded-[14px] border border-white/[0.05] bg-[#0d0d0f]">
          <div className="flex items-center gap-2 border-b border-white/[0.06] px-4 py-3.5 sm:px-5">
            <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]/70" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]/70" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]/70" />
            <span className="ml-3 font-mono text-[10px] tracking-wide text-slate-500 sm:text-xs">
              anil@portfolio:~
            </span>
            <Icon name="Terminal" size={14} className="ml-auto text-slate-600" />
          </div>

          <div className="space-y-3 px-4 py-6 font-mono text-[11px] leading-relaxed sm:px-6 sm:py-8 sm:text-[13px]">
            <p>
              <span className="text-accent-soft">$</span> <span className="text-slate-200">whoami</span>
            </p>
            <p className="text-slate-400">
              Anil Upreti <span className="text-slate-600">//</span>{' '}
              <span className="text-slate-300">CS student &amp; full-stack developer</span>
            </p>
            <p className="pt-2">
              <span className="text-accent-soft">$</span> <span className="text-slate-200">cat focus.txt</span>
            </p>
            <p className="text-slate-400">
              <span className="text-accent">01.</span> cross-platform applications
              <br />
              <span className="text-accent">02.</span> secure backend systems
              <br />
              <span className="text-accent">03.</span> user-focused experiences
            </p>
            <p className="pt-2">
              <span className="text-accent-soft">$</span> <span className="text-slate-200">git status</span>
            </p>
            <p className="text-slate-400">
              building something useful <span className="ml-1 inline-block h-3.5 w-[7px] animate-blink bg-accent-soft align-middle" />
            </p>
          </div>
        </div>
      </div>

      <div className="absolute -right-2 top-10 hidden animate-pulse-soft rounded-xl border border-white/10 bg-ink-700/90 px-3 py-2 font-mono text-[10px] text-slate-300 shadow-card backdrop-blur sm:block">
        React Native
      </div>
      <div className="absolute -left-3 bottom-12 hidden rounded-xl border border-white/10 bg-ink-700/90 px-3 py-2 font-mono text-[10px] text-slate-300 shadow-card backdrop-blur sm:block">
        Laravel · REST API
      </div>
    </div>
  )
}

export default function Hero() {
  return (
    <section id="home" className="relative overflow-hidden pb-20 pt-32 sm:pt-36 lg:pb-28 lg:pt-40">
      <div className="hero-grid pointer-events-none absolute inset-0" aria-hidden="true" />

      <div className="container-page relative grid items-center gap-16 lg:grid-cols-[1.05fr_0.95fr] lg:gap-10">
        <Reveal className="max-w-2xl">
          <div className="mb-7 inline-flex items-center gap-2.5 rounded-full border border-white/10 bg-white/[0.03] px-3.5 py-2">
            <span className="h-1.5 w-1.5 rounded-full bg-accent shadow-[0_0_12px_3px_rgba(109,140,255,0.6)]" />
            <span className="text-[11px] font-medium uppercase tracking-[0.16em] text-slate-400">
              Computer Science Student · Developer
            </span>
          </div>

          <h1 className="font-display text-[2.75rem] font-semibold leading-[1.06] tracking-[-0.04em] text-white sm:text-6xl lg:text-[4.15rem]">
            Hi, I&apos;m
            <br />
            <span className="bg-gradient-to-r from-white via-accent-soft to-accent-violet bg-clip-text text-transparent">
              Anil Upreti.
            </span>
          </h1>

          <p className="mt-6 font-display text-base font-medium text-slate-300 sm:text-lg">
            {profile.role}
          </p>

          <p className="mt-5 max-w-xl text-[15px] leading-7 text-slate-400 sm:text-base">
            I build practical digital solutions through modern web and mobile technologies. Passionate
            about developing scalable applications, secure systems, and user-focused digital experiences.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-3">
            <a href="#projects" className="btn-primary">
              Explore My Projects
              <Icon name="ArrowUpRight" size={16} />
            </a>
            <a href="#contact" className="btn-secondary">
              Contact Me
              <Icon name="ArrowUpRight" size={16} />
            </a>
          </div>

          <div className="mt-10 flex flex-wrap items-center gap-4">
            <span className="text-[11px] uppercase tracking-[0.18em] text-slate-600">Find me on</span>
            <SocialLinks />
          </div>
        </Reveal>

        <Reveal delay={140} className="w-full">
          <TerminalVisual />
        </Reveal>
      </div>
    </section>
  )
}
