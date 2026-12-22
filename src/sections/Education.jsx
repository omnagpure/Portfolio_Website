import { GraduationCap } from 'lucide-react'
import Section from '../components/Section'
import Reveal from '../components/Reveal'
import { education } from '../data/profile'
import { toneAt } from '../lib/tones'

export default function Education() {
  return (
    <Section id="education" eyebrow="Education" title="Academic background">
      <ol className="divide-y divide-line border-y border-line">
        {education.map((e, i) => {
          const t = toneAt([3, 1, 0][i] ?? i)
          return (
            <Reveal as="li" key={e.degree} className="history-row">
              <div className="flex items-center gap-3 text-[13px] font-semibold text-muted">
                <span className={`grid size-8 place-items-center rounded-lg ${t.tile}`}>
                  <GraduationCap size={16} aria-hidden="true" />
                </span>
                {e.period}
              </div>
              <div>
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <h3 className="text-[22px] leading-tight font-bold tracking-[-0.035em]">{e.degree}</h3>
                  {e.score && <span className={`rounded-lg border px-3 py-1.5 text-xs font-bold ${t.chip}`}>{e.score}</span>}
                </div>
                <p className={`mt-2 text-sm font-bold ${t.text}`}>{e.field}</p>
                <p className="mt-1 text-sm leading-6 text-muted">{e.institution} · {e.location}</p>
                {e.coursework?.length > 0 && (
                  <>
                    <h4 className="mt-5 text-xs font-semibold uppercase tracking-wider text-muted">Relevant coursework</h4>
                    <ul className="mt-3 flex flex-wrap gap-2">
                      {e.coursework.map((c) => (
                        <li key={c} className={`rounded-[7px] border px-[11px] py-[7px] text-xs ${t.chip}`}>{c}</li>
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
