import trackUrl from '../assets/audio/gr0za-background-music-background-637356.mp3'

const settingsKey = 'portfolio.soundtrack'

function readSettings() {
  try {
    const settings = JSON.parse(localStorage.getItem(settingsKey))
    const level = settings?.volume
    return {
      volume: Number.isInteger(level) && level > 0 && level <= 100 ? level : 5,
      muted: settings?.muted === true,
    }
  } catch {
    return { volume: 5, muted: false }
  }
}

export function startSoundtrack() {
  if (typeof Audio === 'undefined') return null
  const audio = new Audio()
  audio.preload = 'none'
  audio.loop = true
  const settings = readSettings()
  let volume = settings.volume
  let enabled = !settings.muted
  let context
  let gain
  try {
    audio.volume = 0.05
    // Some mobile browsers only honor volume changes through Web Audio.
    if (audio.volume === 1) {
      context = new AudioContext()
      gain = context.createGain()
      gain.gain.value = volume / 100
      context.createMediaElementSource(audio).connect(gain).connect(context.destination)
    } else audio.volume = volume / 100
  } catch {
    context?.close()
    return null
  }

  // Only explicit changes should persist. Hidden tabs and competing audio pause temporarily.
  function saveSettings() {
    try {
      localStorage.setItem(settingsKey, JSON.stringify({ volume, muted: !enabled }))
    } catch {
      // Keep the controls usable when the browser blocks storage.
    }
  }

  let roomPlaying = false
  const listeners = new Set()
  function notify() {
    for (const listener of listeners) listener()
  }
  audio.onplay = audio.onpause = notify

  function sync() {
    if (!enabled || roomPlaying || document.hidden) {
      audio.pause()
      return
    }
    if (!audio.src) audio.src = trackUrl
    // If playback is blocked, the speaker button can retry on the next tap.
    context?.resume().catch(() => audio.pause())
    audio.play().catch(() => {})
  }
  document.addEventListener('visibilitychange', sync)
  sync()

  return {
    getVolume: () => audio.paused ? 0 : volume,
    subscribe(listener) {
      listeners.add(listener)
      return () => listeners.delete(listener)
    },
    setVolume(percent) {
      // Zero mutes without losing the last audible level.
      enabled = percent > 0
      if (enabled) {
        volume = percent
        if (gain) gain.gain.value = volume / 100
        else audio.volume = volume / 100
      }
      saveSettings()
      if (enabled === audio.paused) sync()
      notify()
    },
    toggle() {
      enabled = audio.paused
      saveSettings()
      sync()
    },
    setRoomPlaying(playing) {
      roomPlaying = playing
      sync()
    },
    stop() {
      enabled = false
      document.removeEventListener('visibilitychange', sync)
      audio.pause()
      audio.removeAttribute('src')
      audio.load()
      context?.close()
    },
  }
}
