import { useEffect } from 'react'
import { profile } from '../data/profile'

const DEFAULT_TITLE = 'Om Nagpure | AI/ML Engineer | Python Developer'
const DEFAULT_DESC =
  'Explore the portfolio of Om Nagpure, an Artificial Intelligence and Machine Learning engineering student specializing in Python, machine learning, data engineering and software development, with data structures & algorithms practice in C++.'

function setMeta(selector, attr, value) {
  const el = document.head.querySelector(selector)
  if (el) el.setAttribute(attr, value)
}

export function useSeo({ title, description, path = '/' } = {}) {
  useEffect(() => {
    const t = title ? `${title} | ${profile.name}` : DEFAULT_TITLE
    const d = description || DEFAULT_DESC
    const url = profile.siteUrl.replace(/\/$/, '') + path
    document.title = t
    setMeta('meta[name="description"]', 'content', d)
    setMeta('meta[property="og:title"]', 'content', t)
    setMeta('meta[property="og:description"]', 'content', d)
    setMeta('meta[property="og:url"]', 'content', url)
    setMeta('meta[name="twitter:title"]', 'content', t)
    setMeta('meta[name="twitter:description"]', 'content', d)
    setMeta('link[rel="canonical"]', 'href', url)
  }, [title, description, path])
}
