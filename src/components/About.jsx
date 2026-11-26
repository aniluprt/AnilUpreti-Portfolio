import { aboutCards } from '../data/content.js'
import Icon from './Icon.jsx'
import Reveal from './Reveal.jsx'
import SectionHeading from './SectionHeading.jsx'

export default function About() {
  return (
    <section id="about" className="section-divider py-24 sm:py-28">
      <div className="container-page grid gap-14 lg:grid-cols-[1.15fr_0.85fr] lg:gap-20">
        <div>
          <SectionHeading index="01" eyebrow="About me" title="About Me" />

          <Reveal delay={80} className="mt-8 space-y-5 text-[15px] leading-8 text-slate-400 sm:text-base">
            <p>
              I&apos;m Anil Upreti, a Computer Science student at Taylor&apos;s University with practical
              experience in frontend and backend development. I enjoy building cross-platform applications,
              designing secure backend systems, and developing solutions that solve real-world problems.
            </p>
            <p>
              My project experience includes a React Native NFC Bus Fare Management System with cashless
              payment integration and an analytics dashboard, as well as a Laravel-based Blog Management
              System featuring role-based access control and secure RESTful APIs.
            </p>
            <p>I&apos;m continuously learning new technologies and improving my software development skills.</p>
          </Reveal>
        </div>

        <div className="grid self-center gap-4 sm:grid-cols-2">
          {aboutCards.map((card, index) => (
            <Reveal key={card.label} delay={index * 70}>
              <div className="surface group h-full p-5 transition-all duration-300 hover:-translate-y-1 hover:border-accent/30 hover:bg-white/[0.035]">
                <div className="mb-5 flex h-10 w-10 items-center justify-center rounded-xl border border-white/[0.08] bg-white/[0.04] text-accent-soft transition-colors group-hover:border-accent/30 group-hover:bg-accent/10">
                  <Icon name={card.icon} size={18} />
                </div>
                <p className="text-[10px] font-medium uppercase tracking-[0.18em] text-slate-500">
                  {card.label}
                </p>
                <p className="mt-1.5 font-display text-sm font-medium leading-snug text-slate-100">
                  {card.value}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
