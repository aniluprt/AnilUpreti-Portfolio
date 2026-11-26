import Reveal from './Reveal.jsx'

export default function SectionHeading({ index, eyebrow, title, description, centered = false }) {
  return (
    <Reveal className={`max-w-2xl ${centered ? 'mx-auto text-center' : ''}`}>
      <div className={`mb-4 flex items-center gap-3 ${centered ? 'justify-center' : ''}`}>
        <span className="font-mono text-xs tracking-[0.2em] text-accent-soft">{index}</span>
        <span className="h-px w-8 bg-white/15" />
        <span className="text-xs font-medium uppercase tracking-[0.22em] text-slate-500">
          {eyebrow}
        </span>
      </div>
      <h2 className="font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl lg:text-[2.7rem]">
        {title}
      </h2>
      {description && (
        <p className="mt-4 text-[15px] leading-relaxed text-slate-400">{description}</p>
      )}
    </Reveal>
  )
}
