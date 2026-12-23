import { Database, Globe, LayoutDashboard } from 'lucide-react'
import { getProjectImages } from '../lib/assets'

const iconFor = { 'AI / ML': LayoutDashboard, 'Data Engineering': Database, 'Web Development': Globe }

// Shows the first screenshot if one exists, otherwise a clean generated cover.
export default function ProjectCover({ project, className = '', fullSize = false }) {
  const [img] = getProjectImages(project.slug)
  if (img)
    return (
      <img
        src={fullSize ? img.src : img.preview}
        alt={`${project.short} screenshot`}
        loading="lazy"
        decoding="async"
        className={`h-full w-full object-cover object-top ${className}`}
      />
    )
  const Icon = iconFor[project.category] ?? LayoutDashboard
  return (
    <div className={`relative grid h-full w-full place-items-center overflow-hidden bg-gradient-to-br ${project.accent} ${className}`}>
      <div className="absolute inset-0 opacity-25 [background-image:linear-gradient(rgba(255,255,255,.35)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.35)_1px,transparent_1px)] [background-size:28px_28px]" aria-hidden="true" />
      <div className="relative flex flex-col items-center gap-3 px-6 text-center text-white">
        <Icon size={40} strokeWidth={1.6} aria-hidden="true" />
        <span className="font-display text-lg font-bold leading-tight drop-shadow">{project.short}</span>
      </div>
    </div>
  )
}
