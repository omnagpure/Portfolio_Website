import { Link, useParams } from 'react-router-dom'
import { ArrowLeft, ArrowRight, CheckCircle2, ExternalLink } from 'lucide-react'
import { projects } from '../data/projects'
import { getProjectImages } from '../lib/assets'
import { useSeo } from '../lib/seo'
import { GithubIcon } from '../components/BrandIcons'
import ArchitectureDiagram from '../components/ArchitectureDiagram'
import ProjectCover from '../components/ProjectCover'
import Reveal from '../components/Reveal'
import NotFound from './NotFound'
import LiveDot from '../components/LiveDot'

function Block({ n, title, children }) {
  return (
    <Reveal as="section" className="scroll-mt-24" aria-labelledby={`cs-${n}`}>
      <h2 id={`cs-${n}`} className="flex items-baseline gap-3 font-display text-2xl font-bold tracking-tight">
        <span className="font-mono text-sm text-accent">{String(n).padStart(2, '0')}</span>
        {title}
      </h2>
      <div className="mt-4 text-base leading-relaxed text-muted">{children}</div>
    </Reveal>
  )
}

function Bullets({ items }) {
  return (
    <ul className="space-y-2.5">
      {items.map((t) => (
        <li key={t} className="flex gap-3">
          <CheckCircle2 size={18} className="mt-0.5 shrink-0 text-accent" aria-hidden="true" />
          <span>{t}</span>
        </li>
      ))}
    </ul>
  )
}

export default function ProjectDetail() {
  const { slug } = useParams()
  const idx = projects.findIndex((p) => p.slug === slug)
  const p = projects[idx]
  useSeo(p ? { title: p.title, description: p.summary, path: `/projects/${p.slug}` } : { title: 'Page not found' })
  if (!p) return <NotFound />
  const cs = p.caseStudy
  const shots = getProjectImages(p.slug)
  const next = projects[(idx + 1) % projects.length]
  const demoLink = p.demo ? (
    <a href={p.demo} target="_blank" rel="noopener noreferrer" className="btn btn-live">
      <LiveDot /> Visit Live Site <ExternalLink size={16} />
    </a>
  ) : p.setup && (
    <a href={p.setup} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">
      Run locally <ExternalLink size={16} />
    </a>
  )
  let n = 0

  return (
    <article className="pt-28 pb-20">
      <div className="mx-auto max-w-4xl px-5 sm:px-8">
        <Link to="/#projects" className="inline-flex items-center gap-1.5 text-sm font-medium text-muted hover:text-fg">
          <ArrowLeft size={15} /> All projects
        </Link>

        <header className="mt-6">
          <div className="flex flex-wrap items-center gap-2 text-xs font-medium">
            <span className="rounded-full bg-accent/10 px-2.5 py-1 text-accent">{p.category}</span>
            {p.demo ? (
              <span className="live-pill">
                <LiveDot /> {p.status}
              </span>
            ) : (
              <span className="chip">{p.status}</span>
            )}
          </div>
          <h1 className="mt-4 font-display text-3xl font-bold leading-tight tracking-tight sm:text-5xl">{p.title}</h1>
          <p className="mt-4 text-lg leading-relaxed text-muted">{p.summary}</p>
          <div className="mt-6 flex flex-wrap gap-3">
            {demoLink}
            {p.github && (
              <a href={p.github} target="_blank" rel="noopener noreferrer" className={`btn ${p.demo ? 'btn-ghost' : 'btn-primary'}`}>
                <GithubIcon size={16} /> GitHub Repository
              </a>
            )}
            {!demoLink && (
              <span className="btn btn-ghost cursor-default opacity-70" title="No public deployment yet">
                Live demo coming soon
              </span>
            )}
          </div>
        </header>

        <div className="mt-10 aspect-[16/8] overflow-hidden rounded-2xl border border-line">
          <ProjectCover project={p} />
        </div>

        <div className="mt-14 space-y-14">
          <Block n={++n} title="Overview">
            <p>{cs.overview}</p>
          </Block>
          <Block n={++n} title="The problem">
            <p>{p.problem}</p>
          </Block>
          <Block n={++n} title="Technology stack">
            <ul className="flex flex-wrap gap-2">
              {p.stack.map((t) => (
                <li key={t} className="chip">
                  {t}
                </li>
              ))}
            </ul>
          </Block>
          {cs.architecture?.length > 0 && (
            <Block n={++n} title="Architecture">
              <ArchitectureDiagram stages={cs.architecture} title={p.short} />
            </Block>
          )}
          <Block n={++n} title="How it works">
            <Bullets items={cs.implementation} />
          </Block>
          {cs.features?.length > 0 && (
            <Block n={++n} title="Features">
              <Bullets items={cs.features} />
            </Block>
          )}
          {shots.length > 0 && (
            <Block n={++n} title="Screenshots">
              <div className="grid gap-4 sm:grid-cols-2">
                {shots.map((s, i) => (
                  <a
                    key={s.src}
                    href={s.src}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`card card-hover block self-start overflow-hidden ${cs.wideFirstScreenshot && i === 0 ? 'sm:col-span-2' : ''}`}
                  >
                    <img src={s.src} alt={`${p.short}: ${s.alt}`} loading="lazy" decoding="async" className="max-h-[36rem] w-full object-contain" />
                    <span className="block px-3 py-2 text-xs capitalize text-muted">{s.alt}</span>
                  </a>
                ))}
              </div>
            </Block>
          )}
          {cs.challenges?.length > 0 && (
            <Block n={++n} title="What was hard">
              <div className="space-y-5">
                {cs.challenges.map((c) => (
                  <div key={c.challenge}>
                    <p className="font-medium text-fg">{c.challenge}</p>
                    <p className="mt-1">{c.solution}</p>
                  </div>
                ))}
              </div>
            </Block>
          )}
          <Block n={++n} title="Results">
            <Bullets items={cs.outcomes} />
          </Block>
          <Block n={++n} title="What's next">
            <Bullets items={cs.future} />
          </Block>
          <Block n={++n} title="Source & demo">
            <div className="flex flex-wrap gap-3">
              {p.github && (
                <a href={p.github} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">
                  <GithubIcon size={16} /> {p.github.replace('https://github.com/', '')}
                </a>
              )}
              {demoLink || (
                <p className="self-center text-sm">A public live demo is not available yet.</p>
              )}
            </div>
          </Block>
        </div>

        {next && next.slug !== p.slug && (
          <Link
            to={`/projects/${next.slug}`}
            className="card card-hover mt-16 flex items-center justify-between gap-4 p-6"
          >
            <span>
              <span className="block text-xs uppercase tracking-wider text-muted">Next project</span>
              <span className="mt-1 block font-display text-lg font-bold">{next.title}</span>
            </span>
            <ArrowRight className="shrink-0 text-accent" aria-hidden="true" />
          </Link>
        )}
      </div>
    </article>
  )
}
