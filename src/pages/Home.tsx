import { Link } from 'react-router-dom'
import { Mascot } from '../components/Mascot'
import { useLearner } from '../state/LearnerContext'
import { currentStreak } from '../engine/store'
import { allLessons as lessons } from '../data/all'

export function Home() {
  const { state } = useLearner()
  const due = Object.values(state.srs).filter((c) => c.due <= Date.now()).length
  const target = state.level ?? 1
  const next = lessons.find((l) => l.hsk === target && !state.completedLessons.includes(l.id))
    ?? lessons.find((l) => l.hsk <= target && !state.completedLessons.includes(l.id))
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
          <div><div className="muted">Bài tiếp theo</div><div className="h2">{next.title}</div><div className="muted">HSK {next.hsk} · {next.exercises.length} câu · ~5 phút</div></div>
          <span className="chip">HSK {next.hsk}</span>
        </div>
        <Link className="btn btn-block" to={`/lesson/${next.id}`}>Học bài này</Link>
      </section>
      <div className="tool-grid">
        <Link className="card tool" to="/review">↻ <strong>Ôn từ</strong><small>{due} từ đến hạn</small></Link>
        <Link className="card tool" to="/write">✎ <strong>Viết chữ</strong><small>Thứ tự nét</small></Link>
        <Link className="card tool" to="/listen">♪ <strong>Nghe</strong><small>Chọn nghĩa</small></Link>
        <Link className="card tool" to="/speak">◉ <strong>Nói</strong><small>Nhắc lại</small></Link>
        <Link className="card tool" to="/dictionary">⌕ <strong>Tra từ</strong><small>2032 từ</small></Link>
        <Link className="card tool" to="/progress">▥ <strong>Tiến độ</strong><small>Thống kê</small></Link>
      </div>
      <section className="card stack">
        <div className="h2">Lộ trình HSK</div>
        {([1, 2, 3, 4] as const).map((lv) => {
          const completed = state.completedLessons.filter((id) => lessons.some((l) => l.id === id && l.hsk === lv)).length
          const unlocked = lv <= (state.level ?? 1) || completed > 0
          const status = completed > 0 ? `Xong ${completed} bài` : unlocked ? 'Đang học' : 'Chưa mở'
          return (
            <div className="row" key={lv} style={{ justifyContent: 'space-between' }}>
              <span>HSK {lv}</span>
              <span className={`chip ${unlocked ? 'chip-mint' : ''}`}>{status}</span>
            </div>
          )
        })}
      </section>
    </div>
  )
}
