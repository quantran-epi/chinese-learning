import { useEffect, useRef, useState } from 'react'
import HanziWriter, { type CharacterJson } from 'hanzi-writer'
import { loadHanziData } from '../engine/hanziData'
import { writerColors } from '../engine/theme'
import { useLearner } from '../state/LearnerContext'

export function HanziPractice({ char, pinyin, meaning }: { char: string; pinyin?: string; meaning?: string }) {
  const { state, toast } = useLearner()
  const [status, setStatus] = useState<'loading' | 'ready' | 'error'>('loading')
  const [feedback, setFeedback] = useState('')
  const [stroke, setStroke] = useState(0)
  const total = useRef(0)
  const nextStroke = () => Math.min(stroke, Math.max(0, total.current - 1))
  const target = useRef<HTMLDivElement>(null)
  const writer = useRef<HanziWriter | null>(null)
  const charData = useRef<CharacterJson | null>(null)

  useEffect(() => {
    const node = target.current
    if (!node) return
    let cancelled = false
    setStatus('loading')
    setFeedback('')
    setStroke(0)
    void loadHanziData(char).then((data) => {
      if (cancelled) return
      charData.current = data
      total.current = data.strokes?.length ?? 0
      const w = HanziWriter.create(node, char, {
        width: 300, height: 300, padding: 12,
        showOutline: state.settings.handwritingHints, showCharacter: true,
        ...writerColors(),
        charDataLoader: () => data,
        showHintAfterMisses: state.settings.handwritingHints ? 2 : false
      })
      writer.current = w
      setStatus('ready')
    }).catch(() => { if (!cancelled) setStatus('error') })
    return () => {
      cancelled = true
      writer.current?.cancelQuiz()
      writer.current = null
      node.innerHTML = ''
    }
  }, [char, state.settings.handwritingHints, state.settings.theme])

  function watch(n: number) {
    const w = writer.current
    if (!w || !total.current) return
    setStroke(n)
    setFeedback(`Xem nét ${n + 1}/${total.current}`)
    w.hideCharacter({ duration: 0 })
    w.animateStroke(n, { onComplete: () => { w.highlightStroke(n); w.showCharacter({ duration: 0 }) } })
  }

  function watchAll() {
    const w = writer.current
    if (!w) return
    setFeedback('Xem toàn bộ chữ theo thứ tự nét')
    w.hideCharacter({ duration: 0 })
    w.animateCharacter({ onComplete: () => setFeedback(`Xong ${total.current} nét. Giờ tự viết nhé.`) })
  }

  function practice() {
    const w = writer.current
    if (!w) return
    const start = nextStroke()
    setFeedback(`Viết nét ${start + 1}/${total.current}. Chạm hoặc kéo trên bảng để viết.`)
    w.cancelQuiz()
    const node = target.current
    if (!node) return
    node.innerHTML = ''
    const fresh = HanziWriter.create(node, char, {
      width: 300, height: 300, padding: 12,
      showOutline: state.settings.handwritingHints, showCharacter: false,
      ...writerColors(),
      charDataLoader: (_char, done, err) => { if (charData.current) done(charData.current); else err?.(new Error('No stroke data')) }
    })
    writer.current = fresh
    fresh.hideCharacter({ duration: 0 })
    fresh.showOutline({ duration: 0 })
    fresh.quiz({
      quizStartStrokeNum: start,
      leniency: 1,
      showHintAfterMisses: state.settings.handwritingHints ? 2 : false,
      onCorrectStroke: (d) => {
        setFeedback(`Đúng nét ${d.strokeNum + 1}! Còn ${d.strokesRemaining} nét.`)
        setStroke(d.strokeNum + 1)
        if (d.strokesRemaining === 0) toast(`Hoàn thành ${char}!`)
      },
      onMistake: (d) => setFeedback(`Nét chưa đúng. Thử lại — lỗi trên nét ${d.strokeNum + 1}.`),
      onComplete: (d) => setFeedback(`Xong ${d.character}, ${d.totalMistakes} lỗi. Giỏi lắm!`)
    })
  }

  return (
    <div className="card-soft stack" style={{ alignItems: 'center' }}>
      <div className="cn" style={{ fontSize: '1.8rem', fontWeight: 700 }}>{char} <span className="word-pinyin" style={{ fontSize: '1rem' }}>{[pinyin, meaning].filter(Boolean).join(' · ')}</span></div>
      {status === 'loading' && <div className="muted">Đang tải dữ liệu nét…</div>}
      {status === 'error' && <div className="muted">Chữ này chưa có dữ liệu nét. Thử chữ khác.</div>}
      <div ref={target} className="write-board" role="img" aria-label={`Bảng viết chữ ${char}. Xem nét rồi tự viết bằng chuột hoặc ngón tay.`} />
      {status === 'ready' && <>
        <div className="row" style={{ flexWrap: 'wrap', justifyContent: 'center' }}>
          <button className="btn btn-ghost" onClick={() => watch(nextStroke())}>Xem nét {nextStroke() + 1}</button>
          <button className="btn btn-ghost" onClick={watchAll}>Xem cả chữ</button>
          <button className="btn" onClick={practice}>Tự viết nét {nextStroke() + 1}</button>
        </div>
        <div className={`card-soft ${feedback ? '' : 'muted'}`} style={{ width: '100%', textAlign: 'center' }} role="status">
          {feedback || 'Xem nét trước, rồi tự viết. Nét đúng sẽ chuyển sang nét tiếp theo.'}
        </div>
      </>}
    </div>
  )
}
