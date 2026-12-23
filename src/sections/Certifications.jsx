import { Award, ExternalLink } from 'lucide-react'
import Section from '../components/Section'
import Reveal from '../components/Reveal'
import { certifications } from '../data/profile'
import { getCertImage } from '../lib/assets'
import { toneAt } from '../lib/tones'

export default function Certifications() {
  return (
    <Section id="certifications" eyebrow="Certifications" title="Courses & certifications">
      <div className="grid gap-[15px] min-[701px]:grid-cols-2 min-[1050px]:grid-cols-3">
        {certifications.map((c, i) => {
          const img = getCertImage(c.id)
          const t = toneAt(i + 5)
          return (
            <Reveal key={c.id} delay={i * 0.04} className={`card card-hover flex min-h-[154px] items-center gap-4 p-4 ${t.hover}`}>
              {img ? (
                <a
                  href={img}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`View ${c.title} certificate full size`}
                  className="grid size-[76px] shrink-0 place-items-center rounded-[14px] border border-line bg-surface-2 p-1.5 sm:size-[88px]"
                >
                  <img src={getCertImage(c.id, { preview: true })} alt={`${c.title} certificate`} loading="lazy" decoding="async" className="w-full object-contain" />
                </a>
              ) : (
                <span className={`grid size-12 shrink-0 place-items-center rounded-xl ${t.tile}`}>
                  <Award size={20} aria-hidden="true" />
                </span>
              )}
              <div className="min-w-0">
                {c.issuer && <p className={`mb-1.5 text-[10px] font-bold tracking-widest uppercase ${t.text}`}>{c.issuer}</p>}
                <h3 className="text-sm leading-snug font-bold">{c.title}</h3>
                {(c.date || c.note) && <p className="mt-2 text-xs text-muted">{[c.date, c.note].filter(Boolean).join(' · ')}</p>}
                {c.verifyUrl && (
                  <a href={c.verifyUrl} target="_blank" rel="noopener noreferrer" className={`mt-2 inline-flex items-center gap-1 text-xs font-semibold hover:underline ${t.text}`}>
                    Verify credential <ExternalLink size={13} />
                  </a>
                )}
              </div>
            </Reveal>
          )
        })}
      </div>
    </Section>
  )
}
