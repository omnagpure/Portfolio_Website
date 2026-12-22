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
    >
      <div className="grid gap-[18px] md:grid-cols-2">
        {skillGroups.map((g, i) => {
          const Icon = icons[g.icon]
          const t = toneAt(i)
          return (
            <Reveal key={g.id} delay={i * 0.05} className={`card card-hover relative overflow-hidden p-6 sm:p-[29px] ${t.hover}`}>
              <div className="flex items-center gap-3">
                <span className={`grid size-9 place-items-center rounded-xl ${t.tile}`}>
                  <Icon size={20} aria-hidden="true" />
                </span>
                <h3 className="text-[19px] font-bold tracking-tight">{g.title}</h3>
              </div>
              <ul className="mt-[23px] flex flex-wrap gap-[9px]">
                {g.items.map((s) => (
                  <li key={s} className={`rounded-[7px] border px-[11px] py-[7px] text-xs ${t.chip}`}>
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
