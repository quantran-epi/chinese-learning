import { useEffect, useRef, useState } from 'react'
import HanziWriter from 'hanzi-writer'
import { loadHanziData } from '../engine/hanziData'
import { writerColors } from '../engine/theme'
import { useLearner } from '../state/LearnerContext'
import { hanChars } from './wordChars'

interface QuizState { start: number; attachedBoard: number }

/** Watch strokes or quiz any character of a word. */
export function WordWriting({ hanzi, pinyin, meaning }: { hanzi: string; pinyin?: string; meaning?: string }) {
  const { state, toast } = useLearner()
  const chars = hanChars(hanzi)
  const [charIndex, setCharIndex] = useState(0)
  const char = chars[charIndex] ?? chars[0]
  const [status, setStatus] = useState<'loading' | 'ready' | 'error'>('loading')
  const [feedback, setFeedback] = useState('')
  const [stroke, setStroke] = useState(0)
  // boardKey remounts the writer for a clean board; quiz survives remounts (theme change, watch → practice).
  const [boardKey, setBoardKey] = useState(0)
  const quiz = useRef<QuizState | null>(null)
  const total = useRef(0)
  const target = useRef<HTMLDivElement>(null)
  const writer = useRef<HanziWriter | null>(null)

  useEffect(() => {
    const node = target.current
    if (!char || !node) return
    let cancelled = false
    setStatus('loading')
    setFeedback('')
    setStroke(0)
    total.current = 0
    void loadHanziData(char).then((data) => {
      if (cancelled || !target.current) return
      total.current = data.strokes?.length ?? 0
      const w = HanziWriter.create(target.current, char, {
        width: 300, height: 300, padding: 12,
        showOutline: state.settings.handwritingHints, showCharacter: true,
        ...writerColors(),
        charDataLoader: () => data,
        showHintAfterMisses: state.settings.handwritingHints ? 2 : false
      })
      writer.current = w

      const active = quiz.current
      if (active && active.attachedBoard !== boardKey) {
        active.attachedBoard = boardKey
        w.hideCharacter({ duration: 0 })
        w.showOutline({ duration: 0 })
        w.quiz({
          quizStartStrokeNum: active.start,
          leniency: 1,
          showHintAfterMisses: state.settings.handwritingHints ? 2 : false,
          onCorrectStroke: (d) => {
            active.start = d.strokeNum + 1
            setFeedback(`Đúng nét ${d.strokeNum + 1}! Còn ${d.strokesRemaining} nét.`)
            setStroke(d.strokeNum + 1)
            if (d.strokesRemaining === 0) toast(`Hoàn thành ${char}!`)
          },
          onMistake: (d) => setFeedback(`Nét chưa đúng. Thử lại — lỗi trên nét ${d.strokeNum + 1}.`),
          onComplete: (d) => setFeedback(`Xong ${d.character}, ${d.totalMistakes} lỗi. Giỏi lắm!`)
        })
      }
      setStatus('ready')
    }).catch(() => { if (!cancelled) setStatus('error') })
    return () => {
      cancelled = true
      writer.current?.cancelQuiz()
      writer.current = null
      if (target.current) target.current.innerHTML = ''
    }
  }, [char, boardKey, state.settings.handwritingHints, state.settings.theme, toast])

  function rebuild() { setBoardKey((n) => n + 1) }

  function watch(n: number) {
    const w = writer.current
    if (!w || !total.current) return
    setStroke(n)
    if (quiz.current) { quiz.current = null; rebuild(); setFeedback('Bảng đã sạch. Bấm lại để xem nét.'); return }
    setFeedback(`Xem nét ${n + 1}/${total.current}`)
    w.hideCharacter({ duration: 0 })
    w.animateStroke(n, { onComplete: () => { w.highlightStroke(n); w.showCharacter({ duration: 0 }) } })
  }

  function watchAll() {
    const w = writer.current
    if (!w || !total.current) return
    if (quiz.current) { quiz.current = null; rebuild(); setFeedback('Bảng đã sạch. Bấm lại để xem cả chữ.'); return }
    setFeedback('Xem toàn bộ chữ theo thứ tự nét')
    w.hideCharacter({ duration: 0 })
    w.animateCharacter({ onComplete: () => setFeedback(`Xong ${total.current} nét. Giờ tự viết nhé.`) })
  }

  function practice() {
    if (!total.current) return
    // After the last stroke, restart from the first instead of passing an out-of-range index to HanziWriter.
    const start = stroke % total.current
    setFeedback(`Viết nét ${start + 1}/${total.current}. Chạm hoặc kéo trên bảng để viết.`)
    writer.current?.cancelQuiz()
    quiz.current = { start, attachedBoard: -1 }
    rebuild()
  }

  if (!chars.length) return null

  return (
    <div className="card-soft stack" style={{ alignItems: 'center' }}>
      {chars.length > 1 && <div className="row" style={{ justifyContent: 'center' }}>
        <span className="muted">Chọn chữ:</span>
        {chars.map((c, i) => <button key={`${c}-${i}`} className={`chip ${i === charIndex ? 'chip-mint' : ''}`}
          onClick={() => { setCharIndex(i); setStroke(0); quiz.current = null; rebuild() }}>{c}</button>)}
      </div>}
      <div className="cn" style={{ fontSize: '1.8rem', fontWeight: 700 }}>{char} <span className="word-pinyin" style={{ fontSize: '1rem' }}>
        {[chars.length === 1 ? pinyin : undefined, chars.length === 1 ? meaning : undefined].filter(Boolean).join(' · ')}
      </span></div>
      {status === 'loading' && <div className="muted">Đang tải dữ liệu nét…</div>}
      {status === 'error' && <div className="muted">Chữ này chưa có dữ liệu nét. Thử chữ khác.</div>}
      <div ref={target} className="write-board" style={{ display: status === 'ready' ? 'grid' : 'none' }}
        role="img" aria-label={`Bảng viết chữ ${char}. Xem nét rồi tự viết bằng chuột hoặc ngón tay.`} />
      {status === 'ready' && <>
        <div className="row" style={{ flexWrap: 'wrap', justifyContent: 'center' }}>
          <button className="btn btn-ghost" onClick={() => watch(stroke)}>Xem nét {stroke + 1}</button>
          <button className="btn btn-ghost" onClick={watchAll}>Xem cả chữ</button>
          <button className="btn" onClick={practice}>Tự viết nét {stroke + 1}</button>
        </div>
        <div className={`card-soft ${feedback ? '' : 'muted'}`} style={{ width: '100%', textAlign: 'center' }} role="status">
          {feedback || 'Xem nét trước, rồi tự viết. Nét đúng sẽ chuyển sang nét tiếp theo.'}
        </div>
      </>}
    </div>
  )
}
