import Reveal from './Reveal'

export default function Section({ id, eyebrow, title, intro, children, actions }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="portfolio-section page-width">
      <div className={id === 'contact' ? 'contact-panel' : undefined}>
        <Reveal className="mb-9 flex flex-wrap items-end justify-between gap-5">
          <div>
            <p className="section-label">{eyebrow}</p>
            <h2 id={`${id}-title`} className="mt-2.5 text-[clamp(32px,3.3vw,47px)] leading-[1.2] font-bold tracking-[-0.045em]">
              {title}
            </h2>
          </div>
          {intro && <p className="max-w-[390px] text-[15px] leading-7 text-muted">{intro}</p>}
          {actions}
        </Reveal>
        {children}
      </div>
    </section>
  )
}
