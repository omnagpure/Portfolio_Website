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
      intro="Each project has a full case study covering the problem, architecture, implementation, challenges and next steps."
    >
      <div role="tablist" aria-label="Filter projects by category" className="mb-8 flex flex-wrap gap-2">
        {available.map((c) => (
          <button
            key={c}
            role="tab"
            aria-selected={filter === c}
            onClick={() => setFilter(c)}
            className={`relative rounded-full px-4 py-2 text-sm font-medium transition-colors ${
              filter === c ? 'text-[var(--fill-text)]' : 'border border-line bg-surface text-muted hover:text-fg'
            }`}
          >
            {filter === c && (
              <motion.span
                layoutId="filter-pill"
                className="fill-gradient absolute inset-0 rounded-full"
                transition={{ type: 'spring', stiffness: 380, damping: 32 }}
              />
            )}
            <span className="relative">{c}</span>
          </button>
        ))}
      </div>
      <motion.div layout className="grid gap-6 md:grid-cols-2">
        <AnimatePresence initial={false}>
          {shown.map((p) => (
            <ProjectCard key={p.slug} project={p} />
          ))}
        </AnimatePresence>
      </motion.div>
    </Section>
  )
}
