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
    text: 'I sharpen problem solving with DSA in C++. In projects I understand the data first, keep logic modular and testable, and only claim what the evidence supports.',
  },
  {
    Icon: Target,
    title: 'Looking for',
    text: 'Internships and entry-level roles in AI/ML, Python, software, data and backend engineering.',
  },
]

export default function About() {
  return (
    <Section id="about" eyebrow="About me" title="Code. Create. Innovate.">
      <div className="grid gap-10 lg:grid-cols-[1.1fr_1fr]">
        <Reveal className="space-y-5 text-base leading-relaxed text-muted sm:text-lg">
          <p>
            I'm a final-year AI & ML engineering student from Pune who enjoys turning ideas into complete, working applications,
            not just notebooks. My projects span an end-to-end business intelligence platform, a SQL Server data
            warehouse and a full-stack community web app.
          </p>
          <p>
            I work mostly in <span className="font-medium text-fg">Python</span> and{' '}
            <span className="font-medium text-fg">SQL</span>, using pandas, scikit-learn and Streamlit for data and ML
            work, relational databases for storage and analytics, and{' '}
            <span className="font-medium text-fg">C++</span> for data structures & algorithms practice. I care about clean structure, honest results and
            code that other people can read and test.
          </p>
          <p>
            Right now I'm going deeper into machine learning and backend
            development, and learning the software-engineering practices that make projects maintainable.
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
