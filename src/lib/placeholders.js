import { profile, certifications } from '../data/profile'

export const isPlaceholder = (v) => typeof v === 'string' && /YOUR-|example\.com/i.test(v)

// Dev-only reminder of placeholders still to replace.
if (import.meta.env.DEV) {
  const left = [
    ...Object.entries(profile).filter(([, v]) => isPlaceholder(v)).map(([k]) => `profile.${k}`),
    ...certifications.filter((c) => isPlaceholder(c.issuer)).map((c) => `certification "${c.title}" issuer`),
  ]
  if (left.length) console.warn('[portfolio] Placeholders to replace in src/data/profile.js:', left)
}
