import * as T from 'three'
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'
import * as art from './textures'
import wallpaperUrl from './valley.jpg'
import { photoUrl } from '../lib/assets'

const ink = 0x181929,
  graphite = 0x353449,
  metal = 0x64667c,
  bone = 0xf5eae0
const rose = 0xff66a8,
  ice = 0x6ceaff,
  warm = 0xffbc62
export const display = { y: 1.075, z: 0.213, w: 2.72, h: 1.53 }

export function makeRoom(scene, invalidate) {
  let disposed = false
  let target = null
  const materials = new Map(),
    textures = new Set()
  const animated = []
  const keep = (map) => {
    textures.add(map)
    return map
  }
  const wood = keep(art.wood()),
    glow = keep(art.glow())
  function material(color, lit = false) {
    if (color.isMaterial) return color
    const key = color + ':' + lit
    if (!materials.has(key))
      materials.set(
        key,
        lit
          ? new T.MeshBasicMaterial({ color })
          : new T.MeshPhongMaterial({ color, specular: 0x252537, shininess: 32 }),
      )
    return materials.get(key)
  }
  const bright = (color) => material(color, true)
  const oak = new T.MeshPhongMaterial({ map: wood })
  const mesh = (geo, color, x, y, z) => {
    const obj = new T.Mesh(geo, material(color))
    obj.position.set(x, y, z)
    obj.userData.target = target
    scene.add(obj)
    return obj
  }
  const box = (x, y, z, w, h, d, color, r = 0) =>
    mesh(r ? new RoundedBoxGeometry(w, h, d, 1, r) : new T.BoxGeometry(w, h, d), color, x, y, z)
  const drum = (x, y, z, r, h, color, base = r) =>
    mesh(new T.CylinderGeometry(r, base, h, 32), color, x, y, z)
  const ball = (x, y, z, r, color) => mesh(new T.SphereGeometry(r, 16, 12), color, x, y, z)
  const ring = (x, y, z, r, t, color) => mesh(new T.TorusGeometry(r, t, 8, 48), color, x, y, z)
  function picture(x, y, z, w, h, map, clear = false) {
    const mat = new T.MeshBasicMaterial({ map: keep(map), transparent: clear, depthWrite: !clear })
    return mesh(new T.PlaneGeometry(w, h), mat, x, y, z)
  }
  function halo(x, y, z, w, h, color, opacity, flat = false) {
    const mat = new T.MeshBasicMaterial({
      map: glow,
      color,
      transparent: true,
      depthWrite: false,
      opacity,
      blending: color ? T.AdditiveBlending : T.NormalBlending,
    })
    const plane = mesh(new T.PlaneGeometry(w, h), mat, x, y, z)
    if (flat) plane.rotation.x = -Math.PI / 2
    plane.raycast = () => {}
    return plane
  }
  const shadow = (x, z, w, d) => halo(x, 0.004, z, w, d, 0, 0.84, true)
  function light(x, y, z, color, power, range) {
    const lamp = new T.PointLight(color, power, range, 1.8)
    lamp.position.set(x, y, z)
    scene.add(lamp)
    return lamp
  }
  const ambient = new T.HemisphereLight(0xffe3fe, 0x655688, 1.15)
  scene.add(ambient)
  const key = new T.DirectionalLight(0xffeddb, 1.25)
  key.position.set(-3.4, 6, 3)
  scene.add(key)
  const sun = light(-3.35, 2.32, 0.9, 0x84bcff, 5, 7)
  const pink = light(1.62, 1.67, -0.39, 0xff3c91, 3.2, 4.4)
  light(-1.98, 1.24, 0.78, 0xff9046, 3.3, 3.75)
  light(0.25, 1.2, 1.15, 0x9aafff, 1.25, 3.5)

  // Back wall, oak slats and skyline visible through the window.
  box(0, 1, -1.42, 28, 14, 0.16, 0x373249)
  for (let i = 0; i < 26; i++) box(1.35 + i * 0.136, 1, -1.305, 0.092, 14, 0.07, 0x583743)
  box(0, -2.1, 1, 15, 0.12, 12, ink)
  const nightSky = keep(art.city(false)),
    daySky = keep(art.city(true))
  const windowPane = picture(-3.67, 1.95, -1.29, 3.74, 4.78, nightSky)
  for (const x of [-5.52, -3.83, -1.82]) box(x, 1.9, -1.224, 0.087, 4.84, 0.13, ink)
  for (const y of [0.16, 2.6, 4.28]) box(-3.7, y, -1.22, 3.84, 0.09, 0.12, ink)
  box(-3.72, 0.085, -1.12, 3.98, 0.16, 0.46, graphite)
  for (let i = 0; i < 9; i++)
    box(-3.67, 3.93 - i * 0.135, -1.1, 3.8, 0.095, 0.105, graphite).rotation.x = -0.44
  for (const x of [-2.08, -3.6]) box(x, 3.6, -1.02, 0.014, 1.45, 0.014, ink)
  box(-1.99, 2.27, -1.064, 0.012, 1.6, 0.01, graphite)
  ball(-1.99, 1.46, -1.064, 0.038, ink)

  const cord = new T.QuadraticBezierCurve3(
    new T.Vector3(-4.5, 4.88, -0.81),
    new T.Vector3(-0.6, 2.1, -0.82),
    new T.Vector3(4.5, 4.34, -0.82),
  )
  mesh(new T.TubeGeometry(cord, 48, 0.009, 5, false), ink, 0, 0, 0)
  for (let i = 0; i < 23; i++) {
    const { x, y, z } = cord.getPoint((i + 0.5) / 23)
    drum(x, y - 0.032, z, 0.026, 0.08, graphite)
    ball(x, y - 0.107, z, 0.046, bright(0xffdf99))
    halo(x, y - 0.107, z + 0.055, 0.58, 0.58, 0xff9c48, 0.42)
  }

  // Floating shelf, books and hand-drawn print.
  target = 'skills'
  box(-0.27, 2.43, -1.02, 2.94, 0.106, 0.61, oak, 0.028)
  box(-0.27, 2.36, -0.99, 2.8, 0.021, 0.06, bright(warm))
  halo(-0.27, 2.34, -1.31, 3.8, 1.45, 0xff7043, 0.72)
  const spines = [0x429ca6, 0xcf6c52, 0xf5cf73, 0x5576b2, 0xcd4556, 0xf1d1ab, 0x6396aa]
  function books(x, y, z) {
    spines.forEach((color, i) => {
      const h = 0.39 + ((i * 7) % 4) * 0.065
      const bx = x + i * 0.115
      box(bx, y + h / 2, z, 0.109, h, 0.315, color, 0.009)
      for (const band of [0.06, 0.095, h - 0.07]) box(bx, y + band, z + 0.158, 0.085, 0.014, 0.005, bone)
    })
  }
  books(-1.56, 2.49, -1)
  books(2.84, 0.006, -0.244)
  for (let i = 0; i < 3; i++) {
    box(-0.345, 2.526 + i * 0.082, -1, 0.56, 0.079, 0.32, spines[i + 2], 0.009)
    box(-0.345, 2.526 + i * 0.082, -0.839, 0.51, 0.046, 0.004, bone)
  }
  target = 'about'
  box(1.72, 2.23, -1.22, 0.92, 1.21, 0.08, ink, 0.015)
  picture(1.72, 2.23, -1.17, 0.864, 1.15, art.poster())
  const frame = box(0.18, 2.795, -1, 0.53, 0.62, 0.05, 0xc28c5b, 0.01)
  const portrait = picture(frame.position.x, 2.795, -0.966, 0.47, 0.54, art.poster())
  function load(url, apply) {
    const image = new Image()
    image.onload = () => {
      if (!disposed) {
        apply(image)
        invalidate()
      }
    }
    image.src = url
  }
  if (photoUrl)
    load(photoUrl, (image) => {
      portrait.material.map = keep(
        art.paint(256, 290, (c, w, h) =>
          c.drawImage(image, 16, 0, image.width - 32, image.height, 0, 0, w, h),
        ),
      )
    })
  target = 'terminal'
  picture(2.96, 2.86, -1.19, 1.55, 0.43, art.headline('</om>', '#fc228d'), true)
  halo(2.96, 2.86, -1.25, 2.6, 1.6, 0xff1489, 0.68)

  // Desk and monitor. Screen coordinates also determine the camera's zoom endpoint.
  target = null
  box(0, -0.106, 0.49, 8.42, 0.21, 3.22, oak, 0.048)
  box(0, -0.236, 0.49, 8.35, 0.052, 3.1, ink)
  box(0, 0.012, -1.05, 8.36, 0.025, 0.024, bright(rose))
  for (const x of [-3.41, 3.41]) box(x, -1.05, 0.46, 1.04, 1.6, 2.46, ink)
  target = 'desktop'
  shadow(0, 0.04, 2, 0.85)
  box(0, 0.055, 0.02, 1.05, 0.092, 0.58, ink, 0.045)
  box(0, 0.37, -0.08, 0.21, 0.71, 0.13, graphite, 0.035)
  box(0, 1.075, 0.125, 2.86, 1.67, 0.164, ink, 0.048)
  box(0, 0.26, 0.21, 2.73, 0.032, 0.009, graphite)
  box(1.245, 0.259, 0.217, 0.05, 0.009, 0.005, bright(ice))
  const monitor = picture(0, display.y, display.z, display.w, display.h, art.screen())
  load(wallpaperUrl, (image) => {
    monitor.material.map = keep(art.screen(image))
  })
  halo(0, 1, -1.3, 5, 3.6, 0x7954fd, 0.53)
  halo(0, 0.015, 0.64, 3.2, 1.28, 0x9456f7, 0.28, true)

  // Mechanical keyboard with individually bevelled caps and a stitched desk mat.
  target = 'terminal'
  shadow(0, 1.33, 3.8, 1.55)
  box(0.06, 0.021, 1.32, 3.38, 0.032, 1.3, 0x53506d, 0.016)
  box(0.06, 0.041, 1.32, 3.33, 0.014, 1.25, 0x1b192d)
  box(-0.197, 0.101, 1.344, 1.834, 0.116, 0.616, graphite, 0.045)
  box(-0.197, 0.155, 1.344, 1.77, 0.02, 0.575, bright(0xb081ff))
  for (let row = 0; row < 5; row++) {
    for (let n = 0; n < 15; n++) {
      if (row === 4 && n >= 4 && n < 9) continue
      const wide = row === 4 && n === 9
      const key = box(
        -1.002 + (wide ? 6.5 : n) * 0.115,
        0.2 - row * 0.004,
        1.122 + row * 0.11,
        wide ? 0.678 : 0.107,
        0.081,
        0.104,
        n === 0 || n === 14 ? 0xd66f74 : row === 0 || row === 4 ? 0x6a6991 : bone,
        0.011,
      )
      key.rotation.x = 0.055
    }
  }
  const mouse = ball(1.065, 0.134, 1.33, 0.15, ink)
  mouse.scale.set(0.96, 0.72, 1.48)
  box(1.065, 0.237, 1.26, 0.025, 0.02, 0.081, bright(ice))
  box(1.065, 0.139, 1.545, 0.069, 0.014, 0.006, bright(rose))
  target = 'music'
  for (const x of [-1.64, 1.64]) {
    shadow(x, 0.32, 0.82, 0.85)
    box(x, 0.36, 0.31, 0.355, 0.71, 0.408, ink, 0.05)
    for (const [y, r] of [
      [0.239, 0.124],
      [0.537, 0.075],
    ]) {
      ring(x, y, 0.52, r, 0.016, metal)
      ring(x, y, 0.531, r - 0.021, 0.008, bright(0xaa7cff))
      ball(x, y, 0.523, r * 0.46, graphite).scale.z = 0.54
    }
  }

  // Glass-fronted tower with LED fans, pipes and memory.
  target = 'projects'
  const pc = 2.44
  shadow(pc, 0.24, 1.9, 2.24)
  box(pc, 0.932, 0.27, 1.01, 1.81, 1.34, 0x131527, 0.068)
  box(pc, 0.931, 0.949, 0.91, 1.68, 0.028, 0x0b0c1b, 0.014)
  for (const side of [-1, 1]) {
    box(pc + side * 0.451, 0.963, 0.972, 0.016, 1.52, 0.014, bright(side > 0 ? rose : ice))
  }
  for (let i = 0; i < 5; i++) box(1.928, 0.96, -0.14 + i * 0.14, 0.016, 1.39, 0.04, graphite)
  for (let i = 0; i < 3; i++) {
    const y = 0.411 + i * 0.53
    const color = [0x2dd7ff, 0xb776ff, 0xff538a][i]
    ring(pc, y, 0.985, 0.236, 0.019, bright(color))
    ring(pc, y, 0.985, 0.209, 0.006, bright(bone))
    const fan = new T.Group()
    fan.position.set(pc, y, 0.974)
    scene.add(fan)
    animated.push(fan)
    const bladeGeo = new T.SphereGeometry(1, 10, 6)
    for (let b = 0; b < 9; b++) {
      const angle = (b * Math.PI * 2) / 9
      const blade = new T.Mesh(bladeGeo, material(0x555680))
      blade.userData.target = 'projects'
      blade.position.set(0.125 * Math.cos(angle), 0.125 * Math.sin(angle), 0)
      blade.rotation.z = angle + 0.55
      blade.scale.set(0.093, 0.041, 0.009)
      fan.add(blade)
    }
    ball(pc, y, 1, 0.056, graphite).scale.z = 0.28
    halo(pc, y, 1.03, 0.8, 0.8, color, 0.28)
    halo(pc, y, 1.02, 1.15, 1.15, color, 0.17)
  }
  halo(pc, 0.014, 1.14, 1.36, 0.82, 0xed4088, 0.5, true)

  // A warm reading light balances the window light.
  target = 'lighting'
  shadow(-2.39, 0.1, 1.1, 0.9)
  drum(-2.39, 0.04, 0.1, 0.269, 0.068, ink)
  drum(-2.39, 0.563, 0.1, 0.027, 1.06, 0xc18759)
  drum(-2.39, 1.18, 0.1, 0.224, 0.36, 0xd67344, 0.38)
  drum(-2.39, 1.002, 0.1, 0.38, 0.029, bright(0xffd396))
  ball(-2.39, 0.99, 0.1, 0.126, bright(0xffeec5))
  halo(-2.39, 0.945, 0.516, 1.91, 1.36, 0xff803b, 0.64)
  halo(-2.39, 0.004, 0.1, 1.9, 1.98, 0xff8b3f, 0.6, true)

  target = 'contact'
  shadow(-1.961, 1.34, 0.81, 0.6)
  drum(-1.961, 0.199, 1.34, 0.18, 0.386, 0xebac79, 0.15)
  drum(-1.961, 0.393, 1.34, 0.16, 0.003, 0x3e1914)
  ring(-2.14, 0.223, 1.34, 0.1, 0.029, 0xebac79)
  picture(-1.961, 0.22, 1.528, 0.25, 0.078, art.headline('OM', '#571c21'), true)

  target = 'game'
  shadow(1.976, 1.56, 1.08, 0.57)
  box(1.978, 0.207, 1.515, 0.691, 0.219, 0.321, bone, 0.089)
  for (const side of [-1, 1]) {
    const grip = ball(1.978 + side * 0.285, 0.16, 1.607, 0.151, bone)
    grip.scale.set(0.77, 0.88, 1.66)
    grip.rotation.set(0.29, side * 0.38, 0)
    drum(1.978 + side * 0.093, 0.327, 1.581, 0.052, 0.056, ink)
  }
  for (let i = 0; i < 4; i++) {
    const a = (i * Math.PI) / 2
    drum(
      2.213 + 0.051 * Math.sin(a),
      0.33,
      1.475 + 0.05 * Math.cos(a),
      0.021,
      0.029,
      bright([ice, rose, warm, 0x66dd99][i]),
    )
  }
  box(1.758, 0.325, 1.48, 0.137, 0.025, 0.045, ink)
  box(1.758, 0.327, 1.48, 0.046, 0.02, 0.141, ink)

  target = null
  function plant(x, y, z, size) {
    drum(x, y + 0.156 * size, z, size * 0.216, 0.312 * size, 0xc57956, 0.146 * size)
    for (let i = 0; i < 24; i++) {
      const angle = i * 2.4
      const radius = (0.085 + (0.21 * i) / 24) * size
      const leaf = ball(
        x + radius * Math.sin(angle),
        y + (0.603 - i * 0.008) * size,
        z + radius * Math.cos(angle),
        0.091 * size,
        [0x3b8663, 0x57894e, 0x1d7968, 0x91af6e][i % 4],
      )
      leaf.scale.set(0.77, 3.39, 0.34)
      leaf.rotation.order = 'YXZ'
      leaf.rotation.set(0.25 + i * 0.049, angle, 0)
    }
  }
  plant(-3.21, 0, -0.12, 1.32)
  plant(0.836, 2.49, -0.955, 0.81)
  plant(2.477, 1.84, 0.304, 0.55)
  // Soft contact shadows on the desk surface and under the mug handle.
  for (const x of [-1.64, 1.64]) halo(x, 0.012, 0.48, 0.68, 0.62, 0, 0.84, true)
  shadow(-3.21, -0.12, 1.3, 1.17)
  halo(-2, 0.013, 1.39, 0.64, 0.5, 0, 0.9, true)
  halo(1.08, 0.052, 1.34, 0.62, 0.76, 0, 0.97, true)
  halo(0, 0.053, 1.4, 2.9, 0.98, 0, 0.85, true)

  // Batch static parts by material and destination. Keep moving fans separate.
  const batches = new Map()
  for (const item of scene.children) {
    if (!item.isMesh || item.material.transparent || item.material.map) continue
    const key = item.material.uuid + item.userData.target
    if (!batches.has(key)) batches.set(key, [])
    batches.get(key).push(item)
  }
  for (const items of batches.values()) {
    if (items.length < 2) continue
    const parts = items.map((obj) => {
      obj.updateMatrix()
      const g = obj.geometry.index ? obj.geometry.toNonIndexed() : obj.geometry
      g.applyMatrix4(obj.matrix)
      obj.removeFromParent()
      return g
    })
    const batch = new T.Mesh(mergeGeometries(parts), items[0].material)
    batch.userData.target = items[0].userData.target
    scene.add(batch)
    for (const g of parts) g.dispose()
  }

  return {
    light(day) {
      windowPane.material.map = day ? daySky : nightSky
      ambient.intensity = day ? 2.28 : 1.15
      sun.color.set(day ? 0xffedcd : 0x84bcff)
      sun.intensity = day ? 9 : 5
      pink.intensity = day ? 1.3 : 3.2
    },
    move(t) {
      for (const fan of animated) fan.rotation.z = t * 1.66
    },
    dispose() {
      disposed = true
      scene.traverse((node) => {
        node.geometry?.dispose()
        node.material?.dispose()
      })
      for (const map of textures) map.dispose()
    },
  }
}
