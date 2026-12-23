import { useEffect, useEffectEvent, useRef, useState } from 'react'
import { createPortal, preload } from 'react-dom'
import { useLocation, useNavigate } from 'react-router-dom'
import { LoaderCircle, Aperture } from 'lucide-react'
import { startSoundtrack } from '../immersive/soundtrack'
import portrait from '../immersive/om-ink.webp'

// History survives a refresh. Only reopen views created by this document.
const pageLoad = performance.timeOrigin

export default function ModeSwitch({ closeMenu }) {
  const location = useLocation()
  const navigate = useNavigate()
  const savedView = location.state?.immersive
  const view = savedView?.pageLoad === pageLoad ? savedView : null
  const active = !!view
  const atHome = view?.page === 'home'
  const [scene, setScene] = useState(null)
  const [failed, setFailed] = useState(false)
  const loading = active && !scene
  const trigger = useRef(null)
  const origin = useRef('50% 50%')
  const soundtrack = useRef(null)

  // Keep just two entries above the professional page: home and the current view.
  function show(page, index = 0) {
    if (active && page === 'home') {
      if (!atHome) navigate(-1)
      return
    }
    navigate(location, {
      replace: active && !atHome,
      state: { ...location.state, immersive: { page, index, pageLoad } },
    })
  }

  function leave() {
    navigate(atHome ? -1 : -2)
  }

  function enter(event) {
    if (active) return
    const rect = event.currentTarget.getBoundingClientRect()
    origin.current = `${rect.left + rect.width / 2}px ${rect.top + rect.height / 2}px`
    closeMenu()
    setFailed(false)
    // Start within the click so mobile browsers retain the user gesture.
    soundtrack.current = startSoundtrack()
    show('home')
  }

  const handleLoadError = useEffectEvent(() => {
    setFailed(true)
    leave()
  })

  useEffect(() => {
    if (!active) return
    preload(portrait, { as: 'image', fetchPriority: 'high' })
    const button = trigger.current
    let cancelled = false
    // Forward can re-enter immersive mode without a button click.
    soundtrack.current ??= startSoundtrack()
    import('../immersive/Atlas').then(({ default: Experience }) => {
      if (!cancelled) setScene({ Experience, origin: origin.current, soundtrack: soundtrack.current })
    }, () => {
      if (!cancelled) handleLoadError()
    })
    return () => {
      cancelled = true
      soundtrack.current?.stop()
      soundtrack.current = null
      setScene(null)
      button?.focus({ preventScroll: true })
    }
  }, [active])

  return (
    <>
      <button
        type="button"
        onClick={enter}
        ref={trigger}
        aria-busy={loading}
        className="immersive-switch group inline-flex h-10 items-center gap-1.5 rounded-[10px] border px-2 text-xs font-semibold text-accent sm:px-3"
        aria-label="Switch to immersive view"
        aria-haspopup="dialog"
      >
        {loading ? (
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
      {failed && !active && (
        <p
          role="alert"
          className="absolute right-4 top-full rounded-lg border border-line bg-surface p-3 text-sm"
        >
          Couldn’t load immersive view. Try again or refresh the page.
        </p>
      )}
      {active && scene && createPortal(
        <scene.Experience origin={scene.origin} soundtrack={scene.soundtrack} view={view} show={show} onExit={leave} />,
        document.body,
      )}
    </>
  )
}
