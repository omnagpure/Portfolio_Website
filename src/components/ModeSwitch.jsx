import { useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { LoaderCircle, Aperture } from 'lucide-react'

export default function ModeSwitch({ closeMenu }) {
  const [scene, setScene] = useState(null)
  const [status, setStatus] = useState('idle')
  const trigger = useRef(null)

  async function enter(event) {
    if (status === 'loading') return
    const rect = event.currentTarget.getBoundingClientRect()
    const origin = `${rect.left + rect.width / 2}px ${rect.top + rect.height / 2}px`
    closeMenu()
    setStatus('loading')
    try {
      const { default: Experience } = await import('../immersive/Experience')
      setScene({ Experience, origin })
      setStatus('idle')
    } catch {
      setStatus('error')
    }
  }

  function leave() {
    setScene(null)
    requestAnimationFrame(() => trigger.current?.focus({ preventScroll: true }))
  }

  return (
    <>
      <button
        type="button"
        onClick={enter}
        ref={trigger}
        aria-busy={status === 'loading'}
        className="group inline-flex h-10 items-center gap-1.5 rounded-[10px] border border-blue-200 bg-blue-50 px-2 text-xs font-semibold text-accent transition-colors hover:bg-blue-100 sm:px-3 dark:border-amber-600/40 dark:bg-amber-500/10 dark:text-amber-200 dark:hover:bg-amber-500/20"
        aria-label="Switch to immersive view"
        aria-haspopup="dialog"
      >
        {status === 'loading' ? (
          <LoaderCircle size={16} className="animate-spin" />
        ) : (
          <Aperture
            size={16}
            className="motion-safe:transition-transform motion-safe:duration-500 group-hover:rotate-90"
          />
        )}
        Immersive
      </button>
      {status === 'error' && (
        <p
          role="alert"
          className="absolute right-4 top-full rounded-lg border border-line bg-surface p-3 text-sm"
        >
          Couldn’t load immersive view. Try again or refresh the page.
        </p>
      )}
      {scene && createPortal(<scene.Experience origin={scene.origin} onExit={leave} />, document.body)}
    </>
  )
}
