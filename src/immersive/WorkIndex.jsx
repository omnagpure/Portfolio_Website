import { useRef, useState } from 'react'
import { ArrowDownRight, ArrowUpRight, Minus, Plus, Maximize2 } from 'lucide-react'
import { categories, projects } from '../data/projects'
import { getProjectImages } from '../lib/assets'
import MediaViewer from './MediaViewer'

function ProjectNotes({ project }) {
  const study = project.caseStudy
  const topics = [
    ['Problem', [project.problem, study.overview]],
    ['Architecture', study.architecture?.map(({ label, items }) => label + ' — ' + items.join(' · '))],
    ['Implementation', study.implementation],
    ['Features', study.features],
    ['Challenges', study.challenges?.map(({ challenge, solution }) => challenge + ' ' + solution)],
    ['Results', study.outcomes],
    ['Next steps', study.future],
  ].filter(([, points]) => points?.length)
  const [topic, setTopic] = useState(0)
  return (
    <div className="study-notes">
      <div className="paper-filters" role="group" aria-label="Case study topics">
        {topics.map(([name], i) => (
          <button key={name} aria-pressed={i === topic} onClick={() => setTopic(i)}>{name}</button>
        ))}
      </div>
      <ul aria-live="polite">{topics[topic][1].map((point) => <li key={point}>{point}</li>)}</ul>
    </div>
  )
}

function Preview({ project }) {
  const images = getProjectImages(project.slug)
  const [shot, setShot] = useState(0)
  const [viewing, setViewing] = useState(false)
  const [study, setStudy] = useState(false)
  const notes = useRef(null)
  return (
    <div className="project-preview" id={`preview-${project.slug}`}>
      <div className="project-images">
        {images.length > 0 && (
          <button className="project-cover" onClick={() => setViewing(true)} aria-label={`Enlarge ${project.short} screenshot`}>
            <img src={images[shot].preview} alt={images[shot].alt} decoding="async" />
            <Maximize2 size={18} />
          </button>
        )}
        {images.length > 1 && (
          <div className="shot-belt" role="group" aria-label="Choose a screenshot">
            {images.map((image, i) => (
              <button key={image.src} onClick={() => setShot(i)} aria-pressed={shot === i}>
                <img src={image.preview} alt={image.alt} loading="lazy" decoding="async" />
              </button>
            ))}
          </div>
        )}
        {viewing && <MediaViewer images={images} initial={shot} close={() => setViewing(false)} />}
      </div>
      <div>
        <small>{project.status}</small>
        <p>{project.summary}</p>
        <div className="paper-tags">{project.stack.map((tech) => <span key={tech}>{tech}</span>)}</div>
        <div className="paper-actions">
          <button className="paper-action" aria-expanded={study} onClick={() => {
            setStudy(!study)
            if (!study) requestAnimationFrame(() => notes.current?.scrollIntoView({ block: 'nearest' }))
          }}>
            {study ? 'Hide case study' : 'Case study'} <ArrowDownRight size={16} />
          </button>
          {(project.demo || project.setup) && (
            <a href={project.demo || project.setup} target="_blank" rel="noreferrer">
              {project.demo ? 'Live site' : 'Run locally'} <ArrowUpRight size={14} />
            </a>
          )}
          {project.github && <a href={project.github} target="_blank" rel="noreferrer">Code <ArrowUpRight size={14} /></a>}
        </div>
      </div>
      {study && <div ref={notes} className="study-wrap"><ProjectNotes project={project} /></div>}
    </div>
  )
}

export default function WorkIndex() {
  const [category, setCategory] = useState('All')
  const [expanded, setExpanded] = useState(null)
  const filtered = (name) => projects.filter((p) => name === 'All' || p.category === name)
  return (
    <>
      <div className="paper-filters" role="group" aria-label="Project categories">
        {categories.map((name) => (
          <button key={name} aria-pressed={name === category} onClick={() => {
            setCategory(name)
            setExpanded(null)
          }}>{name} <b>{filtered(name).length}</b></button>
        ))}
      </div>
      <div className="project-index">
        {filtered(category).map((project) => {
          const active = expanded === project.slug
          return (
            <section key={project.slug}>
              <h2>
                <button className="project-row" aria-expanded={active} onClick={(event) => {
                  const row = event.currentTarget
                  setExpanded(active ? null : project.slug)
                  if (!active) requestAnimationFrame(() => row.scrollIntoView({ block: 'start' }))
                }}>
                  <small>{String(projects.indexOf(project) + 1).padStart(2, '0')}</small>
                  <span>{project.title}</span>
                  <small>{project.category}</small>
                  {active ? <Minus size={22} /> : <Plus size={22} />}
                </button>
              </h2>
              {active && <Preview project={project} />}
            </section>
          )
        })}
      </div>
    </>
  )
}
