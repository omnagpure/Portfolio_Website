import { useEffect, useRef, useState } from 'react'
import { ArrowUpRight, Download, Maximize2 } from 'lucide-react'
import { profile, experience, education, certifications, currentlyLearning } from '../data/profile'
import { skillGroups } from '../data/skills'
import { projects } from '../data/projects'
import { photoUrl, getCertImage, resumeFileName, resumeUrl } from '../lib/assets'
import MediaViewer from './MediaViewer'

function Portrait() {
  const [resolution, setResolution] = useState(48)
  const photo = useRef(null)
  const canvas = useRef(null)
  function draw() {
    const ctx = canvas.current?.getContext('2d')
    if (!ctx || !photo.current?.naturalWidth) return
    const { naturalWidth: w, naturalHeight: h } = photo.current
    const side = Math.min(w, h)
    ctx.drawImage(photo.current, (w - side) / 2, (h - side) / 2, side, side, 0, 0, resolution, resolution)
  }
  useEffect(draw, [resolution])
  return (
    <figure className="pixel-photo">
      <div>
        <img ref={photo} onLoad={draw} src={photoUrl} alt={profile.name} />
        {resolution < 240 && <canvas ref={canvas} width={resolution} height={resolution} aria-hidden="true" />}
      </div>
      <label>Portrait resolution
        <input type="range" min="12" max="240" value={resolution} onChange={(e) => setResolution(+e.target.value)} />
        <output>{resolution === 240 ? 'Full' : resolution + ' px'}</output>
      </label>
    </figure>
  )
}

export function About({ go }) {
  return (
    <div className="bio-layout">
      <Portrait />
      <div>
        <small>{profile.location}</small>
        <h2>{profile.tagline}</h2>
        <p>{profile.intro}</p>
        <p>Away from the keyboard I go trekking, and back at it I’m usually up too late gaming.</p>
        <div className="bio-stats">
          {[[projects.length, 'Projects', 'projects'], [certifications.length, 'Certificates', 'resume'], [skillGroups.length, 'Skill groups', 'skills']].map(([n, title, target]) => (
            <button key={target} onClick={() => go(target)}><b>{n}</b>{title} ↗</button>
          ))}
        </div>
        <div className="paper-actions">
          <button className="paper-action" onClick={() => go('contact')}>Get in touch <ArrowUpRight size={16} /></button>
          <a href={profile.github} target="_blank" rel="noreferrer">GitHub <ArrowUpRight size={16} /></a>
        </div>
      </div>
    </div>
  )
}

function Filters({ options, selected, change, label }) {
  return (
    <div role="group" aria-label={label} className="paper-filters">
      {options.map(([name, count]) => (
        <button key={name} aria-pressed={name === selected} onClick={() => change(name)}>
          {name} {count != null && <b>{count}</b>}
        </button>
      ))}
    </div>
  )
}

export function ExperienceLog() {
  const [kind, setKind] = useState('All')
  const types = { personal: 'Personal project', freelance: 'Freelance', academic: 'Academic', professional: 'Professional' }
  const options = ['All', ...new Set(experience.map((item) => types[item.kind]))]
  const entries = (name) => experience.filter((item) => name === 'All' || types[item.kind] === name)
  return (
    <>
      <Filters label="Experience type" options={options.map((name) => [name, entries(name).length])} selected={kind} change={setKind} />
      <div className="paper-log">
        {entries(kind).map((item) => (
          <details key={item.title}>
            <summary><small>{types[item.kind]}</small><span>{item.title}</span></summary>
            <div>
              {item.description && <p>{item.description}</p>}
              <ul>{item.points.map((point) => <li key={point}>{point}</li>)}</ul>
              {item.link && <a href={item.link} target="_blank" rel="noreferrer">Visit project <ArrowUpRight size={14} /></a>}
            </div>
          </details>
        ))}
      </div>
    </>
  )
}

const inventory = skillGroups.flatMap((group) => group.items.map((name) => ({ group: group.title, name })))

