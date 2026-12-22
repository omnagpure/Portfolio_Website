import { profile } from '../data/profile'
import { socialLinks } from '../lib/social'
import EmailLink from './EmailLink'

const YEAR = new Date().getFullYear()

export default function Footer() {
  return (
    <footer className="page-width mt-16 border-t border-line">
      <div className="flex flex-wrap items-center justify-between gap-4 pt-7 pb-12 text-xs text-muted">
        <p>© {YEAR} {profile.name}</p>
        <ul className="flex items-center gap-2">
          {socialLinks().map(({ href, label, Icon, brand }) => (
            <li key={label}>
              {href.startsWith('mailto:') ? (
                <EmailLink
                  placement="top"
                  align="right"
                  aria-label={label}
                  className={`footer-profile grid h-9 w-9 place-items-center rounded-lg shadow-sm transition-all hover:-translate-y-0.5 hover:brightness-110 ${brand}`}
                >
                  <Icon size={16} />
                </EmailLink>
              ) : (
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className={`footer-profile grid h-9 w-9 place-items-center rounded-lg shadow-sm transition-all hover:-translate-y-0.5 hover:brightness-110 ${brand}`}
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
