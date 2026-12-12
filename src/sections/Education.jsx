import { GraduationCap } from 'lucide-react'
import Section from '../components/Section'
import Reveal from '../components/Reveal'
import { education } from '../data/profile'
import { toneAt } from '../lib/tones'

export default function Education() {
  return (
    <Section id="education" eyebrow="Education" title="Academic background" className="section-tint">
      <ol className="relative pl-8 sm:pl-10">
        <span className="absolute bottom-4 left-0 top-4 w-0.5 rounded-full bg-line" aria-hidden="true" />
        {education.map((e, i) => {
          const t = toneAt([3, 1, 0][i] ?? i)
          return (
          <Reveal as="li" key={e.degree} className="relative [&:not(:last-child)]:mb-6">
            <span className={`absolute -left-[47px] grid h-8 w-8 place-items-center rounded-full ring-4 ring-bg sm:-left-[55px] ${t.tile}`}>
              <GraduationCap size={16} aria-hidden="true" />
            </span>
            <div className={`card card-hover relative overflow-hidden p-6 sm:p-8 ${t.hover}`}>
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <h3 className="font-display text-xl font-bold">{e.degree}</h3>
                  <p className={`mt-1 font-medium ${t.text}`}>{e.field}</p>
                  <p className="mt-1 text-muted">
                    {e.institution} · {e.location}
                  </p>
                </div>
                <div className="flex flex-col items-start gap-2 sm:items-end">
                  <span className="chip">{e.period}</span>
                  {e.score && <span className={`rounded-full border px-3 py-1 text-sm font-bold ${t.chip}`}>{e.score}</span>}
                </div>
              </div>
              {e.coursework?.length > 0 && (
                <>
                  <h4 className="mt-6 text-sm font-semibold uppercase tracking-wider text-muted">Relevant coursework</h4>
                  <ul className="mt-3 flex flex-wrap gap-2">
                    {e.coursework.map((c) => (
                      <li key={c} className={`rounded-full border px-3 py-1 text-[0.8rem] font-medium ${t.chip}`}>
                        {c}
                      </li>
                    ))}
                  </ul>
                </>
              )}
            </div>
          </Reveal>
          )
        })}
      </ol>
    </Section>
  )
}