export function Skills() {
  const [category, setCategory] = useState('All')
  const [query, setQuery] = useState('')
  const shown = inventory.filter(({ group, name }) =>
    (category === 'All' || group === category) && name.toLowerCase().includes(query.toLowerCase().trim()))
  return (
    <>
      <Filters label="Skill categories" options={[['All', inventory.length], ...skillGroups.map((g) => [g.title, g.items.length])]} selected={category} change={setCategory} />
      <div className="skill-search">
        <input type="search" placeholder="Search skills" aria-label="Search skills" value={query} onChange={(e) => setQuery(e.target.value)} />
        <small aria-live="polite">{shown.length} {shown.length === 1 ? 'result' : 'results'}</small>
      </div>
      <div className="skill-inventory">
        {shown.map(({ group, name }) => (
          <div key={group + name}>
            <small>{group}</small>
            <b aria-hidden="true">{name.split(' ').map((w) => w[0]).join('').slice(0, 2)}</b>
            <h3>{name}</h3>
          </div>
        ))}
      </div>
      {!shown.length && <button className="paper-action" onClick={() => { setCategory('All'); setQuery('') }}>Clear filters</button>}
    </>
  )
}

const credentials = certifications.map((item) => ({ ...item, src: getCertImage(item.id), alt: item.title }))
const scans = credentials.filter((item) => item.src)

function Certificates() {
  const [preview, setPreview] = useState(null)
  return (
    <div className="cert-records">
      {credentials.map((item) => (
        <div key={item.id}>
          <small>{item.date} / {item.issuer}</small>
          <h3>{item.title}</h3>
          <div className="paper-actions">
            {item.src && <button onClick={() => setPreview(scans.indexOf(item))}>View certificate <Maximize2 size={14} /></button>}
            {item.verifyUrl && <a href={item.verifyUrl} target="_blank" rel="noreferrer">Verify <ArrowUpRight size={14} /></a>}
          </div>
        </div>
      ))}
      {preview !== null && <MediaViewer images={scans} initial={preview} close={() => setPreview(null)} />}
    </div>
  )
}

export function EducationLog() {
  const [tab, setTab] = useState('Education')
  return (
    <>
      <Filters label="Education view" options={[['Education'], ['Certificates', credentials.length], ['Currently learning']]} selected={tab} change={setTab} />
      {tab === 'Certificates' ? <Certificates /> : tab === 'Currently learning' ? (
        <div className="cert-records">
          {currentlyLearning.map((item) => <div key={item.topic}><h3>{item.topic}</h3><p>{item.note}</p></div>)}
        </div>
      ) : (
        <div className="paper-log">
          {education.map((item, i) => (
            <details key={item.degree} open={i === 0}>
              <summary><small>{item.period}</small><span>{item.degree}</span></summary>
              <div>
                <h3>{item.field}</h3>
                <p>{item.institution} · {item.location}</p>
                {item.score && <p>{item.score}</p>}
                <div className="paper-tags">{item.coursework.map((subject) => <span key={subject}>{subject}</span>)}</div>
              </div>
            </details>
          ))}
        </div>
      )}
    </>
  )
}

export function Resume() {
  const [pdf, setPdf] = useState(null)
  useEffect(() => {
    // The site's static assets disallow framing. Preview the same PDF from memory.
    const controller = new AbortController()
    let url
    async function load() {
      try {
        const res = await fetch(resumeUrl, { signal: controller.signal })
        if (!res.ok || !res.headers.get('content-type')?.includes('application/pdf')) throw new Error()
        const blob = await res.blob()
        if (controller.signal.aborted) return
        url = URL.createObjectURL(blob)
        setPdf(url)
      } catch {
        if (!controller.signal.aborted) setPdf(false)
      }
    }
    load()
    return () => {
      controller.abort()
      if (url) URL.revokeObjectURL(url)
    }
  }, [])
  return (
    <div className="resume-layout">
      <section>
        <div className="contact-bar">
          <span>{resumeFileName}</span>
          <a href={resumeUrl} download={resumeFileName}><Download size={15} /> Download</a>
        </div>
        {pdf && <object type="application/pdf" data={pdf} aria-label="Résumé preview">
          <a href={resumeUrl} target="_blank" rel="noreferrer">Open PDF</a>
        </object>}
        {pdf === null && <p role="status">Loading résumé…</p>}
        <a href={resumeUrl} target="_blank" rel="noreferrer">View PDF <ArrowUpRight size={14} /></a>
      </section>
      <section><h2>Certifications</h2><Certificates /></section>
    </div>
  )
}
