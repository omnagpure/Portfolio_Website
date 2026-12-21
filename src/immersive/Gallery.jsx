import { useRef, useState } from 'react'
import { ArrowLeft, ArrowRight, ArrowUpRight, ExternalLink } from 'lucide-react'
import { projects } from '../data/projects'
import { getProjectImages } from '../lib/assets'
import { GithubIcon } from '../components/BrandIcons'

const number = (n) => String(n).padStart(2, '0')

export default function Gallery() {
  const [index, setIndex] = useState(0)
  const [shot, setShot] = useState(0)
  const start = useRef(null)
  const current = projects[index]
  const images = getProjectImages(current.slug)
  function select(i) {
    setIndex((i + projects.length) % projects.length)
    setShot(0)
  }
  function swipe(event) {
    if (!start.current) return
    const dx = event.changedTouches[0].clientX - start.current.clientX
    const dy = event.changedTouches[0].clientY - start.current.clientY
    if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy) * 1.4) select(index + (dx < 0 ? 1 : -1))
    start.current = null
  }

  return (
    <div
      className="work-deck"
      role="region"
      aria-roledescription="carousel"
      aria-label="Projects"
      onKeyDown={(event) => {
        if (event.key === 'ArrowLeft') select(index - 1)
        if (event.key === 'ArrowRight') select(index + 1)
      }}
      onTouchStart={(event) => {
        start.current = event.touches[0]
      }}
      onTouchEnd={swipe}
    >
      <div className="work-controls">
        <span className="immersive-label">Selected work</span>
        <span className="work-index">
          {number(index + 1)} <span>/ {number(projects.length)}</span>
        </span>
        <button className="immersive-icon" onClick={() => select(index - 1)} aria-label="Previous project">
          <ArrowLeft size={19} />
        </button>
        <button className="immersive-icon" onClick={() => select(index + 1)} aria-label="Next project">
          <ArrowRight size={19} />
        </button>
      </div>
      <div aria-live="polite" aria-atomic="true" className="work-copy">
        <div key={current.slug} className="immersive-enter">
          <p className="immersive-kicker">
            {current.category} <span> / </span> {current.status}
          </p>
          <h2>{current.short}</h2>
          <p className="immersive-prose">{current.summary}</p>
          <p className="work-stack">{current.stack.slice(0, 4).join('  ·  ')}</p>
          <div className="immersive-links">
            <a
              href={`/projects/${current.slug}`}
              target="_blank"
              rel="noopener noreferrer"
              className="immersive-action"
            >
              Case study <ArrowUpRight size={17} />
            </a>
            {(current.demo || current.setup) && (
              <a href={current.demo || current.setup} target="_blank" rel="noopener noreferrer">
                {current.demo ? 'Live site' : 'Run locally'} <ExternalLink size={15} />
              </a>
            )}
            {current.github && (
              <a href={current.github} target="_blank" rel="noopener noreferrer">
                <GithubIcon size={16} /> Code
              </a>
            )}
          </div>
        </div>
      </div>
      <div className="work-visual">
        <div className="work-frame" key={current.slug}>
          <div className="work-screen">
            {images[shot] && (
              <a
                href={images[shot].src}
                target="_blank"
                rel="noopener noreferrer"
                title="View full screenshot"
              >
                <img
                  key={images[shot].src}
                  src={images[shot].src}
                  alt={`${current.short} — ${images[shot].alt}`}
                  loading="lazy"
                />
              </a>
            )}
          </div>
        </div>
        {images.length > 1 && (
          <div className="shot-selector" role="group" aria-label="Project screenshots">
            {images.map((image, i) => (
              <button
                key={image.src}
                aria-pressed={i === shot}
                aria-label={image.alt}
                onClick={() => setShot(i)}
              >
                <span />
              </button>
            ))}
          </div>
        )}
      </div>
      <div className="work-strip" role="group" aria-label="Choose a project">
        {projects.map((project, i) => (
          <button
            key={project.slug}
            aria-label={project.short}
            title={project.short}
            aria-pressed={index === i}
            onClick={() => select(i)}
          >
            <span>{number(i + 1)}</span>
            <span>{project.short}</span>
          </button>
        ))}
      </div>
    </div>
  )
}
