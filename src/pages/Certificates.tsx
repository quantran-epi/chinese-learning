import { useState } from 'react'
import { Link } from 'react-router-dom'
import { allLessons } from '../data/all'
import { certificateProgress, certificates, officialTargets } from '../data/certificates'
import { useLearner } from '../state/LearnerContext'
import { hskLabel, hskLevels, type HskLevel } from '../types'

export function Certificates() {
  const { state } = useLearner()
  const [level, setLevel] = useState<HskLevel>(state.level ?? 1)
  const info = certificates.find((c) => c.level === level) ?? certificates[0]
  const lessons = allLessons.filter((l) => l.hsk === level)
  const progress = certificateProgress(level, state.completedLessons)
  const unlockedLevel = state.level ?? 1
  const target = officialTargets[level - 1]

  return (
    <div className="app stack">
      <header><div className="muted">Lộ trình chứng chỉ</div><div className="h1">Hành trình HSK 1-9</div></header>
      <div className="row" style={{ flexWrap: 'wrap' }}>
        {hskLevels.map((lv) => (
          <button key={lv} className={`chip ${level === lv ? 'chip-mint' : ''}`} onClick={() => setLevel(lv)}>{hskLabel(lv)}</button>
        ))}
      </div>

      <section className="card stack">
        <div className="row" style={{ justifyContent: 'space-between' }}>
          <div><div className="muted">Tổng quan</div><div className="h1">{info.name}</div></div>
          <span className="chip chip-butter">{progress.percent}% hoàn thành</span>
        </div>
        <p className="muted">{info.focus}</p>
        <div className="tool-grid">
          <div className="card-soft"><div className="h2">{info.newWords}</div><div className="muted">từ trong cấp này</div></div>
          <div className="card-soft"><div className="h2">{info.grammar}</div><div className="muted">điểm ngữ pháp</div></div>
          <div className="card-soft"><div className="h2">{target.toLocaleString()}</div><div className="muted">từ chuẩn cộng dồn</div></div>
          <div className="card-soft"><div className="h2">{info.lessons}</div><div className="muted">bài học</div></div>
        </div>
        <div className="row" style={{ flexWrap: 'wrap' }}>
          {info.skills.map((s) => <span className="chip" key={s}>{s}</span>)}
        </div>
        <div className="progress"><i style={{ width: `${progress.percent}%` }} /></div>
        <div className="muted">{progress.done}/{progress.total} bài · {info.words} từ đã tích lũy trong app · chuẩn HSK yêu cầu {target.toLocaleString()} từ cộng dồn.</div>
      </section>

      <section className="card stack">
        <div className="h2">Lộ trình từng tuần</div>
        <div className="muted">Hoàn thành bài trước để mở bài tiếp. Chọn cấp trong phần Cài đặt nếu muốn đổi lộ trình.</div>
        <ol className="stroke-list">
          {lessons.map((lesson, i) => {
            const done = state.completedLessons.includes(lesson.id)
            const previous = i === 0 ? undefined : lessons[i - 1]
            const unlocked = level <= unlockedLevel && (!previous || state.completedLessons.includes(previous.id))
            return (
              <li key={lesson.id}>
                {unlocked ? (
                  <Link className="stroke-step" to={`/lesson/${lesson.id}`}>
                    <span className={`stroke-num ${done ? 'done' : ''}`}>{done ? '✓' : i + 1}</span>
                    <span><strong>{lesson.title}</strong><small className="muted">{lesson.exercises.length} câu · {done ? 'Đã xong' : 'Bài kế tiếp'}</small></span>
                  </Link>
                ) : (
                  <span className="stroke-step" aria-disabled="true" style={{ opacity: .55 }}>
                    <span className="stroke-num">{i + 1}</span>
                    <span><strong>{lesson.title}</strong><small className="muted">{level > unlockedLevel ? 'Chưa mở cấp' : 'Hoàn thành bài trước'}</small></span>
                  </span>
                )}
              </li>
            )
          })}
        </ol>
      </section>
    </div>
  )
}
