import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { useReducedMotion } from 'framer-motion'
import {
  ArrowRight,
  ArrowLeft,
  LayoutTemplate,
  Moon,
  Sun,
  Pause,
  Play,
  Plus,
  Monitor,
  Music,
} from 'lucide-react'
import Desktop from './Desktop'
import SoundButton from './SoundButton'
import { usePlayer } from './player'
import './experience.css'

const pins = [
  ['skills', 'Skills & education', -1.2, 2.74, -0.8],
  ['about', 'About Om', 1.7, 2.23, -1.12],
  ['projects', 'Projects', 2.44, 1, 1.07],
  ['music', 'Music', -1.64, 0.5, 0.55],
  ['terminal', 'Terminal', -0.22, 0.27, 1.34],
  ['game', 'Play', 1.98, 0.34, 1.58],
  ['contact', 'Contact', -1.96, 0.21, 1.54],
]
const iris = (origin) => [`circle(0px at ${origin})`, `circle(150vmax at ${origin})`]

function Room({ inside, select, day, paused }) {
  const host = useRef(null)
  const engine = useRef(null)
  const [status, setStatus] = useState('loading')
  const action = useRef(select)
  useLayoutEffect(() => {
    action.current = select
  }, [select])

  useEffect(() => {
    let mounted = true
    function fallback() {
      if (!mounted) return
      engine.current?.destroy()
      engine.current = null
      setStatus('fallback')
    }
    import('./viewport')
      .then(({ startRoom }) => {
        if (!mounted) return
        engine.current = startRoom(host.current, (id) => action.current(id), fallback)
        setStatus('ready')
      })
      .catch(fallback)
    return () => {
      mounted = false
      engine.current?.destroy()
      engine.current = null
    }
  }, [])

  useEffect(() => {
    engine.current?.update(inside, day, paused)
  }, [inside, day, paused, status])

  return (
    <div className="studio-room" ref={host} inert={inside} data-status={status}>
      <div className="room-pins">
        {pins.map(([id, label, ...point]) => (
          <button key={id} data-pin={point.join(',')} onClick={() => select(id)} aria-label={label}>
            <Plus size={14} />
            <span>{label}</span>
          </button>
        ))}
      </div>
      {status !== 'ready' && (
        <div className="room-loading" role="status">
          <Monitor size={38} />
          {status === 'loading'
            ? 'Setting up the room…'
            : '3D is unavailable here. You can still use the desktop.'}
        </div>
      )}
      <div className="room-actions">
        <button className="room-enter" onClick={() => select('desktop')}>
          Open desktop <ArrowRight size={18} />
        </button>
        <p>{status === 'ready' ? 'Explore the objects on my desk' : 'Om Nagpure · Portfolio'}</p>
      </div>
      <div className="room-title">
        <h1>Om Nagpure</h1>
        <p>AI / ML student &amp; Python developer</p>
      </div>
    </div>
  )
}

export default function Experience({ origin, onExit, returnLabel = 'Professional', soundtrack }) {
  const dialog = useRef(null)
  const exit = useRef(null)
  const [inside, setInside] = useState(false)
  const desktop = useRef(null)
  const [day, setDay] = useState(false)
  const reduced = useReducedMotion()
  const [pause, setPause] = useState(null)
  const paused = Boolean(pause ?? reduced)
  const player = usePlayer()

  useEffect(() => {
    if (!player.playing || !soundtrack) return
    soundtrack.setRoomPlaying(true)
    return () => soundtrack.setRoomPlaying(false)
  }, [player.playing, soundtrack])

  useLayoutEffect(() => {
    const panel = dialog.current
    panel.showModal()
    exit.current.focus({ preventScroll: true })
    const previous = document.documentElement.style.overflow
    document.documentElement.style.overflow = 'hidden'
    return () => {
      panel.close()
      document.documentElement.style.overflow = previous
    }
  }, [])

  useLayoutEffect(() => {
    if (reduced || !dialog.current.animate) return
    const reveal = dialog.current.animate(
      { clipPath: iris(origin) },
      { duration: 790, easing: 'cubic-bezier(.65,0,.18,1)' },
    )
    return () => reveal.cancel()
  }, [origin, reduced])

  function leave() {
    const panel = dialog.current
    if (paused || !panel.animate) return onExit()
    if (panel.dataset.leaving) return
    panel.dataset.leaving = 'true'
    const close = panel.animate(
      { clipPath: iris(origin).reverse() },
      { duration: 600, easing: 'cubic-bezier(.65,0,.25,1)', fill: 'forwards' },
    )
    close.onfinish = onExit
  }

  function select(id) {
    if (id === 'lighting') return setDay((d) => !d)
    if (id !== 'desktop') desktop.current.open(id)
    setInside(true)
  }

  return (
    <dialog
      className="studio"
      aria-label="Om Nagpure interactive room"
      ref={dialog}
      data-inside={inside}
      data-paused={paused}
      data-day={day}
      onCancel={(event) => {
        event.preventDefault()
        if (inside) setInside(false)
        else leave()
      }}
    >
      <Room inside={inside} select={select} day={day} paused={paused} />
      <header className="studio-bar">
        {inside ? (
          <button className="studio-back" onClick={() => setInside(false)}>
            <ArrowLeft size={17} /> Room
          </button>
        ) : (
          <div className="studio-brand">
            <strong>OM</strong>
            <span>Om’s room</span>
          </div>
        )}
        <div className="studio-tools">
          {soundtrack && !player.playing && <SoundButton soundtrack={soundtrack} />}
          <button
            title="Music player"
            aria-label="Music player"
            onClick={() => select('music')}
            className={player.playing ? 'is-playing' : ''}
          >
            <Music size={17} />
          </button>
          <button
            title={day ? 'Night mode' : 'Day mode'}
            aria-label={day ? 'Night mode' : 'Day mode'}
            onClick={() => setDay(!day)}
          >
            {day ? <Moon size={17} /> : <Sun size={17} />}
          </button>
          <button
            title={paused ? 'Play motion' : 'Pause motion'}
            aria-label={paused ? 'Play motion' : 'Pause motion'}
            onClick={() => setPause(!paused)}
          >
            {paused ? <Play size={16} /> : <Pause size={16} />}
          </button>
          <button ref={exit} className="studio-exit" onClick={leave} aria-label={`Switch to ${returnLabel} view`}>
            <LayoutTemplate size={15} /> {returnLabel}
          </button>
        </div>
      </header>
      <Desktop ref={desktop} inside={inside} day={day} player={player} />
    </dialog>
  )
}
