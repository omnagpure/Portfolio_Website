import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowUpRight, ExternalLink } from 'lucide-react'
import { GithubIcon } from './BrandIcons'
import ProjectCover from './ProjectCover'
import LiveDot from './LiveDot'

export default function ProjectCard({ project }) {
  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.97 }}
      transition={{ duration: 0.35 }}
      className="card card-hover group flex flex-col overflow-hidden"
    >
      <div className="relative">
        <Link to={`/projects/${project.slug}`} className="block aspect-[2/1] overflow-hidden border-b border-line" tabIndex={-1} aria-hidden="true">
          <div className="h-full w-full transition-transform duration-500 group-hover:scale-[1.04]">
            <ProjectCover project={project} />
          </div>
        </Link>
        {project.demo && (
          <a
            href={project.demo}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${project.short} is live: open the website`}
            className="absolute left-3 top-3 inline-flex items-center gap-2 rounded-full border border-emerald-400/60 bg-emerald-700/95 px-3 py-1.5 text-xs font-bold tracking-wide text-white shadow-lg shadow-emerald-900/40 backdrop-blur transition-transform hover:scale-105"
          >
            <LiveDot /> LIVE <ExternalLink size={12} aria-hidden="true" />
          </a>
        )}
      </div>
      <div className="flex flex-1 flex-col p-5">
        <div className="flex flex-wrap items-center gap-2 text-xs font-medium">
          <span className="rounded-full bg-accent/10 px-2.5 py-1 text-accent">{project.category}</span>
          {project.demo ? (
            <span className="live-pill">
              <LiveDot /> {project.status}
            </span>
          ) : (
            <span className="text-muted">{project.status}</span>
          )}
        </div>
        <h3 className="mt-2.5 font-display text-lg font-bold leading-snug">
          <Link to={`/projects/${project.slug}`} className="hover:text-accent">
            {project.title}
          </Link>
        </h3>
        <p className="mt-1.5 line-clamp-2 text-sm leading-relaxed text-muted">{project.summary}</p>
        <ul className="mt-3 flex flex-wrap gap-1.5" aria-label="Technologies">
          {project.stack.slice(0, 4).map((t) => (
            <li key={t} className="rounded-md border border-line px-2 py-0.5 font-mono text-[11px] text-muted">
              {t}
            </li>
          ))}
          {project.stack.length > 4 && (
            <li className="rounded-md px-1.5 py-0.5 font-mono text-[11px] text-muted" title={project.stack.slice(4).join(', ')}>
              +{project.stack.length - 4} more
            </li>
          )}
        </ul>
        <div className="mt-auto flex flex-wrap items-center gap-2 pt-4">
          {project.demo && (
            <a href={project.demo} target="_blank" rel="noopener noreferrer" className="btn btn-live !px-3 !py-1.5 text-[13px]">
              <LiveDot /> Visit Live Site <ExternalLink size={14} />
            </a>
          )}
          <Link to={`/projects/${project.slug}`} className="btn btn-primary !px-3 !py-1.5 text-[13px]">
            View Details <ArrowUpRight size={14} />
          </Link>
          {project.github && (
            <a href={project.github} target="_blank" rel="noopener noreferrer" className="btn btn-ghost !px-3 !py-1.5 text-[13px]">
              <GithubIcon size={14} /> Code
            </a>
          )}
        </div>
      </div>
    </motion.article>
  )
}
