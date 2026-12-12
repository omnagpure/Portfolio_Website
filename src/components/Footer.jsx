import { profile } from '../data/profile'
import { socialLinks } from '../lib/social'
import EmailLink from './EmailLink'

const YEAR = new Date().getFullYear()

export default function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-5 py-8 text-sm text-muted sm:flex-row sm:px-8">
        <p>© {YEAR} {profile.name}. Built with React, Tailwind CSS & Framer Motion.</p>
        <ul className="flex items-center gap-2">
          {socialLinks().map(({ href, label, Icon, brand }) => (
            <li key={label}>
              {href.startsWith('mailto:') ? (
                <EmailLink
                  placement="top"
                  align="right"
                  aria-label={label}
                  className={`grid h-9 w-9 place-items-center rounded-lg shadow-sm transition-all hover:-translate-y-0.5 hover:brightness-110 ${brand}`}
                >
                  <Icon size={16} />
                </EmailLink>
              ) : (
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className={`grid h-9 w-9 place-items-center rounded-lg shadow-sm transition-all hover:-translate-y-0.5 hover:brightness-110 ${brand}`}
                >
                  <Icon size={16} />
                </a>
              )}
            </li>
          ))}
        </ul>
      </div>
    </footer>
  )
}
