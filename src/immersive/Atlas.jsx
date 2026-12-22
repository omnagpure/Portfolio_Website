import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { useReducedMotion } from 'framer-motion'
import { ArrowDown, ArrowUp, ArrowUpRight, ChevronsDown, Monitor, Pause, Play, X } from 'lucide-react'
import { profile, education, experience, certifications } from '../data/profile'
import { skillGroups } from '../data/skills'
import { projects } from '../data/projects'
import { photoUrl } from '../lib/assets'
import Instrument from './Instruments'
import Room from './Experience'
import Chapter from './Chapter'
import portrait from './om-ink.png'
import './atlas.css'

const sections = [
  { id: 'about', title: 'About me', x: 29, y: 15, angle: -10,
    facts: [['Based in', 'Pune, India'], ['Focus', 'AI / ML'], ['Status', profile.availability]] },
  { id: 'projects', title: 'Projects', x: 74, y: 13, angle: 8,
    facts: [['Projects', projects.length], ['Latest tools', 'Python / SQL'], ['Platforms', 'Web / Data / AI']] },
  { id: 'experience', title: 'Experience', x: 90, y: 39, angle: 12,
    facts: [['Entries', experience.length], ['Work', 'Personal / Freelance'], ['Client', 'ServiceGuru Solutions']] },
  { id: 'skills', title: 'Skills', x: 12, y: 45, angle: -6,
    facts: [['Languages', skillGroups[0].items.join(' / ')], ['Topics', skillGroups.length], ['Tools', 'PyTorch / FastAPI']] },
  { id: 'education', title: 'Education', x: 17, y: 79, angle: -9,
    facts: [['Degree', 'B.E. in AI / ML'], ['College', 'PES Modern, Pune'], ['Period', education[0].period]] },
  { id: 'resume', title: 'Résumé', x: 79, y: 82, angle: 14,
    facts: [['Format', 'PDF'], ['Credentials', certifications.length], ['Status', profile.availability]] },
  { id: 'contact', title: 'Contact', x: 90, y: 62, angle: -12,
    facts: [['Location', 'Pune, India'], ['Time zone', 'UTC +05:30'], ['GitHub', '@' + profile.githubUser]] },
]
const number = (n) => String(n).padStart(2, '0')
const count = sections.length
const year = new Date().getFullYear()

function Illustration({ index, select, open, paused }) {
  const current = sections[index - 1]
  const [ready, setReady] = useState(false)
  const [fallback, setFallback] = useState(false)
  return (
    <div className="atlas-scene" data-scanning={!!current}>
      <div className="atlas-camera" style={{
        '--dx': (50 - (current?.x ?? 50)) + '%',
        '--dy': (50 - (current?.y ?? 50)) + '%',
      }}>
        <div className="atlas-depth">
          <div className="atlas-print" />
          <img className="atlas-portrait" alt="Illustration of Om Nagpure surrounded by engineering tools"
            src={fallback ? photoUrl : portrait} data-fallback={fallback} fetchPriority="high"
            onLoad={() => setReady(true)}
            onError={() => { setFallback(true); setReady(true) }} />
          {sections.map(({ id, title, x, y, angle }, i) => (
            <button key={id} className="atlas-tool" aria-label={current?.id === id ? 'Open ' + title : 'Scan ' + title}
              data-active={current?.id === id} disabled={!!current && current.id !== id}
              style={{ left: x + '%', top: y + '%', '--angle': angle + 'deg', '--delay': -i * 0.7 + 's' }}
              onClick={() => current ? open() : select(i + 1)}>
              <Instrument id={id} />
              <span>{number(i + 1)} / {title}</span>
            </button>
          ))}
        </div>
      </div>
      {current && (
        <div key={index} className="atlas-sight" aria-hidden="true">
          <i /><i /><i /><i />
          <span>{number(index)} / {current.title}</span>
          {!paused && <b />}
        </div>
      )}
      {!ready && !current && <div className="atlas-loading" role="status">Loading illustration…</div>}
    </div>
  )
}

