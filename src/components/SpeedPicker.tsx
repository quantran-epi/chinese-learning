import { useLearner } from '../state/LearnerContext'
import type { SpeechSpeed } from '../types'

export const speedRates: Record<SpeechSpeed, number> = { slow: 0.6, normal: 0.9, fast: 1.2 }

const options: { key: SpeechSpeed; label: string }[] = [
  { key: 'slow', label: 'Chậm' },
  { key: 'normal', label: 'Bình thường' },
  { key: 'fast', label: 'Nhanh' }
]

export function SpeedPicker() {
  const { state, speechRate } = useLearner()
  return (
    <div className="row" style={{ flexWrap: 'wrap' }} role="group" aria-label="Tốc độ đọc">
      <span className="muted">Tốc độ đọc</span>
      {options.map((o) => (
        <button key={o.key} className={`chip ${state.settings.speechRate === o.key ? 'chip-mint' : ''}`}
          aria-pressed={state.settings.speechRate === o.key}
          onClick={() => speechRate(o.key)}>{o.label}</button>
      ))}
    </div>
  )
}
