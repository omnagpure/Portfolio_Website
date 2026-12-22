import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { LoaderCircle, Aperture } from 'lucide-react'
import { startSoundtrack } from '../immersive/soundtrack'

export default function ModeSwitch({ closeMenu }) {
  const [scene, setScene] = useState(null)
  const [status, setStatus] = useState('idle')
  const trigger = useRef(null)
  const soundtrack = useRef(null)
  useEffect(() => () => soundtrack.current?.stop(), [])

  async function enter(event) {
    if (status === 'loading') return
    const rect = event.currentTarget.getBoundingClientRect()
    const origin = `${rect.left + rect.width / 2}px ${rect.top + rect.height / 2}px`
    closeMenu()
    setStatus('loading')
    // Start within the click so mobile browsers retain the user gesture.
    soundtrack.current = startSoundtrack()
    try {
      const { default: Experience } = await import('../immersive/Atlas')
      setScene({ Experience, origin, soundtrack: soundtrack.current })
      setStatus('idle')
    } catch {
      soundtrack.current?.stop()
      setStatus('error')
    }
  }

  function leave() {
    soundtrack.current?.stop()
    soundtrack.current = null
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
        className="immersive-switch group inline-flex h-10 items-center gap-1.5 rounded-[10px] border px-2 text-xs font-semibold text-accent sm:px-3"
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
        <svg className="immersive-cube" viewBox="0 0 20 22" aria-hidden="true"
          stroke="#101622" strokeWidth="1.25" strokeLinejoin="round">
          <path fill="#fff" d="m10 1 9 5-9 5-9-5Z" />
          <path fill="#cadbf9" d="m1 6 9 5v10l-9-5Z" />
          <path fill="#2965dc" d="m19 6-9 5v10l9-5Z" />
        </svg>
      </button>
      {status === 'error' && (
        <p
          role="alert"
          className="absolute right-4 top-full rounded-lg border border-line bg-surface p-3 text-sm"
        >
          Couldn’t load immersive view. Try again or refresh the page.
        </p>
      )}
      {scene && createPortal(
        <scene.Experience origin={scene.origin} soundtrack={scene.soundtrack} onExit={leave} />,
        document.body,
      )}
    </>
  )
}
