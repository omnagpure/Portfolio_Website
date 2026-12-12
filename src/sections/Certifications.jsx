import { Award, ExternalLink } from 'lucide-react'
import Section from '../components/Section'
import Reveal from '../components/Reveal'
import { certifications } from '../data/profile'
import { getCertImage } from '../lib/assets'
import { toneAt } from '../lib/tones'

function Details({ c, t }) {
  return (
    <div className="flex flex-1 items-start gap-4 p-5">
      <span className={`grid h-10 w-10 shrink-0 place-items-center rounded-xl ${t.tile}`}>
        <Award size={19} aria-hidden="true" />
      </span>
      <div className="flex min-w-0 flex-1 flex-col">
        <h3 className="font-display text-base font-bold leading-snug">{c.title}</h3>
        {c.issuer && <p className="mt-1 text-sm text-muted">{c.issuer}</p>}
        {(c.date || c.note) && <p className="mt-0.5 text-xs text-muted">{[c.date, c.note].filter(Boolean).join(' · ')}</p>}
        {c.verifyUrl && (
          <a
            href={c.verifyUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={`mt-3 inline-flex items-center gap-1 text-sm font-semibold hover:underline ${t.text}`}
          >
            Verify credential <ExternalLink size={13} />
          </a>
        )}
      </div>
    </div>
  )
}

export default function Certifications() {
  const withImage = certifications.map((c) => ({ ...c, img: getCertImage(c.id) })).filter((c) => c.img)
  const without = certifications.filter((c) => !getCertImage(c.id))

  return (
    <Section id="certifications" eyebrow="Certifications" title="Courses & certifications">
      {withImage.length > 0 && (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {withImage.map((c, i) => (
            <Reveal key={c.id} delay={i * 0.04} className={`card card-hover relative flex flex-col overflow-hidden ${toneAt(i + 5).hover}`}>
              <a
                href={c.img}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`View ${c.title} certificate full size`}
                className="group block aspect-[4/3] overflow-hidden border-b border-line bg-white"
              >
                <img
                  src={c.img}
                  alt={`${c.title} certificate`}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-contain transition-transform duration-500 group-hover:scale-[1.03]"
                />
              </a>
              <Details c={c} t={toneAt(i + 5)} />
            </Reveal>
          ))}
        </div>
      )}
      {without.length > 0 && (
        <div className={`grid gap-5 sm:grid-cols-2 lg:grid-cols-3 ${withImage.length ? 'mt-5' : ''}`}>
          {without.map((c, i) => (
            <Reveal key={c.id} delay={i * 0.04} className="card card-hover flex">
              <Details c={c} t={toneAt(i + withImage.length + 5)} />
            </Reveal>
          ))}
        </div>
      )}
    </Section>
  )
}
