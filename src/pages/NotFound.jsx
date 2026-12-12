import { Link } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import { useSeo } from '../lib/seo'

export default function NotFound() {
  useSeo({ title: 'Page not found' })
  return (
    <section className="relative grid min-h-[80vh] place-items-center overflow-hidden px-5 pt-24 text-center">
      <div className="bg-grid pointer-events-none absolute inset-0" aria-hidden="true" />
      <div className="relative">
        <p className="font-mono text-sm text-accent">Error 404</p>
        <h1 className="mt-3 font-display text-7xl font-bold tracking-tight sm:text-8xl">
          <span className="text-gradient">404</span>
        </h1>
        <p className="mt-4 text-lg font-semibold">This page doesn't exist.</p>
        <p className="mx-auto mt-2 max-w-md text-muted">
          The link may be broken or the page may have moved. Let's get you back on track.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link to="/" className="btn btn-primary">
            <ArrowLeft size={16} /> Back to home
          </Link>
          <Link to="/#projects" className="btn btn-ghost">
            View projects
          </Link>
        </div>
      </div>
    </section>
  )
}
