import { useState } from 'react'
import { profile } from '../data/profile'

// Web3Forms (free): get an access key at https://web3forms.com, then set
// VITE_WEB3FORMS_KEY in .env (local) and in Cloudflare Pages → Settings → Environment variables.
const ACCESS_KEY = import.meta.env.VITE_WEB3FORMS_KEY

export function useContactForm() {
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

  return { status, message, onSubmit, connected: Boolean(ACCESS_KEY) }
}
