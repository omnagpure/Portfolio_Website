import { Brain, GraduationCap, Lightbulb, Target } from 'lucide-react'
import Section from '../components/Section'
import Reveal from '../components/Reveal'
import { toneAt } from '../lib/tones'

const pillars = [
  {
    Icon: GraduationCap,
    title: 'Education',
    text: 'B.E. in Artificial Intelligence & Machine Learning at PES Modern College of Engineering, Pune (CGPA 8.314).',
  },
  {
    Icon: Brain,
    title: 'Focus areas',
    text: 'Machine learning, Python development, data engineering with SQL, and building usable software around models.',
  },
  {
    Icon: Lightbulb,
    title: 'How I solve problems',
    text: 'I practise DSA in C++. In projects I look at the data before modelling anything, and I write tests for the logic so I can change it later without breaking it.',
  },
  {
    Icon: Target,
    title: 'Looking for',
    text: 'Internships and entry-level roles in AI/ML, Python, software, data and backend engineering.',
  },
]

export default function About() {
  return (
    <Section id="about" eyebrow="About" title="A bit about me">
      <div className="grid gap-10 lg:grid-cols-[1.1fr_1fr]">
        <Reveal className="space-y-5 text-base leading-relaxed text-muted sm:text-lg">
          <p>
            I'm a final-year AI & ML engineering student from Pune. I like finishing things: my projects end up as apps
            people can open, not notebooks. The latest are a prompt-injection detector (a fine-tuned DistilBERT model), a
            multi-agent research assistant that cites every claim, and Vesper, a BI tool that turns spreadsheets into reports.
          </p>
          <p>
            I work mostly in <span className="font-medium text-fg">Python</span> and{' '}
            <span className="font-medium text-fg">SQL</span>: pandas and scikit-learn for data, Hugging Face for models,
            LangGraph and FastAPI for LLM apps. I practise data structures & algorithms in{' '}
            <span className="font-medium text-fg">C++</span>.
          </p>
          <p>
            I'm looking for an internship or entry-level role where I can work on ML or backend systems with people who
            review my code.
          </p>
        </Reveal>
        <div className="grid gap-4 sm:grid-cols-2">
          {pillars.map(({ Icon, title, text }, i) => {
            const t = toneAt(i + 1)
            return (
              <Reveal key={title} delay={i * 0.06} className={`card card-hover p-5 ${t.hover}`}>
                <span className={`grid h-10 w-10 place-items-center rounded-xl ${t.tile}`}>
                  <Icon size={19} aria-hidden="true" />
                </span>
                <h3 className="mt-4 font-display text-base font-bold">{title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-muted">{text}</p>
              </Reveal>
            )
          })}
        </div>
      </div>
    </Section>
  )
}
