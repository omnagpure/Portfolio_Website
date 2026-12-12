import { ArrowUpRight } from 'lucide-react'
import Section from '../components/Section'
import Reveal from '../components/Reveal'
import { experience } from '../data/profile'
import { toneAt } from '../lib/tones'

const kindStyle = {
  professional: { label: 'Professional', cls: 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400' },
  freelance: { label: 'Freelance', cls: 'bg-amber-500/10 text-amber-700 dark:text-amber-400' },
  academic: { label: 'Academic', cls: 'bg-sky-500/10 text-sky-700 dark:text-sky-400' },
  personal: { label: 'Personal project', cls: 'bg-violet-500/10 text-violet-700 dark:text-violet-300' },
}

export default function Experience() {
  return (
    <Section
      id="experience"
      eyebrow="Experience"
      title="Practical experience"
      intro="Hands-on work outside the classroom, each entry labelled as personal, academic, freelance or professional."
      className="section-tint"
    >
      <div className="grid gap-5 md:grid-cols-2">
        {experience.map((x, i) => {
          const k = kindStyle[x.kind]
          const t = toneAt(i + 1)
          return (
            <Reveal key={x.title} delay={i * 0.05} className={`card card-hover relative overflow-hidden p-6 ${t.hover}`}>
              <span className={`inline-block rounded-full px-2.5 py-1 text-xs font-semibold ${k.cls}`}>{k.label}</span>
              <h3 className="mt-3 font-display text-lg font-bold">{x.title}</h3>
              <p className="mt-0.5 text-sm text-muted">
                {x.link ? (
                  <a href={x.link} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 hover:text-accent">
                    {x.org} <ArrowUpRight size={13} />
                  </a>
                ) : (
                  x.org
                )}
              </p>
              <ul className="mt-4 space-y-2 text-sm leading-relaxed text-muted">
                {x.points.map((p) => (
                  <li key={p} className="flex gap-2.5">
                    <span className={`mt-2 h-1.5 w-1.5 shrink-0 rounded-full ${t.dot}`} aria-hidden="true" />
                    {p}
                  </li>
                ))}
              </ul>
            </Reveal>
          )
        })}
      </div>
    </Section>
  )
}
