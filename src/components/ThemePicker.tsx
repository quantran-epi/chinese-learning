import { themeLabels, themeNames, type ThemeName } from '../types'
import { useLearner } from '../state/LearnerContext'

const swatches: Record<ThemeName, string[]> = {
  pastel: ['#fbf8f5', '#ef8fa6', '#8fd4c1'],
  ink: ['#f3eee4', '#2f6d62', '#d6ad55'],
  night: ['#111a24', '#7cc7e8', '#6ee7b7'],
  citrus: ['#fffaf0', '#ff9f1c', '#4fb99f']
}

export function ThemePicker() {
  const { state, theme, toast } = useLearner()
  return (
    <section className="card stack">
      <div>
        <div className="h2">Giao diện</div>
        <div className="muted">Chọn màu nền và điểm nhấn. Tự động lưu trên thiết bị.</div>
      </div>
      <div className="theme-grid">
        {themeNames.map((name) => (
          <button
            key={name}
            type="button"
            className={`theme-option ${state.settings.theme === name ? 'selected' : ''}`}
            aria-pressed={state.settings.theme === name}
            onClick={() => { theme(name); toast(`Giao diện ${themeLabels[name]}`) }}
          >
            <span className="theme-swatch" aria-hidden="true">
              {swatches[name].map((color) => <i key={color} style={{ background: color }} />)}
            </span>
            <span>{themeLabels[name]}</span>
          </button>
        ))}
      </div>
    </section>
  )
}
