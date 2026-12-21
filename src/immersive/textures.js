import { CanvasTexture, SRGBColorSpace } from 'three'
import { profile } from '../data/profile'

export function paint(w, h, draw) {
  const canvas = document.createElement('canvas')
  canvas.width = w
  canvas.height = h
  draw(canvas.getContext('2d'), w, h)
  const texture = new CanvasTexture(canvas)
  texture.colorSpace = SRGBColorSpace
  texture.anisotropy = 4
  return texture
}

function fill(ctx, color, ...box) {
  ctx.fillStyle = color
  ctx.fillRect(...box)
}

function blend(ctx, colors, ...points) {
  const g = points.length === 4 ? ctx.createLinearGradient(...points) : ctx.createRadialGradient(...points)
  colors.forEach((color, i) => g.addColorStop(i / (colors.length - 1), color))
  return g
}

export function city(day) {
  return paint(768, 1024, (c, w, h) => {
    const sky = day ? ['#6db7e4', '#c0e9ff', '#fff1c7'] : ['#091331', '#272759', '#884d92', '#eb838b']
    fill(c, blend(c, sky, 0, 0, 0, 720), 0, 0, w, h)
    const glow = blend(c, ['#fff9e766', '#ffe6bd00'], 420, 280, 0, 420, 280, 200)
    fill(c, glow, 0, 0, w, h)
    c.fillStyle = '#fff5d9'
    c.beginPath()
    c.arc(420, 280, day ? 65 : 37, 0, Math.PI * 2)
    c.fill()
    if (!day) {
      for (let i = 0; i < 280; i++) fill(c, '#fff8', Math.random() * w, Math.random() * 430, 1.5, 1.5)
    }
    for (let row = 0; row < 3; row++) {
      const color = (day ? ['#9baec6', '#798da7', '#516a83'] : ['#573c76', '#282450', '#101734'])[row]
      for (let x = -20; x < w;) {
        const width = 35 + Math.random() * 79
        const y = 385 + row * 135 + Math.random() * 200
        fill(c, color, x, y, width, h)
        fill(c, color, x + width * 0.3, y - 15, width * 0.45, 16)
        fill(c, color, x + width * 0.43, y - 52, 3, 42)
        fill(c, '#ff8888', x + width * 0.43, y - 53, 4, 4)
        fill(c, '#0003', x, y, width * 0.17, h)
        for (let u = x + width * 0.23; u < x + width - 6; u += 10) {
          for (let v = y + 8; v < h; v += 16) {
            if (Math.random() > 0.62)
              fill(c, day ? '#fff7' : Math.random() > 0.6 ? '#ffbd81' : '#959aee', u, v, 5, 9)
          }
        }
        x += width + Math.random() * 8
      }
    }
    for (let i = 0; i < 480; i++)
      fill(c, '#ffffff12', Math.random() * w, Math.random() * h, 1, Math.random() * 46)
  })
}

export function wood() {
  return paint(1024, 512, (c, w, h) => {
    fill(c, '#ac623b', 0, 0, w, h)
    for (let i = 0; i < 4800; i++) {
      fill(
        c,
        Math.random() > 0.5 ? '#ffcf8619' : '#2d121814',
        Math.random() * w * 1.6 - w * 0.6,
        Math.random() * h,
        Math.random() * w * 0.6,
        1,
      )
    }
    for (let y = 0; y < h; y += 85) fill(c, '#3a171b77', 0, y, w, 1)
  })
}

export function glow() {
  return paint(256, 256, (c) => {
    fill(
      c,
      blend(c, ['#ffffffff', '#ffffff99', '#ffffff3a', '#ffffff0f', '#ffffff00'], 128, 128, 0, 128, 128, 128),
      0,
      0,
      256,
      256,
    )
  })
}

export function screen(wallpaper) {
  return paint(1536, 864, (c, w, h) => {
    if (wallpaper) c.drawImage(wallpaper, 0, 0, w, h)
    else fill(c, blend(c, ['#252145', '#7a446f', '#e56d78', '#14263c'], 0, 0, w, h), 0, 0, w, h)
    fill(c, blend(c, ['#05031b33', '#05031b00', '#080823bb'], 0, 0, 0, h), 0, 0, w, h)
    c.textAlign = 'center'
    c.fillStyle = '#fffaf3'
    c.shadowColor = '#07102299'
    c.shadowBlur = 22
    c.font = 'bold 116px Arial'
    c.fillText(profile.name, w / 2, 435)
    c.font = '500 33px Arial'
    c.fillText('AI / ML Student    •    Python Developer', w / 2, 504)
    c.shadowBlur = 0
    c.fillStyle = '#10132688'
    c.beginPath()
    c.roundRect(488, 740, 560, 94, 28)
    c.fill()
    const labels = ['▰', '>_', '✦', '▤', '♫', '@', '✚']
    const colors = ['#3397fc', '#272635', '#9865fa', '#f09941', '#f35179', '#22ae9c', '#665bdf']
    labels.forEach((letter, i) => {
      c.fillStyle = colors[i]
      c.beginPath()
      c.roundRect(506 + i * 76, 755, 64, 64, 15)
      c.fill()
      c.fillStyle = '#fff'
      c.font = 'bold 32px Arial'
      c.fillText(letter, 538 + i * 76, 799)
    })
  })
}

export function poster() {
  return paint(512, 680, (c, w, h) => {
    fill(c, '#ffe1ab', 0, 0, w, h)
    fill(c, '#192439', 22, 20, 468, 640)
    for (let i = 0; i < 20; i++) {
      c.fillStyle = 'hsl(' + (36 - i * 1.7) + ',92%,63%)'
      const offset = (i - 9.5) * 18
      const span = Math.sqrt(182 ** 2 - offset ** 2)
      c.fillRect(256 - span, 248 + offset, span * 2, 16 - i * 0.38)
    }
    for (let i = 0; i < 3; i++) {
      c.fillStyle = ['#584765', '#253449', '#101326'][i]
      c.beginPath()
      c.moveTo(22, 538)
      for (let x = 22; x <= 490; x += 3)
        c.lineTo(x, 420 + i * 40 - 124 * Math.abs(Math.sin(x * 0.009 + i)) ** 6 + Math.random() * 9)
      c.lineTo(490, 538)
      c.fill()
    }
    c.fillStyle = '#ffe1ab'
    c.textAlign = 'center'
    c.font = 'bold 46px Arial'
    c.fillText('S A H Y A D R I', 256, 594)
    c.font = '19px monospace'
    c.fillText('WESTERN GHATS   /   INDIA', 256, 631)
  })
}

export function headline(text, color) {
  return paint(768, 192, (c, w, h) => {
    c.textAlign = 'center'
    c.textBaseline = 'middle'
    c.shadowColor = color
    c.fillStyle = '#fff'
    c.font = 'bold 116px monospace'
    for (const blur of [36, 18, 7]) {
      c.shadowBlur = blur
      c.fillText(text, w / 2, h / 2, w - 60)
    }
  })
}
