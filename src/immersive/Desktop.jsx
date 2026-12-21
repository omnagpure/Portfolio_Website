import { useEffect, useImperativeHandle, useRef, useState } from 'react'
import {
  UserRound,
  FolderOpen,
  GraduationCap,
  Terminal,
  Mail,
  Headphones,
  Gamepad2,
  Minus,
  Maximize2,
  Minimize2,
  X,
  Image,
} from 'lucide-react'
import { profile } from '../data/profile'
import { About, Contact, Education, Player, Shell, Pairs } from './Apps'
import Gallery from './Gallery'

const apps = {
  projects: ['Projects', FolderOpen, '#1989ed', Gallery],
  terminal: ['Terminal', Terminal, '#353444', Shell],
  about: ['About me', UserRound, '#8650df', About],
  skills: ['Skills & education', GraduationCap, '#ed8826', Education],
  music: ['Music', Headphones, '#e33975', Player],
  contact: ['Contact', Mail, '#13978c', Contact],
  game: ['Pairs', Gamepad2, '#5860dd', Pairs],
}

function Window({ id, active, hidden, order, front, minimize, close, children }) {
  const [name, Icon, color] = apps[id]
  const panel = useRef(null)
  const drag = useRef(null)
  const [full, setFull] = useState(false)
  const [pos, setPos] = useState(null)
  function clamp(x, y) {
    const el = panel.current
    return {
      left: Math.max(0, Math.min(x, el.offsetParent.clientWidth - el.offsetWidth)),
      top: Math.max(0, Math.min(y, el.offsetParent.clientHeight - el.offsetHeight)),
    }
  }
  useEffect(() => {
    if (!pos || full || hidden) return
    const resize = () => {
      if (panel.current?.offsetParent) setPos(clamp(pos.left, pos.top))
    }
    window.addEventListener('resize', resize)
    return () => window.removeEventListener('resize', resize)
  }, [pos, full, hidden])
  function start(e) {
    if (full || e.target.closest('button') || e.button !== 0 || window.innerWidth < 720) return
    e.currentTarget.setPointerCapture(e.pointerId)
    drag.current = [e.clientX - panel.current.offsetLeft, e.clientY - panel.current.offsetTop]
  }
  function move(e) {
    if (drag.current && e.currentTarget.hasPointerCapture(e.pointerId)) {
      setPos(clamp(e.clientX - drag.current[0], e.clientY - drag.current[1]))
    }
  }
  return (
    <section
      ref={panel}
      aria-label={name}
      className="os-window"
      hidden={hidden}
      onPointerDownCapture={front}
      onFocusCapture={front}
      data-active={active}
      data-full={full}
      data-moved={Boolean(pos && !full)}
      style={{ zIndex: order + 1, ...(!full && pos) }}
    >
      <div
        className="window-bar"
        onPointerDown={start}
        onPointerMove={move}
        onLostPointerCapture={() => {
          drag.current = null
        }}
        onDoubleClick={(event) => {
          if (!event.target.closest('button')) setFull(!full)
        }}
      >
        <Icon size={17} color={color} />
        <strong>{name}</strong>
        <button aria-label="Minimize" onClick={minimize}>
          <Minus size={16} />
        </button>
        <button aria-label={full ? 'Restore' : 'Maximize'} onClick={() => setFull(!full)}>
          {full ? <Minimize2 size={15} /> : <Maximize2 size={15} />}
        </button>
        <button aria-label="Close" onClick={close}>
          <X size={17} />
        </button>
      </div>
      <div className="window-body">{children}</div>
    </section>
  )
}

function Clock() {
  const [now, setNow] = useState(() => new Date())
  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 15000)
    return () => clearInterval(timer)
  }, [])
  return <time>{now.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' })}</time>
}

export default function Desktop({ ref, inside, day, player }) {
  const [stack, setStack] = useState([])
  const [minimized, setMinimized] = useState([])
  const [wall, setWall] = useState(0)
  const active = stack.findLast((id) => !minimized.includes(id))
  function open(id) {
    if (!(id in apps)) return
    setStack((items) => (items.at(-1) === id ? items : [...items.filter((k) => k !== id), id]))
    setMinimized((items) => (items.includes(id) ? items.filter((k) => k !== id) : items))
  }
  function minimize(id) {
    setMinimized((items) => [...items, id])
  }
  function close(id) {
    if (id === 'music' && player.playing) player.toggle()
    setStack((items) => items.filter((k) => k !== id))
    setMinimized((items) => items.filter((k) => k !== id))
  }
  useImperativeHandle(ref, () => ({ open }))

  return (
    <div className="om-desktop" inert={!inside} data-wall={wall}>
      <div className="os-welcome">
        <Clock />
        <h1>{profile.name}</h1>
        <p>{profile.tagline}</p>
        <button onClick={() => open('projects')}>
          Browse projects <FolderOpen size={17} />
        </button>
      </div>
      <div className="os-workspace">
        {stack.map((id, i) => {
          const App = apps[id][3]
          return (
            <Window
              key={id}
              id={id}
              order={i}
              active={id === active}
              hidden={minimized.includes(id)}
              front={() => {
                if (active !== id) open(id)
              }}
              minimize={() => minimize(id)}
              close={() => close(id)}
            >
              <App open={open} player={player} active={active === id && inside} />
            </Window>
          )
        })}
      </div>
      <nav aria-label="Desktop applications" className="os-dock">
        {Object.entries(apps).map(([id, [name, Icon, color]]) => (
          <button
            key={id}
            aria-label={name}
            title={name}
            data-open={stack.includes(id)}
            aria-pressed={active === id}
            onClick={() => (active === id ? minimize(id) : open(id))}
          >
            <span style={{ backgroundColor: color }}>
              <Icon size={24} />
            </span>
            <small>{name}</small>
          </button>
        ))}
        <button
          title="Change wallpaper"
          aria-label="Change wallpaper"
          onClick={() => setWall((wall + 1) % 3)}
        >
          <span style={{ backgroundColor: day ? '#5782ad' : '#82536a' }}>
            <Image size={23} />
          </span>
          <small>Wallpaper</small>
        </button>
      </nav>
    </div>
  )
}
