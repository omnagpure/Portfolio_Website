import { useState } from 'react'
import { ArrowUpRight, Copy, Send } from 'lucide-react'
import { profile } from '../data/profile'
import { useContactForm } from '../lib/useContactForm'

export default function ContactDesk() {
  const [copy, setCopy] = useState('Copy')
  const { status, message, connected, onSubmit } = useContactForm()

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopy('Copied')
    } catch {
      setCopy('Select the address to copy it')
    }
  }

  return (
    <div className="contact-desk">
      <div className="contact-terminal">
        <div className="contact-bar"><span>om@portfolio</span><span>~/contact</span></div>
        <dl>
          <dt>status</dt><dd>{profile.availability}</dd>
          <dt>location</dt><dd>{profile.location}</dd>
          <dt>email</dt>
          <dd>
            <a href={`mailto:${profile.email}`}>{profile.email}</a>
            <button onClick={copyEmail} aria-live="polite"><Copy size={13} />{copy}</button>
          </dd>
          <dt>profiles</dt>
          <dd>
            <a href={profile.github} target="_blank" rel="noreferrer">GitHub <ArrowUpRight size={14} /></a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn <ArrowUpRight size={14} /></a>
          </dd>
        </dl>
      </div>
      {connected ? (
        <form className="contact-brief" onSubmit={onSubmit}>
          <div className="contact-bar">Send a message <span>{status}</span></div>
          <div className="brief-fields">
            <input type="checkbox" hidden name="botcheck" tabIndex={-1} autoComplete="off" />
            <label>Name<input required name="name" maxLength={100} autoComplete="name" /></label>
            <label>Email<input type="email" required name="email" maxLength={150} autoComplete="email" /></label>
            <label>Subject
              <select name="subject" required defaultValue="">
                <option value="" disabled>Choose a topic</option>
                <option>Internship</option><option>Job opportunity</option>
                <option>Project collaboration</option><option>Other</option>
              </select>
            </label>
            <label>Message<textarea required name="message" minLength={10} maxLength={5000} rows={4} /></label>
            <button className="paper-action" disabled={status === 'sending'}>
              {status === 'sending' ? 'Sending…' : 'Send message'} <Send size={15} />
            </button>
            <span role="status">{message}</span>
          </div>
        </form>
      ) : (
        <a className="contact-mail" href={`mailto:${profile.email}`}>
          <small>Send an email</small>{profile.email}<ArrowUpRight size={32} />
        </a>
      )}
    </div>
  )
}
