import { experience } from '../data/content.js'
import Icon from './Icon.jsx'
import Reveal from './Reveal.jsx'
import SectionHeading from './SectionHeading.jsx'

export default function Experience() {
  return (
    <section id="experience" className="section-divider py-24 sm:py-28">
      <div className="container-page">
        <SectionHeading
          index="04"
          eyebrow="Experience & training"
          title="Experience & Training"
          description="Practical training in frontend and backend development."
        />

        <div className="relative mt-12 max-w-4xl pl-8 sm:pl-10">
          <span className="absolute bottom-2 left-[5px] top-2 w-px bg-gradient-to-b from-accent/50 via-white/10 to-transparent" aria-hidden="true" />
          {experience.map((item) => (
            <Reveal key={item.organization} className="relative">
              <span className="absolute -left-[30px] top-7 h-[11px] w-[11px] rounded-full border-2 border-accent bg-ink-950 shadow-[0_0_14px_2px_rgba(109,140,255,0.35)]" aria-hidden="true" />
              <div className="surface p-6 transition-colors duration-300 hover:border-accent/25 sm:p-7">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <h3 className="font-display text-lg font-medium text-white">{item.role}</h3>
                  <span className="inline-flex items-center gap-2 rounded-lg border border-white/10 bg-white/[0.04] px-3 py-1.5 font-mono text-[11px] text-slate-400">
                    <Icon name="CalendarDays" size={13} />
                    {item.duration}
                  </span>
                </div>
                <p className="mt-2 text-sm font-medium text-accent-soft">{item.organization}</p>
                <p className="mt-1 flex items-center gap-1.5 text-xs text-slate-500">
                  <Icon name="MapPin" size={13} />
                  {item.location}
                </p>
                <p className="mt-5 max-w-2xl text-[14px] leading-7 text-slate-400">{item.description}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
