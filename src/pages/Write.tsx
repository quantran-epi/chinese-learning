import { useEffect, useRef, useState } from 'react'
import HanziWriter from 'hanzi-writer'
import ni from 'hanzi-writer-data/你.json'
import hao from 'hanzi-writer-data/好.json'
import wo from 'hanzi-writer-data/我.json'
import xue from 'hanzi-writer-data/学.json'
import { strokeLessons } from '../data/hanzi'
import { useLearner } from '../state/LearnerContext'
import { writerColors } from '../engine/theme'

const charData: Record<string, typeof ni> = { 你: ni, 好: hao, 我: wo, 学: xue }

export function Write() {
  const { state, toast } = useLearner()
  const [index, setIndex] = useState(0)
  const [stroke, setStroke] = useState(0)
  const [mode, setMode] = useState<'watch' | 'practice'>('watch')
  const [feedback, setFeedback] = useState<string>('')
  const target = useRef<HTMLDivElement>(null)
  const writer = useRef<HanziWriter | null>(null)
  const item = strokeLessons[index] ?? strokeLessons[0]

  useEffect(() => {
    if (!target.current || !charData[item.char]) return
    const w = HanziWriter.create(target.current, item.char, {
      width: 300, height: 300, padding: 12,
      showOutline: state.settings.handwritingHints, showCharacter: true,
      ...writerColors(),
      charDataLoader: (char, done, err) => {
        const data = charData[char]
        if (data) done(data)
        else err?.(new Error(`Không có dữ liệu nét cho ${char}`))
      }
    })
    writer.current = w
    const node = target.current
    return () => { w.cancelQuiz(); writer.current = null; if (node) node.innerHTML = '' }
  }, [item.char, state.settings.handwritingHints, state.settings.theme])

  function watch(n = stroke) {
    const w = writer.current
    if (!w) return
    setMode('watch')
    setStroke(n)
    setFeedback(`Xem nét ${n + 1}/${item.strokes.length}: ${item.strokes[n].hint}`)
    w.hideCharacter({ duration: 0 })
    w.showOutline({ duration: 0 })
    w.animateStroke(n, {
      onComplete: () => { w.highlightStroke(n); w.showCharacter({ duration: 0 }) }
    })
  }

  function watchAll() {
    const w = writer.current
    if (!w) return
    setMode('watch')
    setFeedback('Xem toàn bộ chữ theo thứ tự nét')
    w.hideCharacter({ duration: 0 })
    w.animateCharacter({ onComplete: () => setFeedback(`Xong ${item.strokes.length} nét. Giờ tự viết nhé.`) })
  }

  function practice() {
    const w = writer.current
    if (!w) return
    // Rebuilt instance: watching a stroke leaves drawn strokes behind; reset so quiz starts on a clean board.
    w.cancelQuiz()
    const node = target.current
    if (!node) return
    node.innerHTML = ''
    const fresh = HanziWriter.create(node, item.char, {
      width: 300, height: 300, padding: 12,
      showOutline: state.settings.handwritingHints, showCharacter: false,
      ...writerColors(),
      charDataLoader: (char, done, err) => {
        const data = charData[char]
        if (data) done(data)
        else err?.(new Error(`Không có dữ liệu nét cho ${char}`))
      }
    })
    writer.current = fresh
    setMode('practice')
    setFeedback(`Viết nét ${stroke + 1}: ${item.strokes[stroke].hint}`)
    fresh.hideCharacter({ duration: 0 })
    fresh.showOutline({ duration: 0 })
    fresh.quiz({
      quizStartStrokeNum: stroke,
      leniency: 1,
      showHintAfterMisses: state.settings.handwritingHints ? 2 : 999,
      onCorrectStroke: (d) => {
        setFeedback(`Đúng nét ${d.strokeNum + 1}! Còn ${d.strokesRemaining} nét.`)
        if (d.strokesRemaining === 0) {
          toast(`Hoàn thành ${item.char}!`)
          setStroke(0)
        } else setStroke(d.strokeNum + 1)
      },
      onMistake: (d) => setFeedback(`Nét chưa đúng. Thử lại — lỗi trên nét ${d.strokeNum + 1}.`),
      onComplete: (d) => setFeedback(`Xong ${d.character}, ${d.totalMistakes} lỗi. Giỏi lắm!`)
    })
  }

  function nextChar() {
    setStroke(0); setFeedback('')
    setIndex((index + 1) % strokeLessons.length)
  }

  return (
    <div className="app stack">
      <header className="row" style={{ justifyContent: 'space-between' }}>
        <div><div className="muted">Học viết chữ · HSK1</div><div className="h1">Thứ tự nét</div></div>
        <span className="chip chip-mint">{index + 1}/{strokeLessons.length} chữ</span>
      </header>
      <div className="write-grid">
        <section className="card stack" style={{ alignItems: 'center' }}>
          <div className="cn" style={{ fontSize: '2rem', fontWeight: 700 }}>{item.char} <span className="word-pinyin" style={{ fontSize: '1rem' }}>{item.pinyin} · {item.meaning}</span></div>
          <div ref={target} className="write-board" role="img" aria-label={`Bảng viết chữ ${item.char}. Xem nét rồi tự viết bằng chuột hoặc ngón tay.`} />
          <div className="row" style={{ flexWrap: 'wrap', justifyContent: 'center' }}>
            <button className="btn btn-ghost" onClick={() => watch()}>Xem nét {stroke + 1}</button>
            <button className="btn btn-ghost" onClick={watchAll}>Xem cả chữ</button>
            <button className="btn" onClick={practice}>Tự viết nét {stroke + 1}</button>
          </div>
          <div className={`card-soft ${feedback ? '' : 'muted'}`} style={{ width: '100%', textAlign: 'center' }} role="status">
            {feedback || 'Chạm “Xem nét 1” để thấy nét đầu tiên, rồi tự viết.'}
          </div>
        </section>
        <section className="card stack">
          <div className="h2">Các nét theo thứ tự</div>
          <p className="muted">Mỗi nét có số thứ tự. Viết nét trước rồi mới đến nét sau. Chạm một nét để xem lại cách viết.</p>
          <ol className="stroke-list">
            {item.strokes.map((s, i) => (
              <li key={i}>
                <button className={`stroke-step ${i === stroke ? 'current' : ''} ${i < stroke ? 'done' : ''}`} onClick={() => watch(i)}>
                  <span className="stroke-num">{i + 1}</span>
                  <span><strong>{s.hint}</strong><small className="muted">{s.detail}</small></span>
                </button>
              </li>
            ))}
          </ol>
          <div className="row">
            <button className="btn btn-ghost" disabled={stroke === 0} onClick={() => setStroke(stroke - 1)}>Nét trước</button>
            <button className="btn btn-ghost" disabled={stroke >= item.strokes.length - 1} onClick={() => setStroke(stroke + 1)}>Nét sau</button>
            <button className="btn" onClick={nextChar}>Chữ khác</button>
          </div>
          {mode === 'practice' && <div className="muted">Mẹo: nếu bút đi sai hướng, app hiện gợi ý sau 2 lần thử.</div>}
        </section>
      </div>
    </div>
  )
}
