import Reveal from './Reveal'

// Neutral section header: grey eyebrow label, title and a short grey rule.
export default function Section({ id, eyebrow, title, intro, children, className = '' }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className={`relative overflow-hidden py-20 sm:py-24 ${className}`}>
      <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal className="mb-10 max-w-2xl sm:mb-12">
          {eyebrow && (
            <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-line bg-surface px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-muted">
              <span className="h-1.5 w-1.5 rounded-full bg-muted/60" aria-hidden="true" />
              {eyebrow}
            </p>
          )}
          <h2 id={`${id}-title`} className="font-display text-3xl font-bold tracking-tight sm:text-4xl">
            {title}
          </h2>
          <span className="mt-4 block h-1 w-12 rounded-full bg-fg/15" aria-hidden="true" />
          {intro && <p className="mt-4 text-base leading-relaxed text-muted">{intro}</p>}
        </Reveal>
        {children}
      </div>
    </section>
  )
}
