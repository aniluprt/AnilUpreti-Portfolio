import { resumeAsset } from '../data/content.js'
import Icon from './Icon.jsx'
import Reveal from './Reveal.jsx'
import SectionHeading from './SectionHeading.jsx'

export default function ResumeSection() {
  return (
    <section id="resume" className="section-divider py-24 sm:py-28">
      <div className="container-page">
        <Reveal className="relative overflow-hidden rounded-3xl border border-white/[0.08] bg-ink-800/60 px-6 py-12 shadow-card sm:px-10 sm:py-14">
          <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-accent/10 blur-[90px]" aria-hidden="true" />
          <div className="relative grid items-center gap-10 md:grid-cols-[1fr_auto] md:gap-14">
            <div>
              <SectionHeading
                index="06"
                eyebrow="Resume"
                title="My Resume"
                description="A one-page overview of education, projects, training, skills, and languages."
              />
              <div className="mt-8 flex flex-wrap gap-3">
                <a href={resumeAsset} download="Anil_Upreti_Resume.pdf" className="btn-primary">
                  <Icon name="Download" size={16} />
                  Download Resume
                </a>
                <a href={resumeAsset} target="_blank" rel="noopener noreferrer" className="btn-secondary">
                  <Icon name="ExternalLink" size={16} />
                  Open in New Tab
                </a>
              </div>
              <p className="mt-4 flex items-center gap-2 font-mono text-[11px] text-slate-600">
                <Icon name="FileText" size={13} />
                Anil_Upreti_Resume.pdf
              </p>
            </div>

            <div className="relative hidden h-44 w-36 shrink-0 md:block" aria-hidden="true">
              <div className="absolute inset-0 translate-x-3 translate-y-3 rotate-6 rounded-xl border border-white/[0.07] bg-white/[0.02]" />
              <div className="absolute inset-0 -translate-x-2 translate-y-1 -rotate-6 rounded-xl border border-white/[0.07] bg-white/[0.025]" />
              <div className="absolute inset-0 rounded-xl border border-white/[0.12] bg-ink-900 p-4 shadow-card">
                <div className="mb-4 flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-accent" />
                  <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-slate-500">
                    Resume.pdf
                  </span>
                </div>
                <div className="space-y-2.5">
                  <div className="h-2 w-3/4 rounded-full bg-white/15" />
                  <div className="h-1.5 w-full rounded-full bg-white/[0.07]" />
                  <div className="h-1.5 w-5/6 rounded-full bg-white/[0.07]" />
                  <div className="h-1.5 w-4/6 rounded-full bg-white/[0.07]" />
                  <div className="mt-5 h-1.5 w-2/3 rounded-full bg-accent/40" />
                  <div className="h-1.5 w-full rounded-full bg-white/[0.07]" />
                  <div className="h-1.5 w-3/4 rounded-full bg-white/[0.07]" />
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
