import trackUrl from '../assets/audio/back-in-black.mp3'

const volume = 0.08

export function startSoundtrack() {
  if (typeof Audio === 'undefined') return null
  const audio = new Audio(trackUrl)
  audio.loop = true
  let context
  try {
    audio.volume = volume
    // Some mobile browsers only honor volume changes through Web Audio.
    if (audio.volume === 1) {
      context = new AudioContext()
      const gain = context.createGain()
      gain.gain.value = volume
      context.createMediaElementSource(audio).connect(gain).connect(context.destination)
    }
  } catch {
    context?.close()
    return null
  }

  let enabled = true
  let roomPlaying = false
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
    isPlaying: () => !audio.paused,
    subscribe(listener) {
      audio.addEventListener('play', listener)
      audio.addEventListener('pause', listener)
      return () => {
        audio.removeEventListener('play', listener)
        audio.removeEventListener('pause', listener)
      }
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
