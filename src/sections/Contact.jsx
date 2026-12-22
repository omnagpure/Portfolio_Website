import { useState } from 'react'
import { CheckCircle, AlertCircle, Download, Loader2, Mail, MapPin, Send } from 'lucide-react'
import Section from '../components/Section'
import Reveal from '../components/Reveal'
import { GithubIcon, LinkedinIcon } from '../components/BrandIcons'
import { profile } from '../data/profile'
import { toneAt } from '../lib/tones'
import { resumeUrl, resumeFileName } from '../lib/assets'
import EmailLink from '../components/EmailLink'

// Web3Forms (free): get an access key at https://web3forms.com, then set
// VITE_WEB3FORMS_KEY in .env (local) and in Cloudflare Pages → Settings → Environment variables.
const ACCESS_KEY = import.meta.env.VITE_WEB3FORMS_KEY

export default function Contact() {
  const [status, setStatus] = useState('idle') // idle | sending | success | error
  const [message, setMessage] = useState('')

  async function onSubmit(e) {
    e.preventDefault()
    const form = e.currentTarget
    if (!form.checkValidity()) return form.reportValidity()
    setStatus('sending')
    const data = Object.fromEntries(new FormData(form))
    if (data.botcheck) return setStatus('idle') // honeypot
    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: ACCESS_KEY,
          from_name: 'Portfolio contact form',
          ...data,
          subject: `[Portfolio] ${data.subject}`,
        }),
      })
      const json = await res.json().catch(() => ({}))
      if (!res.ok || !json.success) throw new Error(json.message || `Request failed (${res.status})`)
      setStatus('success')
      setMessage("Thanks! Your message has been sent. I'll get back to you soon.")
      form.reset()
    } catch (err) {
      setStatus('error')
      setMessage(`Sorry, your message could not be sent (${err.message}). Please try again${profile.email ? ' or email me directly' : ''}.`)
    }
  }

  const details = [
    profile.email && { Icon: Mail, label: 'Email', value: profile.email, href: `mailto:${profile.email}` },
    profile.linkedin && { Icon: LinkedinIcon, label: 'LinkedIn', value: profile.linkedin.replace(/^https?:\/\/(www\.)?/, ''), href: profile.linkedin },
    { Icon: GithubIcon, label: 'GitHub', value: `github.com/${profile.githubUser}`, href: profile.github },
    { Icon: MapPin, label: 'Location', value: profile.location },
  ].filter(Boolean)

  return (
    <Section
      id="contact"
      eyebrow="Contact"
      title="Let's talk"
      intro="Hiring for an internship or entry-level role, or want to discuss a project? Send me a message."
    >
      <div className="grid gap-9 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)]">
        <Reveal className="min-w-0 space-y-4">
          {details.map(({ Icon, label, value, href }, i) => {
            const inner = (
              <>
                <span className={`grid h-11 w-11 shrink-0 place-items-center rounded-xl ${toneAt(i).tile}`}>
                  <Icon size={18} aria-hidden="true" />
                </span>
                <span className="min-w-0">
                  <span className="block text-xs text-muted">{label}</span>
                  <span className="block truncate font-medium">{value}</span>
                </span>
              </>
            )
            if (href?.startsWith('mailto:'))
              return (
                <EmailLink
                  key={label}
                  wrapClassName="block"
                  className="flex rounded-lg hover:bg-surface-2 w-full items-center gap-4 py-2 text-left"
                >
                  {inner}
                </EmailLink>
              )
            return href ? (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="flex rounded-lg hover:bg-surface-2 items-center gap-4 py-2"
              >
                {inner}
              </a>
            ) : (
              <div key={label} className="flex items-center gap-4 py-2">
                {inner}
              </div>
            )
          })}
          {resumeUrl && (
            <a href={resumeUrl} download={resumeFileName} className="btn btn-teal mt-2 w-full justify-center">
              <Download size={16} /> Download Resume
            </a>
          )}
        </Reveal>

        <Reveal delay={0.08} className="min-w-0">
          {!ACCESS_KEY && (
            <p role="status" className="mb-5 flex items-start gap-2 rounded-xl border border-amber-500/40 bg-amber-500/10 p-3 text-sm text-amber-700 dark:text-amber-300">
              <AlertCircle size={16} className="mt-0.5 shrink-0" aria-hidden="true" />
              Placeholder: the contact form is not connected yet. Add a free Web3Forms key (VITE_WEB3FORMS_KEY) to enable sending.
            </p>
          )}
          {(
            <form onSubmit={onSubmit} noValidate className="grid gap-4 sm:grid-cols-2">
              <input type="checkbox" name="botcheck" className="hidden" tabIndex={-1} autoComplete="off" aria-hidden="true" />
              <label className="block">
                <span className="mb-1.5 block text-sm font-medium">Name</span>
                <input className="input" name="name" required maxLength={100} autoComplete="name" placeholder="Your name" />
              </label>
              <label className="block">
                <span className="mb-1.5 block text-sm font-medium">Email</span>
                <input className="input" type="email" name="email" required maxLength={150} autoComplete="email" placeholder="you@company.com" />
              </label>
              <label className="block sm:col-span-2">
                <span className="mb-1.5 block text-sm font-medium">Subject</span>
                <input className="input" name="subject" required maxLength={150} placeholder="Internship opportunity" />
              </label>
              <label className="block sm:col-span-2">
                <span className="mb-1.5 block text-sm font-medium">Message</span>
                <textarea className="input min-h-36 resize-y" name="message" required minLength={10} maxLength={5000} placeholder="Tell me a bit about the role or project…" />
              </label>
              <div className="flex flex-col gap-3 sm:col-span-2 sm:flex-row sm:items-center">
                <button type="submit" disabled={!ACCESS_KEY || status === 'sending'} className="btn btn-primary justify-center disabled:cursor-not-allowed disabled:opacity-60">
                  {status === 'sending' ? (
                    <>
                      <Loader2 size={16} className="animate-spin" /> Sending…
                    </>
                  ) : (
                    <>
                      <Send size={16} /> Send Message
                    </>
                  )}
                </button>
                <div aria-live="polite" className="text-sm">
                  {status === 'success' && (
                    <p className="flex items-center gap-2 text-emerald-600 dark:text-emerald-400">
                      <CheckCircle size={16} aria-hidden="true" /> {message}
                    </p>
                  )}
                  {status === 'error' && (
                    <p className="flex items-center gap-2 text-red-600 dark:text-red-400">
                      <AlertCircle size={16} aria-hidden="true" /> {message}
                    </p>
                  )}
                </div>
              </div>
            </form>
          )}
        </Reveal>
      </div>
    </Section>
  )
}
