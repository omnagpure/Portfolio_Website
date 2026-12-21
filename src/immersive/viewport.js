import * as T from 'three'
import { makeRoom, display } from './room'

// Camera dolly ends just inside the monitor bezel at any viewport aspect.
export function pose(camera, x, y, progress) {
  const tan = Math.tan((camera.fov * Math.PI) / 360)
  const near = display.z + (0.97 * Math.min(display.h, display.w / camera.aspect)) / (2 * tan)
  const narrow = T.MathUtils.clamp((1.3 - camera.aspect) * 1.3, 0, 1)
  const far = Math.max(5.8, Math.min(16, 3.23 / (camera.aspect * tan)))
  const p = progress * progress * (3 - 2 * progress)
  camera.position.set(
    x * 1.05 * (1 - p),
    T.MathUtils.lerp(1.97 + y * 0.39 + narrow * 3.7, display.y, p),
    T.MathUtils.lerp(far, near, p),
  )
  camera.lookAt(x * narrow * 0.63 * (1 - p), T.MathUtils.lerp(1.08, display.y, p), display.z)
  camera.updateMatrixWorld()
}

export function startRoom(host, onSelect, onFailure) {
  const renderer = new T.WebGLRenderer({ antialias: true, powerPreference: 'low-power' })
  const canvas = renderer.domElement
  canvas.setAttribute('aria-hidden', 'true')
  host.prepend(canvas)
  const scene = new T.Scene()
  scene.background = new T.Color(0x151825)
  const camera = new T.PerspectiveCamera(42, 1, 0.02, 60)
  const ray = new T.Raycaster()
  const pointer = new T.Vector2()
  const pins = Array.from(host.querySelectorAll('[data-pin]'), (el) => ({
    el,
    point: new T.Vector3(...el.dataset.pin.split(',').map(Number)),
  }))
  let frame = 0,
    last = 0,
    t = 0,
    progress = 0,
    zoom = false,
    paused = false,
    ended = false
  let x = 0,
    y = 0,
    tx = 0,
    ty = 0
  const projected = new T.Vector3()
  function request() {
    if (!ended && !frame && !document.hidden) frame = requestAnimationFrame(draw)
  }
  const room = makeRoom(scene, request)
  function resize() {
    const w = host.clientWidth,
      h = host.clientHeight
    if (!w || !h) return
    camera.aspect = w / h
    camera.updateProjectionMatrix()
    renderer.setPixelRatio(Math.min(devicePixelRatio, 1.75, Math.sqrt(2400000 / (w * h))))
    renderer.setSize(w, h, false)
    request()
  }
  function draw(now) {
    frame = 0
    if (document.hidden || ended) return
    const dt = Math.min(0.05, (now - last) / 1000)
    last = now
    const target = zoom ? 1 : 0
    if (!paused) {
      t += dt
      x += (tx - x) * (1 - Math.exp(-dt * 4.6))
      y += (ty - y) * (1 - Math.exp(-dt * 4.6))
    }
    progress = paused ? target : T.MathUtils.clamp(progress + ((zoom ? 1 : -1) * dt) / 0.92, 0, 1)
    pose(camera, x, y, progress)
    room.move(t)
    renderer.render(scene, camera)
    if (!zoom)
      for (const { el, point } of pins) {
        projected.copy(point).project(camera)
        el.style.left = 50 + projected.x * 50 + '%'
        el.style.top = 50 - projected.y * 50 + '%'
        el.hidden = Math.abs(projected.x) > 0.91 || Math.abs(projected.y) > 0.79
      }
    if (progress !== target || (!paused && !zoom)) request()
  }
  function point(event) {
    const rect = canvas.getBoundingClientRect()
    pointer.set(
      ((event.clientX - rect.left) * 2) / rect.width - 1,
      1 - ((event.clientY - rect.top) * 2) / rect.height,
    )
  }
  function pick() {
    ray.setFromCamera(pointer, camera)
    const hit = ray.intersectObjects(scene.children, true).find((item) => item.object.userData.target)
    return hit?.object.userData.target
  }
  function move(e) {
    point(e)
    tx = pointer.x
    ty = pointer.y
    if (e.pointerType === 'mouse') canvas.style.cursor = pick() ? 'pointer' : 'default'
  }
  function click(e) {
    point(e)
    const dest = pick()
    if (dest) onSelect(dest)
  }
  const observer = new ResizeObserver(resize)
  observer.observe(host)
  canvas.addEventListener('pointermove', move)
  canvas.addEventListener('click', click)
  canvas.addEventListener('webglcontextlost', onFailure)
  document.addEventListener('visibilitychange', request)
  resize()
  return {
    update(inside, day, still) {
      zoom = inside
      paused = still
      room.light(day)
      last = performance.now()
      request()
    },
    destroy() {
      ended = true
      observer.disconnect()
      cancelAnimationFrame(frame)
      document.removeEventListener('visibilitychange', request)
      canvas.removeEventListener('pointermove', move)
      canvas.removeEventListener('click', click)
      canvas.removeEventListener('webglcontextlost', onFailure)
      canvas.remove()
      room.dispose()
      renderer.dispose()
    },
  }
}
