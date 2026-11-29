import { Link } from 'react-router-dom'
import { Mascot } from '../components/Mascot'
import { Icon, type IconName } from '../components/Icons'
import { useLearner } from '../state/LearnerContext'
import { currentStreak } from '../engine/store'
import { allLessons as lessons } from '../data/all'
import { hskLabel, hskLevels } from '../types'
import { allWords } from '../data/all'

export function Home() {
  const { state } = useLearner()
  const due = Object.values(state.srs).filter((c) => c.due <= Date.now()).length
  const doneLevels = lessons.filter((l) => state.completedLessons.includes(l.id)).map((l) => l.hsk)
  const unlocked = Math.min(7, Math.max(1, ...doneLevels.map((lv) => lv + 1)))
  const next = lessons.find((l) => l.hsk === unlocked && !state.completedLessons.includes(l.id))
    ?? lessons.find((l) => !state.completedLessons.includes(l.id)) ?? lessons[0]
  return (
    <div className="app stack">
      <header className="row" style={{ justifyContent: 'space-between' }}>
        <div><div className="muted">Hôm nay</div><div className="h1">Chào {state.name}! 👋</div></div>
        <Mascot />
      </header>
      <div className="card-soft row" style={{ justifyContent: 'space-between' }}>
        <span className="chip chip-butter">🔥 Chuỗi {currentStreak(state.streakDays)} ngày</span>
        <span className="chip chip-mint">⭐ {state.points} điểm</span>
      </div>
      <section className="card stack">
        <div className="row" style={{ justifyContent: 'space-between' }}>
          <div><div className="muted">Bài tiếp theo</div><div className="h2">{next.title}</div><div className="muted">{hskLabel(next.hsk)} · {next.exercises.length} câu · ~5 phút</div></div>
          <span className="chip">{hskLabel(next.hsk)}</span>
        </div>
        <Link className="btn btn-block" to={`/lesson/${next.id}`}>Xem bài này</Link>
      </section>
      <div className="tool-grid">
        {([
          ['certificate', '/certificates', 'Chứng chỉ', 'Lộ trình HSK 1-9'],
          ['review', '/review', 'Ôn từ', `${due} từ đến hạn`],
          ['write', '/write', 'Viết chữ', 'Thứ tự nét'],
          ['listen', '/listen', 'Nghe', 'Chọn nghĩa'],
          ['speak', '/speak', 'Nói', 'Nhắc lại'],
          ['dictionary', '/dictionary', 'Tra từ', `${allWords.length} từ`],
          ['progress', '/progress', 'Tiến độ', 'Thống kê'],
          ['read', '/read', 'Đọc & nói', 'Ngữ pháp, hội thoại'],
          ['exam', '/exam', 'Thi thử', '10 câu mỗi lần']
        ] as const).map(([icon, to, title, sub]) => (
          <Link className="card tool" to={to} key={to}><Icon name={icon as IconName} size={22} /><strong>{title}</strong><small>{sub}</small></Link>
        ))}
      </div>
      <section className="card stack">
        <div className="h2">Lộ trình HSK</div>
        {hskLevels.map((lv) => {
          const completed = state.completedLessons.filter((id) => lessons.some((l) => l.id === id && l.hsk === lv)).length
          const unlocked = lv <= (state.level ?? 1) || completed > 0
          const status = completed > 0 ? `Xong ${completed} bài` : unlocked ? 'Đang học' : 'Chưa mở'
          return (
            <div className="row" key={lv} style={{ justifyContent: 'space-between' }}>
              <span>{hskLabel(lv)}</span>
              <span className={`chip ${unlocked ? 'chip-mint' : ''}`}>{status}</span>
            </div>
          )
        })}
      </section>
    </div>
  )
}