export default function Atlas({ origin, onExit }) {
  const dialog = useRef(null)
  const board = useRef(null)
  const [index, setIndex] = useState(0)
  const [reading, setReading] = useState(false)
  const [room, setRoom] = useState(false)
  const [pause, setPause] = useState(null)
  const reduced = useReducedMotion()
  const paused = pause ?? reduced
  const touch = useRef(null)
  const current = sections[index - 1]
  const blocked = reading || room

  useLayoutEffect(() => {
    const panel = dialog.current
    const previous = document.documentElement.style.overflow
    panel.showModal()
    document.documentElement.style.overflow = 'hidden'
    if (!reduced) panel.animate?.({
      clipPath: [`circle(0 at ${origin})`, `circle(150vmax at ${origin})`],
    }, { duration: 560, easing: 'cubic-bezier(.56,0,.2,1)' })
    return () => {
      panel.close()
      document.documentElement.style.overflow = previous
    }
  }, [origin, reduced])

  function step(delta) {
    setIndex((n) => Math.max(0, Math.min(count, n + delta)))
  }

  useEffect(() => {
    if (blocked) return
    const el = board.current
    let distance = 0, last = 0, lockedUntil = 0
    function wheel(e) {
      if (e.ctrlKey || Math.abs(e.deltaX) > Math.abs(e.deltaY)) return
      e.preventDefault()
      const now = performance.now()
      if (now - last > 160) distance = 0
      last = now
      if (now < lockedUntil) return
      distance += e.deltaY * (e.deltaMode === 1 ? 18 : e.deltaMode === 2 ? el.clientHeight : 1)
      if (Math.abs(distance) < 36) return
      step(Math.sign(distance))
      distance = 0
      lockedUntil = now + 650
    }
    el.addEventListener('wheel', wheel, { passive: false })
    return () => el.removeEventListener('wheel', wheel)
  }, [blocked])

  function swipe(e) {
    const start = touch.current
    touch.current = null
    if (!start || e.touches.length) return
    const dx = start.clientX - e.changedTouches[0].clientX
    const dy = start.clientY - e.changedTouches[0].clientY
    const distance = Math.abs(dx) > Math.abs(dy) ? dx : dy
    if (Math.abs(distance) > 46) step(Math.sign(distance))
  }

  function keyboard(e) {
    if (blocked || e.ctrlKey || e.metaKey || e.altKey) return
    switch (e.key) {
      case 'ArrowUp': case 'ArrowLeft': case 'PageUp': step(-1); break
      case 'ArrowDown': case 'ArrowRight': case 'PageDown': step(1); break
      case 'Home': setIndex(0); break
      case 'End': setIndex(count); break
      default: return
    }
    e.preventDefault()
  }

  function parallax(e) {
    if (e.pointerType !== 'mouse' || paused || current || blocked) return
    const style = board.current.style
    style.setProperty('--mx', (e.clientX / window.innerWidth - 0.5) * 24 + 'px')
    style.setProperty('--my', (e.clientY / window.innerHeight - 0.5) * 16 + 'px')
  }

  return (
    <dialog className="atlas" ref={dialog} aria-label="Om Nagpure immersive portfolio"
      data-paused={!!paused} onKeyDown={keyboard}
      onCancel={(e) => {
        e.preventDefault()
        if (blocked) return
        if (index) setIndex(0)
        else onExit()
      }}>
      <div className="atlas-board" ref={board} inert={blocked} onPointerMove={parallax}
        onTouchStart={(e) => { touch.current = e.touches.length === 1 ? e.touches[0] : null }}
        onTouchEnd={swipe} onTouchCancel={() => { touch.current = null }}>
        <div className="atlas-corners" aria-hidden="true"><i /><i /><i /><i /></div>
        <header className="atlas-top">
          <button className="atlas-name" onClick={() => setIndex(0)} aria-label="Om Nagpure, back to start">
            <b>ON</b>
            <span>{profile.name}<small>AI / ML · Python developer</small></span>
          </button>
          <div className="atlas-controls">
            <button onClick={() => setPause(!paused)} aria-label={paused ? 'Play motion' : 'Pause motion'} title={paused ? 'Play motion' : 'Pause motion'}>
              {paused ? <Play size={16} /> : <Pause size={16} />}
            </button>
            <button onClick={() => setRoom(true)} title="3D room" aria-label="Open 3D room"><Monitor size={17} /></button>
            <button className="atlas-exit" onClick={onExit} aria-label="Return to professional view">
              <span>Professional</span><X size={17} />
            </button>
          </div>
        </header>
        <Illustration index={index} select={setIndex} open={() => setReading(true)} paused={paused} />
        <div className="atlas-copy" aria-live="polite" aria-atomic="true">
          {current ? (
            <button className="atlas-panel" key={current.id} onClick={() => setReading(true)}>
              <span className="atlas-meta">Section / {number(index)} <ArrowUpRight size={16} /></span>
              <strong>{current.title}</strong>
              <span className="atlas-progress" style={{ '--progress': index / count }} />
              {current.facts.map(([key, value]) => <span className="atlas-fact" key={key}>{key}<b>{value}</b></span>)}
              <span className="atlas-open">Open {current.title} <ArrowUpRight size={16} /></span>
            </button>
          ) : (
            <div className="atlas-intro">
              <span className="atlas-meta">Portfolio // {year}</span>
              <h1>I build AI tools, data pipelines and web apps.</h1>
              <p>Scroll or select a tool to explore my work.</p>
            </div>
          )}
        </div>
        <nav className="atlas-rail" aria-label="Portfolio sections">
          <div><strong>{number(index)}</strong> / {number(count)}</div>
          {sections.map(({ id, title }, i) => (
            <button key={id} onClick={() => { setIndex(i + 1); setReading(true) }} aria-label={title} aria-current={i + 1 === index ? 'step' : undefined}>
              <span>{title}</span><b>{number(i + 1)}</b>
            </button>
          ))}
        </nav>
        <footer className="atlas-foot">
          <span>Wheel / Swipe / Arrows</span>
          <button className="atlas-scroll" onClick={() => index === count ? setIndex(0) : step(1)}>
            {index === count ? 'Back to start' : index ? 'Next section' : 'Scroll to scan'}
            {index === count ? <ArrowUp size={17} /> : <ChevronsDown size={19} />}
          </button>
          <div>
            <button disabled={!index} onClick={() => step(-1)} aria-label="Previous section"><ArrowUp size={16} /></button>
            <button disabled={index === count} onClick={() => step(1)} aria-label="Next section"><ArrowDown size={16} /></button>
          </div>
        </footer>
      </div>
      {reading && <Chapter sections={sections} index={index} select={setIndex} close={() => setReading(false)} />}
      {room && <Room origin="50% 50%" onExit={() => setRoom(false)} returnLabel="Illustration" />}
    </dialog>
  )
}
