import { useSyncExternalStore } from 'react'
import { Volume1, Volume2, VolumeX } from 'lucide-react'

export default function SoundButton({ soundtrack, withSlider = false }) {
  const volume = useSyncExternalStore(soundtrack.subscribe, soundtrack.getVolume)
  const label = volume ? 'Mute background music' : 'Unmute background music'
  const Icon = volume === 0 ? VolumeX : volume < 50 ? Volume1 : Volume2
  const button = (
    <button type="button" onClick={soundtrack.toggle} aria-label={label} title={label}>
      <Icon size={17} />
    </button>
  )
  if (!withSlider) return button

  return (
    <div className="atlas-volume" onTouchStart={(event) => event.stopPropagation()}>
      {button}
      <div className="atlas-level">
        <input
          type="range" min="0" max="100" step="1" value={volume}
          aria-label="Background music volume" aria-orientation="vertical" aria-valuetext={`${volume}%`}
          style={{ '--level': `${volume}%` }}
          onChange={(event) => soundtrack.setVolume(event.target.valueAsNumber)}
          onKeyDown={(event) => event.stopPropagation()}
        />
        <span aria-hidden="true">{volume}%</span>
      </div>
    </div>
  )
}
