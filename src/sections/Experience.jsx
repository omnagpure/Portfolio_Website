import { ArrowUpRight, ChevronDown } from 'lucide-react'
import Section from '../components/Section'
import Reveal from '../components/Reveal'
import { experience } from '../data/profile'
import { toneAt } from '../lib/tones'

const kindStyle = {
  professional: { label: 'Professional', cls: 'bg-blue-50 text-accent dark:bg-emerald-500/10 dark:text-emerald-400' },
  freelance: { label: 'Freelance', cls: 'bg-blue-100 text-accent dark:bg-amber-500/10 dark:text-amber-400' },
  academic: { label: 'Academic', cls: 'bg-sky-500/10 text-accent dark:text-sky-400' },
  personal: { label: 'Personal project', cls: 'bg-slate-200/65 text-accent dark:bg-violet-500/10 dark:text-violet-300' },
}

export default function Experience() {
  return (
    <Section
      id="experience"
      eyebrow="Experience"
      title="Practical experience"
    >
      <div className="divide-y divide-line border-y border-line">
        {experience.map((x, i) => {
          const k = kindStyle[x.kind]
          const t = toneAt(i + 1)
          return (
            <Reveal key={x.title} delay={i * 0.05}>
              <details className="group">
                <summary className="grid cursor-pointer list-none grid-cols-[1fr_auto] items-center gap-x-4 gap-y-2 px-1 py-5 hover:bg-surface/50 sm:grid-cols-[1fr_150px_auto] sm:px-3 [&::-webkit-details-marker]:hidden">
                  <span className="text-lg leading-tight font-bold tracking-tight sm:text-[21px]">{x.title}</span>
                  <span className={`w-fit rounded-lg px-3 py-1.5 text-[13px] font-semibold ${k.cls}`}>{k.label}</span>
                  <ChevronDown size={18} aria-hidden="true" className="text-muted group-open:rotate-180 motion-safe:transition-transform max-sm:col-start-2 max-sm:row-start-1 max-sm:row-span-2" />
                </summary>
                <div className="space-y-2.5 px-1 pb-6 text-sm text-muted sm:px-3">
                  {x.org !== k.label && x.org !== x.title && <p className="font-bold">{x.org}</p>}
                  {x.link ? (
                    <a href={x.link} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 font-bold hover:text-accent hover:underline">
                      {x.description || x.title} <ArrowUpRight size={13} />
                    </a>
                  ) : x.description && (
                    <p className="font-bold">{x.description}</p>
                  )}
                  <ul className="max-w-[780px] space-y-1 leading-[1.75]">
                    {x.points.map((p) => (
                      <li key={p} className="flex gap-2.5">
                        <span className={`mt-2 h-1.5 w-1.5 shrink-0 rounded-full ${t.dot}`} aria-hidden="true" />
                        {p}
                      </li>
                    ))}
                  </ul>
                </div>
              </details>
            </Reveal>
          )
        })}
      </div>
    </Section>
  )
}
