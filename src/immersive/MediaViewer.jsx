import { useLayoutEffect, useRef, useState } from 'react'
import { ArrowLeft, ArrowRight, X, ZoomIn, ZoomOut } from 'lucide-react'

export default function MediaViewer({ images, initial, close }) {
  const ref = useRef(null)
  const start = useRef(null)
  const [index, setIndex] = useState(initial)
  const [zoom, setZoom] = useState(false)
  const image = images[index]

  useLayoutEffect(() => {
    const el = ref.current
    el.showModal()
    return () => el.close()
  }, [])

  function step(delta) {
    setZoom(false)
    setIndex((i) => (i + delta + images.length) % images.length)
  }

  return (
    <dialog ref={ref} className="media-viewer" aria-label="Image viewer"
      onCancel={(event) => { event.preventDefault(); event.stopPropagation(); close() }}
      onKeyDown={(e) => {
        if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return
        e.preventDefault()
        step(e.key === 'ArrowRight' ? 1 : -1)
      }}>
      <header>
        <span aria-live="polite">{index + 1} / {images.length} · {image.alt}</span>
        <button onClick={() => setZoom(!zoom)} aria-label={zoom ? 'Zoom out' : 'Zoom in'}>
          {zoom ? <ZoomOut /> : <ZoomIn />}
        </button>
        <button onClick={close} aria-label="Close image"><X /></button>
      </header>
      <div className="media-stage" data-zoom={zoom}
        onTouchStart={(e) => { start.current = e.touches.length === 1 ? e.touches[0] : null }}
        onTouchEnd={(e) => {
          if (!start.current || zoom) return
          const dx = start.current.clientX - e.changedTouches[0].clientX
          const dy = start.current.clientY - e.changedTouches[0].clientY
          start.current = null
          if (Math.abs(dx) > Math.max(45, Math.abs(dy))) step(Math.sign(dx))
        }}>
        <img key={image.src} src={image.src} alt={image.alt} />
      </div>
      {images.length > 1 && (
        <footer>
          <button onClick={() => step(-1)} aria-label="Previous image"><ArrowLeft /></button>
          <button onClick={() => step(1)} aria-label="Next image"><ArrowRight /></button>
        </footer>
      )}
    </dialog>
  )
}
