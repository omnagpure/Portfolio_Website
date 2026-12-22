import { useSyncExternalStore } from 'react'
import { Volume1, VolumeX } from 'lucide-react'

export default function SoundButton({ soundtrack }) {
  const playing = useSyncExternalStore(soundtrack.subscribe, soundtrack.isPlaying)
  const label = playing ? 'Mute background music' : 'Unmute background music'
  return (
    <button type="button" onClick={soundtrack.toggle} aria-label={label} title={label}>
      {playing ? <Volume1 size={17} /> : <VolumeX size={17} />}
    </button>
  )
}
