import { education } from '../data/content.js'
import Icon from './Icon.jsx'
import Reveal from './Reveal.jsx'
import SectionHeading from './SectionHeading.jsx'

export default function Education() {
  return (
    <section id="education" className="section-divider py-24 sm:py-28">
      <div className="container-page">
        <SectionHeading index="05" eyebrow="Education" title="Education" />

        <div className="mt-12 grid gap-4 md:grid-cols-2">
          {education.map((item, index) => (
            <Reveal key={item.degree} delay={index * 90}>
              <div className="surface group flex h-full gap-4 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-accent/25 sm:p-7">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white/[0.08] bg-white/[0.04] text-accent-soft transition-colors group-hover:border-accent/30 group-hover:bg-accent/10">
                  <Icon name="GraduationCap" size={20} />
                </span>
                <div>
                  <h3 className="font-display text-base font-medium leading-snug text-white">
                    {item.degree}
                  </h3>
                  <p className="mt-2 text-sm font-medium text-slate-300">{item.school}</p>
                  <p className="mt-1 text-xs text-slate-500">{item.detail}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
