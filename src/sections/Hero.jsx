import { useEffect, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { ArrowRight, Download, MapPin, Send } from 'lucide-react'
import { profile } from '../data/profile'
import { photoUrl, resumeUrl, resumeFileName } from '../lib/assets'
import { socialLinks } from '../lib/social'
import EmailLink from '../components/EmailLink'

function RotatingRole() {
  const reduce = useReducedMotion()
  const [i, setI] = useState(0)
  useEffect(() => {
    if (reduce) return
    const t = setInterval(() => setI((n) => (n + 1) % profile.roles.length), 2600)
    return () => clearInterval(t)
  }, [reduce])
  return (
    <span className="relative inline-block h-[1.35em] overflow-hidden align-bottom">
      <motion.span
        key={i}
        initial={reduce ? false : { y: '100%', opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        className="block text-gradient"
      >
        {profile.roles[i]}
      </motion.span>
    </span>
  )
}

const fade = (d) => ({
  initial: { opacity: 0, y: 16 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, delay: d, ease: [0.22, 1, 0.36, 1] },
})

export default function Hero() {
  return (
    <section id="home" className="relative overflow-hidden pt-32 pb-20 sm:pt-40 sm:pb-28">
      <div className="bg-grid pointer-events-none absolute inset-0" aria-hidden="true" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 left-1/2 h-[520px] w-[820px] -translate-x-1/2 rounded-full bg-gradient-to-r from-zinc-400/[0.08] to-zinc-300/[0.06] blur-3xl dark:from-white/[0.04] dark:to-white/[0.02]"
      />
      <div aria-hidden="true" className="pointer-events-none absolute right-[-8rem] top-40 h-80 w-80 rounded-full bg-zinc-400/[0.06] blur-3xl dark:bg-white/[0.03]" />
      <div aria-hidden="true" className="pointer-events-none absolute -left-32 bottom-0 h-72 w-72 rounded-full bg-zinc-400/[0.05] blur-3xl dark:bg-white/[0.02]" />
      <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-[1.35fr_1fr]">
        <div>
          <motion.p {...fade(0)} className="mb-6 inline-flex items-center gap-2 rounded-full border border-line bg-surface/70 px-3.5 py-1.5 text-xs font-medium text-muted backdrop-blur">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
            </span>
            {profile.availability}
          </motion.p>

          <motion.h1 {...fade(0.08)} className="font-display text-4xl font-bold leading-[1.08] tracking-tight sm:text-6xl">
            Hi, I'm {profile.name}
          </motion.h1>
          <motion.p {...fade(0.16)} className="mt-4 font-display text-xl font-medium sm:text-2xl">
            <RotatingRole />
          </motion.p>
          <motion.p {...fade(0.24)} className="mt-6 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
            {profile.intro}
          </motion.p>
          <motion.p {...fade(0.28)} className="mt-4 flex items-center gap-1.5 text-sm text-muted">
            <MapPin size={15} /> {profile.location}
          </motion.p>

          <motion.div {...fade(0.34)} className="mt-8 flex flex-wrap gap-3">
            <a href="#projects" className="btn btn-primary">
              View Projects <ArrowRight size={16} />
            </a>
            {resumeUrl && (
              <a href={resumeUrl} download={resumeFileName} className="btn btn-teal">
                <Download size={16} /> Download Resume
              </a>
            )}
            <a href="#contact" className="btn btn-amber">
              <Send size={16} /> Contact Me
            </a>
          </motion.div>

          <motion.ul {...fade(0.42)} className="mt-8 flex items-center gap-2" aria-label="Profiles">
            {socialLinks().map(({ href, label, Icon, brand }) => (
              <li key={label}>
                {href.startsWith('mailto:') ? (
                  <EmailLink
                    placement="top"
                    aria-label={label}
                    title={label}
                    className={`grid h-11 w-11 place-items-center rounded-xl shadow-sm transition-all hover:-translate-y-0.5 hover:brightness-110 ${brand}`}
                  >
                    <Icon size={18} />
                  </EmailLink>
                ) : (
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    title={label}
                    className={`grid h-11 w-11 place-items-center rounded-xl shadow-sm transition-all hover:-translate-y-0.5 hover:brightness-110 ${brand}`}
                  >
                    <Icon size={18} />
                  </a>
                )}
              </li>
            ))}
          </motion.ul>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto w-full max-w-[340px]"
        >
          <div className="absolute -inset-3 rounded-[2rem] bg-gradient-to-br from-accent to-accent-2 opacity-15 blur-2xl dark:opacity-5" aria-hidden="true" />
          <div className="relative aspect-square overflow-hidden rounded-[2rem] border border-line bg-surface p-2">
            {photoUrl ? (
              <img src={photoUrl} alt={`Portrait of ${profile.name}`} className="h-full w-full rounded-[1.6rem] object-cover" fetchPriority="high" />
            ) : (
              <div className="relative grid h-full w-full place-items-center overflow-hidden rounded-[1.6rem] bg-gradient-to-br from-surface-2 to-bg-2">
                <div className="bg-grid absolute inset-0" aria-hidden="true" />
                <span className="relative font-display text-8xl font-bold text-gradient" aria-label={profile.name}>
                  OM
                </span>
                <code className="absolute bottom-5 left-5 right-5 rounded-lg border border-line bg-bg/70 px-3 py-2 text-left font-mono text-[11px] leading-5 text-muted backdrop-blur">
                  <span className="text-accent">model</span>.fit(curiosity, practice)
                  <br />
                  <span className="text-accent-2">&gt;&gt;&gt;</span> building real things
                </code>
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
