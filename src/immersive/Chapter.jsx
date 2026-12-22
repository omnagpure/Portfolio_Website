import { useLayoutEffect, useRef } from 'react'
import { ArrowLeft, ArrowUpRight, Download } from 'lucide-react'
import { profile, education, certifications, experience } from '../data/profile'
import { skillGroups } from '../data/skills'
import { getCertImage, photoUrl, resumeFileName, resumeUrl } from '../lib/assets'
import Gallery from './Gallery'

function Link({ href, children }) {
  return <a href={href} target="_blank" rel="noopener noreferrer">{children}<ArrowUpRight size={16} /></a>
}

function Content({ id }) {
  switch (id) {
    case 'about':
      return (
        <div className="chapter-about">
          <img src={photoUrl} alt={profile.name} />
          <div>
            <h2>{profile.name}</h2>
            <p>{profile.intro}</p>
            <p>Away from the keyboard I go trekking, and back at it I’m usually up too late gaming.</p>
            <Link href={profile.github}>GitHub</Link>
          </div>
        </div>
      )
    case 'projects':
      return <Gallery />
    case 'experience':
      return experience.map((item) => (
        <article key={item.title}>
          <small>{item.org}</small>
          <div>
            <h2>{item.link ? <Link href={item.link}>{item.title}</Link> : item.title}</h2>
            {item.points.map((point) => <p key={point}>{point}</p>)}
          </div>
        </article>
      ))
    case 'skills':
      return skillGroups.map((group, i) => (
        <article key={group.id}>
          <small>0{i + 1} / {group.title}</small>
          <div className="chapter-tags">{group.items.map((text) => <span key={text}>{text}</span>)}</div>
        </article>
      ))
    case 'education':
      return education.map((item) => (
        <article key={item.degree}>
          <small>{item.period}</small>
          <div>
            <h2>{item.degree}</h2>
            <p>{item.field}</p>
            <p>{item.institution} · {item.location}</p>
            {item.score && <p>{item.score}</p>}
          </div>
        </article>
      ))
    case 'resume':
      return (
        <>
          <div className="chapter-download">
            <a href={resumeUrl} download={resumeFileName}>Download résumé <Download size={17} /></a>
            <Link href={resumeUrl}>View PDF</Link>
          </div>
          <h2>Certifications</h2>
          {certifications.map((c) => (
            <article key={c.id}>
              <small>{c.date}</small>
              <div>
                <Link href={c.verifyUrl || getCertImage(c.id)}>{c.title}</Link>
                <p>{c.issuer}</p>
              </div>
            </article>
          ))}
        </>
      )
    case 'contact':
      return (
        <>
          <h2>{profile.availability} · {profile.location}</h2>
          <article><small>Email</small><a href={`mailto:${profile.email}`}>{profile.email} <ArrowUpRight size={16} /></a></article>
          <article><small>LinkedIn</small><Link href={profile.linkedin}>{profile.name}</Link></article>
          <article><small>GitHub</small><Link href={profile.github}>@{profile.githubUser}</Link></article>
        </>
      )
  }
}

export default function Chapter({ section, close }) {
  const ref = useRef(null)
  useLayoutEffect(() => {
    const panel = ref.current
    panel.showModal()
    return () => panel.close()
  }, [])
  return (
    <dialog className="atlas-chapter" ref={ref} aria-label={section.title}
      onCancel={(e) => { e.preventDefault(); e.stopPropagation(); close() }}>
      <div className="chapter-inner">
        <header>
          <button onClick={close}><ArrowLeft size={17} /> Back to scan</button>
          <span>{profile.name} / {section.title}</span>
        </header>
        <h1>{section.title}</h1>
        <Content id={section.id} />
      </div>
    </dialog>
  )
}
