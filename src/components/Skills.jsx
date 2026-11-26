import { skillGroups } from '../data/content.js'
import Icon from './Icon.jsx'
import Reveal from './Reveal.jsx'
import SectionHeading from './SectionHeading.jsx'

export default function Skills() {
  return (
    <section id="skills" className="section-divider py-24 sm:py-28">
      <div className="container-page">
        <SectionHeading
          index="02"
          eyebrow="Skills"
          title="What I Work With"
          description="Technologies, patterns, and working skills drawn from the projects and training on my resume."
        />

        <div className="mt-12 space-y-12">
          {skillGroups.map((group, groupIndex) => (
            <div key={group.title}>
              <Reveal className="mb-5 flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="font-display text-lg font-medium text-white">{group.title}</h3>
                <p className="text-xs text-slate-500">{group.subtitle}</p>
              </Reveal>
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
                {group.items.map((item, index) => (
                  <Reveal key={item.name} delay={(index + groupIndex * 2) * 45}>
                    <div className="surface group flex h-full min-h-[86px] items-center gap-3 p-3.5 transition-all duration-300 hover:-translate-y-1 hover:border-accent/35 hover:bg-accent/[0.045] sm:p-4">
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-white/[0.07] bg-white/[0.035] text-slate-400 transition-colors group-hover:border-accent/30 group-hover:text-accent-soft">
                        <Icon name={item.icon} size={17} />
                      </span>
                      <span className="text-[12px] font-medium leading-snug text-slate-300 transition-colors group-hover:text-white sm:text-[13px]">
                        {item.name}
                      </span>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
