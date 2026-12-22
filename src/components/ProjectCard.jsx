import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowUpRight, ExternalLink } from 'lucide-react'
import { GithubIcon } from './BrandIcons'
import ProjectCover from './ProjectCover'
import LiveDot from './LiveDot'

export default function ProjectCard({ project, wide }) {
  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.97 }}
      transition={{ duration: 0.35 }}
      className={`card card-hover group grid overflow-hidden ${wide ? 'md:col-span-2 md:grid-cols-[1.1fr_1fr]' : 'grid-rows-[auto_1fr]'}`}
    >
      <div className="relative min-w-0">
        <Link to={`/projects/${project.slug}`} className={`block overflow-hidden border-line ${wide ? 'aspect-video border-b md:absolute md:inset-0 md:aspect-auto md:border-r md:border-b-0' : 'aspect-[2/1] border-b'}`} tabIndex={-1} aria-hidden="true">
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
      <div className={`flex min-w-0 flex-col justify-center p-6 ${wide ? 'md:min-h-[340px] lg:p-10' : 'sm:p-7'}`}>
        <div className="flex flex-wrap items-center gap-2 text-xs font-medium">
          <span className="text-[10px] font-[750] tracking-[0.15em] text-accent uppercase">{project.category}</span>
          {project.demo ? (
            <span className="live-pill">
              <LiveDot /> {project.status}
            </span>
          ) : (
            <span className="text-muted">{project.status}</span>
          )}
        </div>
        <h3 className="my-3 text-[clamp(22px,2.3vw,27px)] leading-tight font-bold tracking-[-0.035em]">
          <Link to={`/projects/${project.slug}`} className="hover:text-accent">
            {project.title}
          </Link>
        </h3>
        <p className="text-sm leading-[1.8] text-muted">{project.summary}</p>
        <ul className="my-[22px] flex flex-wrap gap-2" aria-label="Technologies">
          {project.stack.slice(0, 4).map((t) => (
            <li key={t} className="chip">
              {t}
            </li>
          ))}
          {project.stack.length > 4 && (
            <li className="self-center text-xs text-muted" title={project.stack.slice(4).join(', ')}>
              +{project.stack.length - 4} more
            </li>
          )}
        </ul>
        <div className={`flex flex-wrap items-center gap-x-5 gap-y-3 text-[13px] font-bold ${wide ? '' : 'mt-auto'}`}>
          {project.demo && (
            <a href={project.demo} target="_blank" rel="noopener noreferrer" className="btn btn-live !px-3 !py-1.5 text-[13px]">
              <LiveDot /> Visit Live Site <ExternalLink size={14} />
            </a>
          )}
          <Link to={`/projects/${project.slug}`} className="inline-flex items-center gap-1 hover:underline">
            View Details <ArrowUpRight size={14} />
          </Link>
          {project.github && (
            <a href={project.github} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 hover:underline">
              <GithubIcon size={14} /> Code
            </a>
          )}
        </div>
      </div>
    </motion.article>
  )
}
