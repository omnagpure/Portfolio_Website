import { ArrowUpRight, Download, MapPin, Send } from 'lucide-react'
import { profile } from '../data/profile'
import { photoUrl, resumeUrl, resumeFileName } from '../lib/assets'
import { socialLinks } from '../lib/social'
import EmailLink from '../components/EmailLink'

const accent = 'border border-current/20 hover:border-current/50 hover:bg-current/15'
const profileStyle = `grid size-10 place-items-center rounded-[10px] bg-white text-zinc-800 dark:bg-zinc-500/10 dark:text-zinc-200 transition motion-safe:hover:-translate-y-0.5 ${accent}`

export default function Hero() {
  return (
    <section id="home" className="page-width hero">
      <div className="relative z-10">
        <h1 className="font-bold">
          Hi, I'm {profile.name}
          <span className="text-gradient block text-balance">{profile.tagline}</span>
        </h1>
        <p className="max-w-[570px] text-[15px] leading-[1.7] text-muted">{profile.intro}</p>
        <div className="hero-actions">
          <a href="#projects" className="btn btn-primary">
            View Projects <ArrowUpRight size={16} />
          </a>
          {resumeUrl && (
            <a href={resumeUrl} download={resumeFileName} className={`btn ${accent} bg-blue-100/80 text-accent dark:bg-sky-500/10 dark:text-sky-300`} aria-label="Download Resume">
              <span><span className="hidden sm:inline">Download </span>Resume</span>
              <Download size={15} />
            </a>
          )}
          <a href="#contact" className={`btn ${accent} bg-white text-accent dark:bg-[#6083a5]/15 dark:text-[#b5cde5]`}>
            Contact Me <Send size={15} />
          </a>
          <ul className="flex items-center justify-center gap-2" aria-label="Profiles">
            {socialLinks().map(({ href, label, Icon }) => {
              return (
                <li key={label} className="flex">
                  {href.startsWith('mailto:') ? (
                    <EmailLink placement="top" aria-label={label} title={label} className={profileStyle}>
                      <Icon size={17} />
                    </EmailLink>
                  ) : (
                    <a href={href} target="_blank" rel="noopener noreferrer" aria-label={label} title={label} className={profileStyle}>
                      <Icon size={17} />
                    </a>
                  )}
                </li>
              )
            })}
          </ul>
        </div>
      </div>
      <div className="hero-portrait">
        {photoUrl ? (
          <img src={photoUrl} alt={`Portrait of ${profile.name}`} fetchPriority="high" />
        ) : (
          <span className="text-gradient text-7xl font-bold">OM</span>
        )}
        <p className="portrait-label absolute top-0 left-0">
          {profile.availability}
        </p>
        <p className="portrait-label absolute right-0 bottom-0">
          <MapPin size={15} /> {profile.location}
        </p>
      </div>
    </section>
  )
}
