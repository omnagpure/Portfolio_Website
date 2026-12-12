import { Binary, Brain, Database, GitBranch, Server, Terminal, BookOpen } from 'lucide-react'
import Section from '../components/Section'
import Reveal from '../components/Reveal'
import { currentlyLearning } from '../data/profile'
import { toneAt } from '../lib/tones'

// Icon per topic; anything not listed falls back to a book.
const iconFor = {
  'Data Structures & Algorithms': Binary,
  'Advanced Python': Terminal,
  SQL: Database,
  'Machine Learning': Brain,
  'Backend Development': Server,
  'Software Engineering': GitBranch,
}

export default function Learning() {
  return (
    <Section id="learning" eyebrow="Currently learning" title="What I'm working on next">
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {currentlyLearning.map((l, i) => {
          const t = toneAt(i)
          const Icon = iconFor[l.topic] ?? BookOpen
          return (
            <Reveal as="li" key={l.topic} delay={i * 0.04} className={`card card-hover flex items-start gap-4 p-5 ${t.hover}`}>
              <span className={`grid h-10 w-10 shrink-0 place-items-center rounded-xl ${t.tile}`}>
                <Icon size={18} aria-hidden="true" />
              </span>
              <div>
                <h3 className="font-semibold">{l.topic}</h3>
                <p className="mt-0.5 text-sm text-muted">{l.note}</p>
              </div>
            </Reveal>
          )
        })}
      </ul>
    </Section>
  )
}
