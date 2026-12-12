import { useEffect, useRef, useState } from 'react'
import { Check, Copy, ExternalLink, Mail } from 'lucide-react'
import { profile } from '../data/profile'

// Clicking an email used to fire mailto:, which only opens a desktop mail app
// (or nothing). Instead: copy the address and offer Gmail / mail-app choices.
const email = profile.email
const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(email)}`

export default function EmailLink({ className = '', wrapClassName = 'inline-block', children, placement = 'bottom', align = 'left', ...rest }) {
  const [open, setOpen] = useState(false)
  const [copied, setCopied] = useState(false)
  const wrap = useRef(null)

  useEffect(() => {
    if (!open) return
    const onDown = (e) => wrap.current && !wrap.current.contains(e.target) && setOpen(false)
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    document.addEventListener('pointerdown', onDown)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('pointerdown', onDown)
      document.removeEventListener('keydown', onKey)
    }
  }, [open])

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email)
      setCopied(true)
    } catch {
      setCopied(false)
    }
  }

  const onClick = () => {
    const next = !open
    setOpen(next)
    if (next) copy()
  }

  const pos = `${placement === 'top' ? 'bottom-full mb-2' : 'top-full mt-2'} ${align === 'right' ? 'right-0' : 'left-0'}`
  const item = 'flex w-full items-center gap-2 rounded-lg px-3 py-2 text-left text-sm font-medium hover:bg-surface-2'

  return (
    <span ref={wrap} className={`relative ${wrapClassName}`}>
      <button type="button" onClick={onClick} aria-haspopup="menu" aria-expanded={open} className={className} {...rest}>
        {children}
      </button>
      {open && (
        <span role="menu" className={`absolute z-50 w-64 rounded-xl border border-line bg-surface p-1.5 text-fg shadow-xl ${pos}`}>
          <span className="block px-3 pb-1.5 pt-1 text-xs text-muted" role="status" aria-live="polite">
            {copied ? (
              <span className="inline-flex items-center gap-1 font-medium text-emerald-600 dark:text-emerald-400">
                <Check size={13} /> Email copied
              </span>
            ) : (
              'Email address'
            )}
            <span className="mt-0.5 block truncate font-mono text-[12px] text-fg">{email}</span>
          </span>
          <a role="menuitem" href={gmailUrl} target="_blank" rel="noopener noreferrer" className={item} onClick={() => setOpen(false)}>
            <ExternalLink size={15} /> Open in Gmail
          </a>
          <a role="menuitem" href={`mailto:${email}`} className={item} onClick={() => setOpen(false)}>
            <Mail size={15} /> Use my mail app
          </a>
          <button role="menuitem" type="button" className={item} onClick={copy}>
            <Copy size={15} /> {copied ? 'Copied' : 'Copy address'}
          </button>
        </span>
      )}
    </span>
  )
}
