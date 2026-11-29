import { Link } from 'react-router-dom'
import { Mascot } from '../components/Mascot'
import { StudyGuide } from '../components/StudyGuide'
import { SpeedPicker } from '../components/SpeedPicker'
import { ThemePicker } from '../components/ThemePicker'
import { currentStreak } from '../engine/store'
import { useLearner } from '../state/LearnerContext'
import { allWords as words } from '../data/all'
import { hskLabel, hskLevels } from '../types'

export function Profile() {
  const { state, level, setting, toast } = useLearner()
  return (
    <div className="app stack">
      <header className="row"><Mascot size={64} /><div><div className="h1">{state.name}</div><div className="muted">Mục tiêu: {state.level ? hskLabel(state.level) : '—'}</div></div></header>
      <div className="row" style={{ alignItems: 'stretch' }}>
        <div className="card" style={{ flex: 1 }}><div className="h2">🔥 {currentStreak(state.streakDays)}</div><div className="muted">ngày liên tiếp</div></div>
        <div className="card" style={{ flex: 1 }}><div className="h2">⭐ {state.points}</div><div className="muted">điểm thưởng</div></div>
      </div>
      <section className="card stack">
        <div className="h2">Cấp độ mục tiêu</div>
        <div className="row">{hskLevels.map((lv) => (
          <button key={lv} className={`chip ${state.level === lv ? 'chip-mint' : ''}`} onClick={() => { level(lv); toast(`Mục tiêu ${hskLabel(lv)}`) }}>{hskLabel(lv)}</button>
        ))}</div>
      </section>
      <details className="card">
        <summary className="h2" style={{ cursor: 'pointer' }}>Phương pháp học hiệu quả (12 cách)</summary>
        <div style={{ marginTop: 12 }}><StudyGuide /></div>
      </details>
      <Link className="btn btn-ghost btn-block" to="/start">Xem lại màn hình chào đầu</Link>
      <section className="card stack">
        <div className="h2">Cài đặt</div>
        {([['sound', 'Âm thanh'], ['pinyinByDefault', 'Hiện pinyin'], ['handwritingHints', 'Mẫu khi viết chữ']] as const).map(([key, label]) => (
          <label className="row" key={key} style={{ justifyContent: 'space-between' }}>
            <span>{label}</span>
            <input type="checkbox" checked={state.settings[key]} onChange={(e) => setting(key, e.target.checked)} />
          </label>
        ))}
      </section>
      <SpeedPicker />
      <ThemePicker />
      <section className="card stack">
        <div className="h2">Từ vựng đã lưu</div>
        <div className="muted">{state.savedWords.length} / {words.length} từ · Lưu trên thiết bị, dùng được offline.</div>
        <Link className="btn btn-ghost btn-block" to="/certificates">Xem danh sách đã lưu</Link>
      </section>
    </div>
  )
}
