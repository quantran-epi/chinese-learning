import { allWords as words, allLessons as lessons } from '../data/all'
import { currentStreak } from '../engine/store'
import { useLearner } from '../state/LearnerContext'
import { hskLabel } from '../types'

// ponytail: readiness is a heuristic; writing is proxied by saved words until writing completions are tracked.
const skills = [
  { label: 'Từ vựng', value: (s: ReturnType<typeof useLearner>['state']) => Object.keys(s.srs).length / words.length },
  { label: 'Bài học', value: (s: ReturnType<typeof useLearner>['state']) => s.completedLessons.length / lessons.length },
  { label: 'Nghe & nói', value: (s: ReturnType<typeof useLearner>['state']) => (s.history.length + s.practice.length) / 200 },
  { label: 'Viết chữ', value: (s: ReturnType<typeof useLearner>['state']) => s.savedWords.length / 100 }
]

export function Progress() {
  const { state } = useLearner()
  const correct = state.history.filter((h) => h.rating !== 'again').length
  const accuracy = state.history.length ? Math.round((correct / state.history.length) * 100) : 0
  const readiness = Math.round(skills.reduce((sum, s) => sum + Math.min(1, s.value(state)), 0) / skills.length * 100)
  return (
    <div className="app stack">
      <header><div className="muted">Tiến trình</div><div className="h1">Bạn đã đi xa đến đâu</div></header>
      <div className="row" style={{ alignItems: 'stretch' }}>
        <div className="card" style={{ flex: 1 }}><div className="h2">🔥 {currentStreak(state.streakDays)}</div><div className="muted">ngày liên tiếp</div></div>
        <div className="card" style={{ flex: 1 }}><div className="h2">{accuracy}%</div><div className="muted">độ chính xác</div></div>
        <div className="card" style={{ flex: 1 }}><div className="h2">{state.points}</div><div className="muted">điểm</div></div>
      </div>
      <section className="card stack">
        <div className="h2">Kỹ năng</div>
        {skills.map((s) => {
          const pct = Math.min(100, Math.round(s.value(state) * 100))
          return <div key={s.label} className="stack" style={{ gap: 4 }}>
            <div className="row" style={{ justifyContent: 'space-between' }}><span>{s.label}</span><span className="muted">{pct}%</span></div>
            <div className="progress"><i style={{ width: `${pct}%` }} /></div>
          </div>
        })}
      </section>
      <section className="card stack">
        <div className="h2">Sẵn sàng {hskLabel(state.level ?? 1)}</div>
        <div className="progress"><i style={{ width: `${readiness}%` }} /></div>
        <div className="muted">{readiness}% · {Object.keys(state.srs).length}/{words.length} từ đã ôn · {state.completedLessons.length}/{lessons.length} bài</div>
      </section>
    </div>
  )
}
