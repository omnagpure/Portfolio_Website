import trackUrl from '../assets/audio/gr0za-background-music-background-637356.mp3'

export function startSoundtrack() {
  if (typeof Audio === 'undefined') return null
  const audio = new Audio(trackUrl)
  audio.loop = true
  let volume = 5
  let context
  let gain
  try {
    audio.volume = volume / 100
    // Some mobile browsers only honor volume changes through Web Audio.
    if (audio.volume === 1) {
      context = new AudioContext()
      gain = context.createGain()
      gain.gain.value = volume / 100
      context.createMediaElementSource(audio).connect(gain).connect(context.destination)
    }
  } catch {
    context?.close()
    return null
  }

  let enabled = true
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
      if (enabled === audio.paused) sync()
      notify()
    },
    toggle() {
      enabled = audio.paused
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
