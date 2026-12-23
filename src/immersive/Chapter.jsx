import { useLayoutEffect, useRef } from 'react'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { profile } from '../data/profile'
import WorkIndex from './WorkIndex'
import { About, ExperienceLog, Skills, EducationLog, Resume } from './ProfileViews'
import ContactDesk from './ContactDesk'
import './chapters.css'

const views = {
  about: About,
  projects: WorkIndex,
  experience: ExperienceLog,
  skills: Skills,
  education: EducationLog,
  resume: Resume,
  contact: ContactDesk,
}

export default function Chapter({ sections, index, select, close, soundButton }) {
  const ref = useRef(null)
  const heading = useRef(null)
  const section = sections[index - 1]
  const next = sections[index]
  const View = views[section.id]

  useLayoutEffect(() => {
    const panel = ref.current
    panel.showModal()
    return () => panel.close()
  }, [])

  useLayoutEffect(() => {
    ref.current.scrollTop = 0
    heading.current.focus({ preventScroll: true })
    ref.current.querySelector('[aria-current="page"]')?.scrollIntoView({ inline: 'center', block: 'nearest' })
  }, [index])

  return (
    <dialog className="atlas-chapter" ref={ref} aria-label={section.title}
      onCancel={(e) => { e.preventDefault(); e.stopPropagation(); close() }}>
      <header className="chapter-head">
        <button onClick={close} aria-label="Back to immersive home"><ArrowLeft size={16} /> Back <kbd>Esc</kbd></button>
        <nav aria-label="Immersive sections">
          {sections.map(({ id, title }, i) => (
            <button key={id} aria-label={title} aria-current={i + 1 === index ? 'page' : undefined} onClick={() => select(i + 1)}>
              <b>{String(i + 1).padStart(2, '0')}</b><span>{title}</span>
            </button>
          ))}
        </nav>
        {soundButton}
      </header>
      <div className="chapter-inner" data-section={section.id} key={section.id}>
        <div className="chapter-title">
          <small>{profile.name} &nbsp; / &nbsp; {String(index).padStart(2, '0')} of {String(sections.length).padStart(2, '0')}</small>
          <h1 tabIndex={-1} ref={heading}>{section.title}</h1>
        </div>
        <View go={(id) => select(sections.findIndex((s) => s.id === id) + 1)} />
        <footer className="chapter-foot">
          <button onClick={close} aria-label="Back to immersive home"><ArrowLeft size={15} /> Back <span>to immersive home</span></button>
          <button onClick={() => select(next ? index + 1 : 1)}>{next?.title ?? sections[0].title} <ArrowRight size={15} /></button>
        </footer>
      </div>
    </dialog>
  )
}
