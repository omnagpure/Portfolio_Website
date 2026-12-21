import { useEffect, useRef, useState } from 'react'
import {
  Download,
  ArrowUpRight,
  Pause,
  Play,
  SkipBack,
  SkipForward,
  Code,
  Cpu,
  Brain,
  Layers,
  Database,
  Wrench,
  RotateCcw,
} from 'lucide-react'
import { profile, education, certifications } from '../data/profile'
import { skillGroups } from '../data/skills'
import { projects } from '../data/projects'
import { getCertImage, photoUrl, resumeFileName, resumeUrl } from '../lib/assets'
import EmailLink from '../components/EmailLink'

export function About({ open }) {
  return (
    <div className="os-profile">
      {photoUrl && <img src={photoUrl} alt={profile.name} />}
      <div>
        <span className="os-caption">{profile.location}</span>
        <h2>Hi, I’m {profile.firstName}.</h2>
        <p>{profile.intro}</p>
        <p>When I’m away from the keyboard I go trekking. Back at it, I’m usually up too late gaming.</p>
        <div className="app-links">
          {resumeUrl && (
            <a href={resumeUrl} download={resumeFileName}>
              <Download size={16} /> Resume
            </a>
          )}
          <button onClick={() => open('contact')}>
            Get in touch <ArrowUpRight size={16} />
          </button>
        </div>
      </div>
    </div>
  )
}

export function Contact() {
  return (
    <div className="os-page contact-app">
      <span className="os-caption">{profile.availability}</span>
      <h2>Get in touch</h2>
      <EmailLink placement="bottom" className="mail-button">
        {profile.email} <ArrowUpRight size={18} />
      </EmailLink>
      <div className="app-links">
        <a href={profile.github} target="_blank" rel="noreferrer">
          GitHub <ArrowUpRight size={15} />
        </a>
        <a href={profile.linkedin} target="_blank" rel="noreferrer">
          LinkedIn <ArrowUpRight size={15} />
        </a>
      </div>
    </div>
  )
}

export function Education() {
  const [tab, setTab] = useState('Skills')
  return (
    <div className="os-page">
      <div className="os-tabs">
        {['Skills', 'Education', 'Certificates'].map((t) => (
          <button key={t} aria-pressed={t === tab} onClick={() => setTab(t)}>
            {t}
          </button>
        ))}
      </div>
      {tab === 'Skills' &&
        skillGroups.map((g) => (
          <div key={g.id} className="os-record">
            <h3>{g.title}</h3>
            <p>{g.items.join(' · ')}</p>
          </div>
        ))}
      {tab === 'Education' &&
        education.map((e) => (
          <div className="os-record" key={e.degree}>
            <span className="os-caption">
              {e.period} {e.score}
            </span>
            <h3>{e.degree}</h3>
            <p>
              {e.field} · {e.institution}, {e.location}
            </p>
          </div>
        ))}
      {tab === 'Certificates' &&
        certifications.map((c) => (
          <div className="os-record" key={c.id}>
            <h3>{c.title}</h3>
            <p>
              {c.issuer} · {c.date}
            </p>
            {(c.verifyUrl || getCertImage(c.id)) && (
              <a href={c.verifyUrl || getCertImage(c.id)} target="_blank" rel="noreferrer">
                View credential ↗
              </a>
            )}
          </div>
        ))}
    </div>
  )
}

