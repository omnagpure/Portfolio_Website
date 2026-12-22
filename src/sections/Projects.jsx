import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import Section from '../components/Section'
import ProjectCard from '../components/ProjectCard'
import { categories, projects } from '../data/projects'

export default function Projects() {
  const [filter, setFilter] = useState('All')
  const available = categories.filter((c) => c === 'All' || projects.some((p) => p.category === c))
  const shown = filter === 'All' ? projects : projects.filter((p) => p.category === filter)

  return (
    <Section
      id="projects"
      eyebrow="Featured projects"
      title="Things I've built"
      actions={
        <div role="tablist" aria-label="Filter projects by category" className="flex flex-wrap gap-2">
          {available.map((c) => (
            <button
              key={c}
              role="tab"
              aria-selected={filter === c}
              onClick={() => setFilter(c)}
              className={`relative rounded-lg px-3 py-2 text-xs font-semibold transition-colors ${
                filter === c ? 'text-[var(--fill-text)]' : 'border border-line bg-surface text-muted hover:text-fg'
              }`}
            >
              {filter === c && (
                <motion.span
                  layoutId="filter-pill"
                  className="fill-gradient absolute inset-0 rounded-lg"
                  transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                />
              )}
              <span className="relative">{c}</span>
            </button>
          ))}
        </div>
      }
    >
      <motion.div layout className="grid gap-[21px] md:grid-cols-2">
        <AnimatePresence initial={false}>
          {shown.map((p, i) => (
            <ProjectCard key={p.slug} project={p} wide={i < 2 || (i === shown.length - 1 && i % 2 === 0)} />
          ))}
        </AnimatePresence>
      </motion.div>
    </Section>
  )
}
