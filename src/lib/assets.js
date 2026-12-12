// Files dropped into src/assets/* are discovered at build time.
// Nothing is referenced unless the file actually exists, so there are no broken images.

const projectImages = import.meta.glob('../assets/projects/*/*.{png,jpg,jpeg,webp,avif}', {
  eager: true,
  import: 'default',
})
const certImages = import.meta.glob('../assets/certificates/*.{png,jpg,jpeg,webp,avif}', {
  eager: true,
  import: 'default',
})
const resumes = import.meta.glob('../assets/resume/*.pdf', { eager: true, import: 'default', query: '?url' })
const photos = import.meta.glob('../assets/photo/*.{png,jpg,jpeg,webp,avif}', { eager: true, import: 'default' })

const fileName = (p) => p.split('/').pop()
const base = (p) => fileName(p).replace(/\.[^.]+$/, '')

export function getProjectImages(slug) {
  return Object.keys(projectImages)
    .filter((p) => p.split('/').at(-2) === slug)
    .sort()
    .map((p) => ({ src: projectImages[p], alt: base(p).replace(/[-_]+/g, ' ') }))
}

export function getCertImage(id) {
  const key = Object.keys(certImages).find((p) => base(p) === id)
  return key ? certImages[key] : null
}

const resumeKey = Object.keys(resumes)[0]
export const resumeUrl = resumeKey ? resumes[resumeKey] : null
export const resumeFileName = resumeKey ? fileName(resumeKey) : null

const photoKey = Object.keys(photos)[0]
export const photoUrl = photoKey ? photos[photoKey] : null