export function Shell({ open, active }) {
  const [history, setHistory] = useState([])
  const field = useRef(null)
  useEffect(() => {
    if (active) field.current?.focus({ preventScroll: true })
  }, [active])
  useEffect(() => {
    field.current?.scrollIntoView({ block: 'nearest' })
  }, [history])
  const help =
    'Commands: help, whoami, ls, open <app>, clear\nApps: projects, about, skills, music, game, contact'
  function run(event) {
    event.preventDefault()
    const command = field.current.value.trim()
    field.current.value = ''
    if (!command) return
    const input = command.toLowerCase()
    if (input === 'clear') return setHistory([])
    let response = 'Unknown command. Type help to see what’s available.'
    if (input === 'help') response = help
    if (input === 'whoami') response = profile.name + ' · ' + profile.tagline + ' · ' + profile.location
    if (input === 'ls') response = projects.map((p) => p.slug).join('\n')
    const app = input.replace(/^open\s+/, '')
    if (['projects', 'about', 'skills', 'music', 'game', 'contact'].includes(app)) {
      open(app)
      response = 'Opening ' + app + '…'
    }
    setHistory((rows) => [...rows.slice(-60), { command, response }])
  }
  return (
    <div className="os-shell" onClick={() => field.current?.focus()}>
      <strong>Om’s portfolio terminal</strong>
      <p>{help}</p>
      <div aria-live="polite">
        {history.map((r, i) => (
          <div key={i}>
            <b>om ~ $ </b>
            {r.command}
            <p>{r.response}</p>
          </div>
        ))}
      </div>
      <form onSubmit={run}>
        <b>om ~ $</b>
        <input
          ref={field}
          aria-label="Portfolio command"
          autoComplete="off"
          autoCapitalize="off"
          spellCheck={false}
          maxLength={100}
        />
      </form>
    </div>
  )
}

export function Player({ player }) {
  const { tracks, index, playing, toggle, error } = player
  const step = (delta) => toggle((index + tracks.length + delta) % tracks.length)
  return (
    <div className="os-player">
      <div className="player-disc" data-playing={playing} />
      <div>
        <span className="os-caption">Original loops · Om’s room</span>
        <h2>{tracks[index].title}</h2>
        <div className="transport">
          <button onClick={() => step(-1)} aria-label="Previous track">
            <SkipBack />
          </button>
          <button onClick={() => toggle()} aria-label={playing ? 'Pause' : 'Play'}>
            {playing ? <Pause /> : <Play />}
          </button>
          <button onClick={() => step(1)} aria-label="Next track">
            <SkipForward />
          </button>
        </div>
        {error && <p role="alert">Audio playback is unavailable.</p>}
        {tracks.map((t, i) => (
          <button
            key={t.title}
            className="track"
            aria-pressed={i === index && playing}
            onClick={() => toggle(i)}
          >
            0{i + 1}　{t.title}
          </button>
        ))}
      </div>
    </div>
  )
}

const symbols = [Code, Cpu, Brain, Layers, Database, Wrench]
function shuffle() {
  const cards = [0, 1, 2, 3, 4, 5, 0, 1, 2, 3, 4, 5]
  for (let i = cards.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[cards[i], cards[j]] = [cards[j], cards[i]]
  }
  return cards
}

export function Pairs() {
  const [cards, setCards] = useState(shuffle)
  const [shown, setShown] = useState([])
  const [matched, setMatched] = useState([])
  const [moves, setMoves] = useState(0)
  useEffect(() => {
    if (shown.length !== 2) return
    const timer = setTimeout(() => setShown([]), 740)
    return () => clearTimeout(timer)
  }, [shown])
  function flip(i) {
    if (shown.length === 2 || shown.includes(i) || matched.includes(i)) return
    if (shown.length) {
      setMoves((m) => m + 1)
      if (cards[shown[0]] === cards[i]) {
        setMatched([...matched, shown[0], i])
        setShown([])
        return
      }
    }
    setShown([...shown, i])
  }
  function reset() {
    setCards(shuffle())
    setMatched([])
    setShown([])
    setMoves(0)
  }
  return (
    <div className="os-game">
      <div>
        <strong aria-live="polite">
          {matched.length === cards.length ? 'You won!' : 'Find the pairs'} · {moves}{' '}
          {moves === 1 ? 'move' : 'moves'}
        </strong>
        <button onClick={reset}>
          <RotateCcw size={15} /> Restart
        </button>
      </div>
      <div className="pair-grid">
        {cards.map((card, i) => {
          const Icon = symbols[card]
          const visible = matched.includes(i) || shown.includes(i)
          return (
            <button
              key={i}
              data-matched={matched.includes(i)}
              onClick={() => flip(i)}
              aria-label={visible ? `Symbol ${card + 1}` : `Turn over card ${i + 1}`}
            >
              {visible ? <Icon /> : '?'}
            </button>
          )
        })}
      </div>
    </div>
  )
}
