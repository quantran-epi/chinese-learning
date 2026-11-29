import { lazy, Suspense, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { allGrammar, allLessons, allWords } from '../data/all'
import { certificateProgress, certificates, officialTargets } from '../data/certificates'
import { useLearner } from '../state/LearnerContext'
import { speak } from '../engine/speech'
import { speedRates } from '../components/SpeedPicker'
import { Icon } from '../components/Icons'
import { hskLabel, hskLevels, type HskLevel } from '../types'

const HanziPractice = lazy(() => import('../components/HanziPractice').then((m) => ({ default: m.HanziPractice })))
const PAGE_SIZE = 20
const normalize = (s: string) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase()
type WordFilter = 'all' | 'saved' | 'new'

export function Certificates() {
  const { state, saveWord, toast } = useLearner()
  const [level, setLevel] = useState<HskLevel>(state.level ?? 1)
  const [query, setQuery] = useState('')
  const [filter, setFilter] = useState<WordFilter>('all')
  const [limit, setLimit] = useState(PAGE_SIZE)
  const [grammarLimit, setGrammarLimit] = useState(10)
  const [writingWordId, setWritingWordId] = useState<string | null>(null)
  const [writingCharIndex, setWritingCharIndex] = useState(0)
  const info = certificates.find((c) => c.level === level) ?? certificates[0]
  const lessons = allLessons.filter((l) => l.hsk === level)
  const progress = certificateProgress(level, state.completedLessons)
  const target = officialTargets[level - 1]
  const levelWords = useMemo(() => allWords.filter((w) => w.hsk === level), [level])
  const levelGrammar = useMemo(() => allGrammar.filter((g) => g.hsk === level), [level])
  const filteredWords = useMemo(() => {
    const needle = normalize(query.trim())
    return levelWords.filter((w) => {
      if (filter === 'saved' && !state.savedWords.includes(w.id)) return false
      if (filter === 'new' && state.srs[w.id]) return false
      return !needle || w.hanzi.includes(query.trim()) || normalize(w.pinyin).includes(needle) || normalize(w.meaning).includes(needle)
    })
  }, [levelWords, query, filter, state.savedWords, state.srs])
  const shownWords = filteredWords.slice(0, limit)
  const learnedCount = levelWords.filter((w) => !!state.srs[w.id]).length

  function chooseLevel(lv: HskLevel) {
    setLevel(lv)
    setQuery('')
    setFilter('all')
    setLimit(PAGE_SIZE)
    setGrammarLimit(10)
    setWritingWordId(null)
  }

  return (
    <div className="app stack">
      <header><div className="muted">Lộ trình chứng chỉ</div><div className="h1">Hành trình HSK 1-9</div></header>
      <div className="row" style={{ flexWrap: 'wrap' }}>
        {hskLevels.map((lv) => (
          <button key={lv} className={`chip ${level === lv ? 'chip-mint' : ''}`} onClick={() => chooseLevel(lv)}>{hskLabel(lv)}</button>
        ))}
      </div>

      <section className="card stack">
        <div className="row" style={{ justifyContent: 'space-between' }}>
          <div><div className="muted">Tổng quan</div><div className="h1">{info.name}</div></div>
          <span className="chip chip-butter">{progress.percent}% hoàn thành</span>
        </div>
        <p className="muted">{info.focus}</p>
        {level === 7 && <p className="muted">HSK 7-9 được hiển thị chung vì nguồn dữ liệu gộp từ vựng ba cấp; đề thi HSK7, HSK8, HSK9 vẫn là các bài thi riêng.</p>}
        <div className="tool-grid cert-stats">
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
        <div className="muted">Cứ học bài bạn muốn. Thứ tự chỉ là gợi ý để bạn đi từ dễ đến khó.</div>
        <ol className="stroke-list">
          {lessons.map((lesson, i) => {
            const done = state.completedLessons.includes(lesson.id)
            const suggested = !done && lessons.slice(0, i).every((l) => state.completedLessons.includes(l.id))
            return (
              <li key={lesson.id}>
                <Link className="stroke-step" to={`/lesson/${lesson.id}`}>
                  <span className={`stroke-num ${done ? 'done' : ''}`}>{done ? '✓' : i + 1}</span>
                  <span><strong>{lesson.title}</strong><small className="muted">{lesson.exercises.length} câu · {done ? 'Đã xong' : suggested ? 'Gợi ý tiếp theo' : 'Chưa học'}</small></span>
                </Link>
              </li>
            )
          })}
        </ol>
      </section>

      <section className="card stack">
        <div className="row" style={{ justifyContent: 'space-between' }}>
          <div><div className="h2">Từ vựng {hskLabel(level)}</div><div className="muted">{levelWords.length} từ · {learnedCount} đã ôn · {info.newWords} từ mới so với cấp trước</div></div>
          <Link className="btn btn-ghost" to={`/review?level=${level}`}>Ôn cấp này</Link>
        </div>
        <input className="card" style={{ width: '100%', minHeight: 48 }} placeholder="Tìm chữ, pinyin hoặc nghĩa…"
          value={query} onChange={(e) => { setQuery(e.target.value); setLimit(PAGE_SIZE) }} aria-label="Tìm từ trong chứng chỉ" />
        <div className="row" style={{ flexWrap: 'wrap' }}>
          {([['all', 'Tất cả'], ['new', 'Chưa ôn'], ['saved', 'Đã lưu']] as const).map(([key, label]) => (
            <button key={key} className={`chip ${filter === key ? 'chip-mint' : ''}`}
              onClick={() => { setFilter(key); setLimit(PAGE_SIZE) }}>{label}</button>
          ))}
          <span className="muted">{filteredWords.length} kết quả</span>
        </div>
        {shownWords.length ? (
          <div className="stack">
            {shownWords.map((w) => {
              const saved = state.savedWords.includes(w.id)
              const chars = Array.from(w.hanzi).filter((c) => /\p{Script=Han}/u.test(c))
              const writing = writingWordId === w.id
              return (
                <div className="stack" key={w.id} style={{ gap: 8 }}>
                  <div className="card-soft row cert-word" style={{ justifyContent: 'space-between' }}>
                    <div style={{ minWidth: 0 }}>
                      <div className="cn" style={{ fontSize: '1.35rem' }}>{w.hanzi}</div>
                      <div className="word-pinyin">{w.pinyin}</div>
                      <div>{w.meaning}</div>
                      {state.srs[w.id] && <small className="muted">Đã ôn · {state.srs[w.id].reps} lần</small>}
                    </div>
                    <div className="row" style={{ flex: 'none', flexWrap: 'wrap', justifyContent: 'flex-end' }}>
                      {chars.length > 0 && <button className="btn btn-ghost" style={{ minHeight: 40, padding: '0 12px' }}
                        aria-expanded={writing} aria-label={`Xem cách viết ${w.hanzi}`}
                        onClick={() => { setWritingWordId(writing ? null : w.id); setWritingCharIndex(0) }}>
                        <Icon name="write" size={17} /> Viết
                      </button>}
                      <button className="btn btn-ghost" style={{ minHeight: 40, padding: '0 12px' }}
                        aria-label={saved ? `Bỏ lưu ${w.hanzi}` : `Lưu ${w.hanzi}`}
                        onClick={() => { saveWord(w.id); toast(saved ? 'Đã bỏ khỏi danh sách lưu' : 'Đã lưu từ') }}>
                        <Icon name="star" size={17} />
                      </button>
                      <button className="btn btn-ghost" style={{ minHeight: 40, padding: '0 12px' }}
                        aria-label={`Nghe ${w.hanzi}`}
                        onClick={() => { if (state.settings.sound) speak(w.hanzi, speedRates[state.settings.speechRate]); else toast('Bật âm thanh để nghe mẫu') }}>
                        <Icon name="speak-out" size={17} />
                      </button>
                    </div>
                  </div>
                  {writing && chars.length > 0 && (
                    <div className="stack" style={{ gap: 8 }}>
                      {chars.length > 1 && <div className="row" style={{ flexWrap: 'wrap' }}>
                        <span className="muted">Chọn chữ:</span>
                        {chars.map((c, i) => <button key={i} className={`chip ${i === writingCharIndex ? 'chip-mint' : ''}`}
                          onClick={() => setWritingCharIndex(i)}>{c}</button>)}
                      </div>}
                      <Suspense fallback={<div className="card-soft muted">Đang mở bảng viết…</div>}>
                        <HanziPractice char={chars[writingCharIndex] ?? chars[0]} pinyin={chars.length === 1 ? w.pinyin : undefined} meaning={chars.length === 1 ? w.meaning : undefined} />
                      </Suspense>
                    </div>
                  )}
                </div>
              )
            })}
          </div>
        ) : <div className="card-soft muted">Không có từ nào khớp. Thử đổi bộ lọc hoặc tìm kiếm khác.</div>}
        {filteredWords.length > limit && (
          <button className="btn btn-ghost btn-block" onClick={() => setLimit((n) => n + PAGE_SIZE)}>
            Xem thêm {Math.min(PAGE_SIZE, filteredWords.length - limit)} từ
          </button>
        )}
      </section>

      <section className="card stack">
        <div><div className="h2">Ngữ pháp {hskLabel(level)}</div><div className="muted">{levelGrammar.length} điểm ngữ pháp · xem công thức và mở bài học để luyện tập</div></div>
        <div className="stack">
          {levelGrammar.slice(0, grammarLimit).map((g) => (
            <details className="card-soft" key={g.id}>
              <summary style={{ cursor: 'pointer', fontWeight: 800 }}>{g.title}</summary>
              <div className="stack" style={{ marginTop: 10 }}>
                {g.pattern && <div className="chip chip-mint" style={{ justifySelf: 'start' }}>{g.pattern}</div>}
                <div>{g.explanation}</div>
                {g.examples.map((ex, i) => (
                  <div className="card" key={i}>
                    <div className="cn" style={{ fontSize: '1.1rem' }}>{ex.hanzi}</div>
                    <div className="word-pinyin">{ex.pinyin}</div>
                    <div className="muted">{ex.meaning}</div>
                  </div>
                ))}
                {!g.examples.length && <div className="muted">Xem công thức và giải thích ở trên; mở bài học để luyện tập.</div>}
              </div>
            </details>
          ))}
        </div>
        {levelGrammar.length > grammarLimit && (
          <button className="btn btn-ghost btn-block" onClick={() => setGrammarLimit((n) => n + 10)}>
            Xem thêm {Math.min(10, levelGrammar.length - grammarLimit)} điểm ngữ pháp
          </button>
        )}
      </section>
    </div>
  )
}
