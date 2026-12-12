import { Brain, Code, Cpu, Database, Layers, Wrench } from 'lucide-react'
import Section from '../components/Section'
import Reveal from '../components/Reveal'
import { skillGroups } from '../data/skills'
import { toneAt } from '../lib/tones'

const icons = { Brain, Code, Cpu, Database, Layers, Wrench }

export default function Skills() {
  return (
    <Section
      id="skills"
      eyebrow="Technical skills"
      title="Tools I build with"
      intro="Grouped by area. No made-up percentages, just the technologies I use in my projects and coursework."
      className="section-tint"
    >
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {skillGroups.map((g, i) => {
          const Icon = icons[g.icon]
          const t = toneAt(i)
          return (
            <Reveal key={g.id} delay={i * 0.05} className={`card card-hover relative overflow-hidden p-6 ${t.hover}`}>
              <div className="flex items-center gap-3">
                <span className={`grid h-11 w-11 place-items-center rounded-xl ${t.tile}`}>
                  <Icon size={20} aria-hidden="true" />
                </span>
                <h3 className="font-display text-lg font-bold">{g.title}</h3>
              </div>
              <ul className="mt-5 flex flex-wrap gap-2">
                {g.items.map((s) => (
                  <li key={s} className={`rounded-full border px-3 py-1 text-[0.8rem] font-medium ${t.chip}`}>
                    {s}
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
