import { ChevronRight, ChevronDown } from 'lucide-react'

// Left-to-right pipeline on desktop, top-to-bottom on mobile.
export default function ArchitectureDiagram({ stages, title }) {
  return (
    <figure className="card overflow-hidden p-5 sm:p-6" aria-label={`${title} architecture diagram`}>
      <ol className="flex flex-col items-stretch gap-2 lg:flex-row lg:items-stretch">
        {stages.map((s, i) => (
          <li key={s.label} className="flex flex-col items-center gap-2 lg:flex-1 lg:flex-row">
            <div className="w-full flex-1 rounded-xl border border-line bg-surface-2 p-4 lg:h-full">
              <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-accent">
                {String(i + 1).padStart(2, '0')}
              </p>
              <p className="mt-1 font-display text-sm font-bold">{s.label}</p>
              <ul className="mt-2 space-y-1">
                {s.items.map((it) => (
                  <li key={it} className="text-xs leading-snug text-muted">
                    {it}
                  </li>
                ))}
              </ul>
            </div>
            {i < stages.length - 1 && (
              <>
                <ChevronDown size={18} className="shrink-0 text-accent lg:hidden" aria-hidden="true" />
                <ChevronRight size={18} className="hidden shrink-0 text-accent lg:block" aria-hidden="true" />
              </>
            )}
          </li>
        ))}
      </ol>
      <figcaption className="mt-4 text-center text-xs text-muted">System architecture and data flow</figcaption>
    </figure>
  )
}
