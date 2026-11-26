import { profile } from '../data/content.js'
import Icon from './Icon.jsx'
import Reveal from './Reveal.jsx'
import SectionHeading from './SectionHeading.jsx'
import SocialLinks from './SocialLinks.jsx'

const contactCards = [
  {
    label: 'Email',
    value: profile.email,
    icon: 'Mail',
    href: `mailto:${profile.email}`,
    external: false,
  },
  {
    label: 'Phone',
    value: profile.phone,
    icon: 'Phone',
    href: `tel:${profile.phone}`,
    external: false,
  },
  {
    label: 'Location',
    value: profile.location,
    icon: 'MapPin',
    href: null,
    external: false,
  },
]

export default function Contact() {
  return (
    <section id="contact" className="section-divider py-24 sm:py-28">
      <div className="container-page">
        <SectionHeading
          index="07"
          eyebrow="Contact"
          title="Let's Work Together"
          description="Have an opportunity, project idea, or just want to connect? Feel free to reach out."
        />

        <div className="mt-12 grid gap-4 md:grid-cols-3">
          {contactCards.map((card, index) => {
            const content = (
              <>
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white/[0.08] bg-white/[0.04] text-accent-soft transition-colors group-hover:border-accent/30 group-hover:bg-accent/10">
                  <Icon name={card.icon} size={18} />
                </span>
                <span className="min-w-0">
                  <span className="block text-[10px] font-medium uppercase tracking-[0.18em] text-slate-500">
                    {card.label}
                  </span>
                  <span className="mt-1 block truncate text-sm text-slate-200 transition-colors group-hover:text-white">
                    {card.value}
                  </span>
                </span>
                {card.href && (
                  <Icon
                    name="ArrowUpRight"
                    size={15}
                    className="ml-auto shrink-0 text-slate-600 transition-colors group-hover:text-accent-soft"
                  />
                )}
              </>
            )

            return (
              <Reveal key={card.label} delay={index * 80}>
                {card.href ? (
                  <a
                    href={card.href}
                    className="group flex h-full items-center gap-4 rounded-2xl border border-white/[0.07] bg-white/[0.02] p-5 transition-all duration-300 hover:-translate-y-1 hover:border-accent/30 hover:bg-accent/[0.045]"
                  >
                    {content}
                  </a>
                ) : (
                  <div className="flex h-full items-center gap-4 rounded-2xl border border-white/[0.07] bg-white/[0.02] p-5">
                    {content}
                  </div>
                )}
              </Reveal>
            )
          })}
        </div>

        <Reveal delay={120} className="mt-8 flex flex-col gap-5 rounded-2xl border border-white/[0.07] bg-ink-800/50 p-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="eyebrow">Direct line</p>
            <p className="mt-2 font-display text-lg font-medium text-white">
              The quickest way to reach me is email.
            </p>
          </div>
          <a href={`mailto:${profile.email}`} className="btn-primary shrink-0">
            <Icon name="Mail" size={16} />
            Email Me
            <Icon name="ArrowUpRight" size={15} />
          </a>
        </Reveal>

        <Reveal delay={160} className="mt-9 flex flex-wrap items-center gap-4">
          <span className="text-[11px] uppercase tracking-[0.18em] text-slate-600">Elsewhere</span>
          <SocialLinks />
        </Reveal>
      </div>
    </section>
  )
}
