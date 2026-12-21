import { useEffect, useRef, useState } from 'react'

const tracks = [
  {
    title: 'After midnight',
    root: 146.83,
    tempo: 0.39,
    melody: [0, 7, 14, 19, 15, 14, 7, 3, 5, 12, 19, 24, 22, 19, 12, 7],
  },
  {
    title: 'Monsoon walk',
    root: 130.81,
    tempo: 0.47,
    melody: [0, 4, 9, 16, 12, 9, 7, 4, 2, 7, 12, 14, 16, 14, 12, 7],
  },
  {
    title: 'Build complete',
    root: 164.81,
    tempo: 0.28,
    melody: [0, 7, 12, 19, 16, 12, 7, 12, 5, 9, 12, 16, 19, 12, 9, 7],
  },
]

// Schedule original, looping synth patterns on the audio clock. Never autoplay.
function play(track) {
  const ctx = new AudioContext()
  const output = ctx.createGain()
  output.gain.value = 0.22
  output.connect(ctx.destination)
  function note(n, time, length, level) {
    const oscillator = ctx.createOscillator()
    const gain = ctx.createGain()
    oscillator.frequency.value = track.root * 2 ** (n / 12)
    gain.gain.setValueAtTime(0, time)
    gain.gain.linearRampToValueAtTime(level, time + 0.035)
    gain.gain.exponentialRampToValueAtTime(0.0001, time + length)
    oscillator.connect(gain).connect(output)
    oscillator.start(time)
    oscillator.stop(time + length + 0.02)
  }
  let beat = 0,
    time = ctx.currentTime + 0.05
  function schedule() {
    while (time < ctx.currentTime + 0.5) {
      if (beat % 4 === 0) note(track.melody[beat] - 12, time, track.tempo * 7, 0.38)
      note(track.melody[beat], time, track.tempo * 5, 0.24)
      note(track.melody[beat] + 12, time + 0.04, track.tempo * 2, 0.045)
      time += track.tempo
      beat = (beat + 1) % track.melody.length
    }
  }
  schedule()
  const timer = setInterval(schedule, 160)
  return {
    ready: ctx.resume(),
    stop() {
      clearInterval(timer)
      output.gain.setTargetAtTime(0, ctx.currentTime, 0.015)
      setTimeout(() => ctx.close(), 100)
    },
  }
}

export function usePlayer() {
  const [index, setIndex] = useState(0)
  const [playing, setPlaying] = useState(false)
  const [error, setError] = useState(false)
  const source = useRef(null)
  useEffect(() => () => source.current?.stop(), [])
  function toggle(next = index) {
    source.current?.stop()
    source.current = null
    setPlaying(false)
    if (playing && next === index) return
    setIndex(next)
    setError(false)
    try {
      const sound = play(tracks[next])
      source.current = sound
      setPlaying(true)
      sound.ready.catch(() => {
        if (source.current === sound) {
          sound.stop()
          source.current = null
          setPlaying(false)
          setError(true)
        }
      })
    } catch {
      setError(true)
    }
  }
  return { tracks, index, playing, toggle, error }
}
