import { useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { allGrammar, allLessons, allWords } from '../data/all'
import { useLearner } from '../state/LearnerContext'
import { speak } from '../engine/speech'
import { speedRates } from '../components/SpeedPicker'
import { StudyGuide } from '../components/StudyGuide'
import { Icon } from '../components/Icons'
import { LazyWordWriting } from '../components/LazyWordWriting'
import { hanChars } from '../components/wordChars'
import { hskLabel, type Word } from '../types'

function LessonWord({ word: w, play }: { word: Word; play: (hanzi: string) => void }) {
  const [writing, setWriting] = useState(false)
  return (
    <div className="stack" style={{ gap: 8 }}>
      <div className="card-soft row cert-word" style={{ justifyContent: 'space-between' }}>
        <div style={{ minWidth: 0 }}>
          <div className="cn" style={{ fontSize: '1.3rem' }}>{w.hanzi}</div>
          <div className="word-pinyin">{w.pinyin}</div>
          <div className="muted">{w.meaning}</div>
        </div>
        <div className="row" style={{ flexWrap: 'nowrap', gap: 6 }}>
          {hanChars(w.hanzi).length > 0 && <button className="btn btn-ghost" style={{ minHeight: 40, padding: '0 12px' }}
            aria-expanded={writing} aria-label={`Xem cách viết ${w.hanzi}`} onClick={() => setWriting(!writing)}>
            <Icon name="write" size={17} />
          </button>}
          <button className="btn btn-ghost" style={{ minHeight: 40, padding: '0 12px' }} aria-label={`Nghe ${w.hanzi}`}
            onClick={() => play(w.hanzi)}><Icon name="speak-out" size={17} /></button>
        </div>
      </div>
      {writing && hanChars(w.hanzi).length > 0 && <LazyWordWriting hanzi={w.hanzi} pinyin={w.pinyin} meaning={w.meaning} onClose={() => setWriting(false)} />}
    </div>
  )
}

export function LessonIntro() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { state, toast } = useLearner()
  const [open, setOpen] = useState(false)
  const lesson = allLessons.find((l) => l.id === id)
  const grammar = (lesson?.grammarIds ?? []).map((gid) => allGrammar.find((g) => g.id === gid)).filter((g) => !!g)
  const wordIds = [...new Set((lesson?.exercises ?? []).map((e) => e.wordId).filter((wid): wid is string => !!wid))]
  const words = wordIds.map((wid) => allWords.find((w) => w.id === wid)).filter((w) => !!w)
  const exerciseTypes = [...new Set((lesson?.exercises ?? []).map((e) => e.type))]
  const typeLabels: Record<string, string> = { choice: 'Chọn nghĩa', pinyin: 'Pinyin', translate: 'Dịch', arrange: 'Sắp xếp', listen: 'Nghe', grammar: 'Ngữ pháp' }

  if (!lesson) return (
    <div className="app"><div className="card stack">Không tìm thấy bài học này.<button className="btn btn-ghost btn-block" onClick={() => navigate('/')}>Về trang học</button></div></div>
  )

  const done = state.completedLessons.includes(lesson.id)
  const play = (hanzi: string) => {
    if (!state.settings.sound) { toast('Bật âm thanh để nghe mẫu'); return }
    if (!speak(hanzi, speedRates[state.settings.speechRate])) toast('Thiết bị này không hỗ trợ phát âm tiếng Trung')
  }

  return (
    <div className="app stack">
      <div className="row" style={{ justifyContent: 'space-between' }}>
        <button className="btn btn-ghost" onClick={() => navigate('/')} aria-label="Quay lại">← Quay lại</button>
        <span className="chip chip-mint">{hskLabel(lesson.hsk)}</span>
      </div>
      <header className="card stack">
        <div className="muted">Tổng quan bài học {done && '· Đã hoàn thành'}</div>
        <div className="h1">{lesson.title}</div>
        <div className="row" style={{ flexWrap: 'wrap' }}>
          <span className="chip">{words.length} từ vựng</span>
          <span className="chip">{lesson.exercises.length} câu</span>
          <span className="chip">{grammar.length} điểm ngữ pháp</span>
          <span className="chip">~{Math.max(3, Math.ceil(lesson.exercises.length * 0.5))} phút</span>
        </div>
        <div className="muted">Dạng bài: {exerciseTypes.map((t) => typeLabels[t] ?? t).join(' · ')}</div>
        <Link className="btn btn-block" to={`/lesson/${lesson.id}/practice`}>Bắt đầu làm bài</Link>
      </header>

      <section className="card stack">
        <button className="row" style={{ justifyContent: 'space-between', width: '100%', background: 'none', border: 0, padding: 0, textAlign: 'left' }}
          aria-expanded={open} onClick={() => setOpen(!open)}>
          <span className="h2">Từ vựng trong bài ({words.length})</span>
          <span className="muted">{open ? 'Ẩn ▲' : 'Xem ▼'}</span>
        </button>
        {open && <div className="stack">
          {words.map((w) => <LessonWord key={w.id} word={w} play={play} />)}
          <div className="muted">Nghe mẫu, xem cách viết rồi vào bài để tự nhớ nghĩa.</div>
        </div>}
      </section>

      <details className="card">
        <summary className="h2" style={{ cursor: 'pointer' }}>Ngữ pháp trong bài ({grammar.length})</summary>
        <div className="stack" style={{ marginTop: 12 }}>
          {grammar.map((g) => (
            <div className="card-soft stack" key={g!.id}>
              <strong>{g!.title}</strong>
              {g!.pattern && <div className="chip chip-mint" style={{ justifySelf: 'start' }}>{g!.pattern}</div>}
              <div className="muted">{g!.explanation}</div>
              {g!.examples.map((ex, i) => (
                <div className="card" key={i}>
                  <div className="cn" style={{ fontSize: '1.15rem' }}>{ex.hanzi}</div>
                  <div className="word-pinyin">{ex.pinyin}</div>
                  <div className="muted">{ex.meaning}</div>
                </div>
              ))}
            </div>
          ))}
        </div>
      </details>

      <details className="card">
        <summary className="h2" style={{ cursor: 'pointer' }}>Cách học hiệu quả</summary>
        <div style={{ marginTop: 12 }}><StudyGuide /></div>
      </details>

      <button className="btn btn-ghost btn-block" onClick={() => navigate('/')}>Về trang học</button>
    </div>
  )
}
