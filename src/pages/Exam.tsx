import { useEffect, useMemo, useState } from 'react'
import { allWords as words } from '../data/all'
import { useLearner } from '../state/LearnerContext'
import { hskLabel } from '../types'

function uniqueMeanings(pool: string[], answer: string, offset: number, count: number): string[] {
  const picked: string[] = []
  for (let k = 0; k < pool.length && picked.length < count; k++) {
    const item = pool[(offset + k) % pool.length]
    const a = item.toLowerCase(); const b = answer.toLowerCase()
    const overlap = a === b || a.includes(b) || b.includes(a) || picked.some((p) => p.toLowerCase().includes(a) || a.includes(p.toLowerCase()))
    if (!overlap) picked.push(item)
  }
  return picked
}

export function Exam() {
  const { state, toast } = useLearner()
  const level = state.level ?? 1
  const [retry, setRetry] = useState(0)
  const questions = useMemo(() => {
    const pool = words.filter((w) => w.hsk === level)
    const counts = new Map<string, number>()
    for (const w of pool) counts.set(w.meaning, (counts.get(w.meaning) ?? 0) + 1)
    const meanings = [...counts.entries()].filter(([, n]) => n === 1).map(([m]) => m)
    return Array.from({ length: Math.min(10, meanings.length) }, (_, i) => {
      const meaning = meanings[(i * 7 + retry * 11) % meanings.length]
      const w = pool.find((x) => x.meaning === meaning)!
      const others = uniqueMeanings(meanings, meaning, i * 11 + retry, 3)
      return { word: w, options: [meaning, ...others].sort() }
    })
  }, [level, retry])
  const [index, setIndex] = useState(0)
  const [picked, setPicked] = useState<string | null>(null)
  const [score, setScore] = useState(0)
  const [left, setLeft] = useState(120)
  const [done, setDone] = useState(false)
  const [timedOut, setTimedOut] = useState(false)
  const q = questions[index]

  useEffect(() => {
    if (done || timedOut) return
    const timer = setInterval(() => setLeft((s) => { if (s <= 1) { setTimedOut(true); return 0 } return s - 1 }), 1000)
    return () => clearInterval(timer)
  }, [done, timedOut])

  function choose(option: string) {
    if (picked || timedOut) return
    setPicked(option)
    if (option === q.word.meaning) setScore((s) => s + 1)
  }
  function next() {
    if (index + 1 >= questions.length) { setDone(true); return }
    setIndex(index + 1); setPicked(null)
  }

  return (
    <div className="app stack">
      <header className="row" style={{ justifyContent: 'space-between' }}>
        <div><div className="muted">Thi thử</div><div className="h1">{hskLabel(level)} · 10 câu</div></div>
        <span className="chip chip-butter">{Math.floor(left / 60)}:{String(left % 60).padStart(2, '0')}</span>
      </header>
      {done ? (
        <section className="card stack" style={{ textAlign: 'center' }}>
          <div className="h2">Kết thúc</div>
          <div className="word-hanzi">{score}/{questions.length}</div>
          <div className="muted">Đây là bản luyện từ vựng, chưa thay thế đề thi HSK chính thức.</div>
          <button className="btn btn-block" onClick={() => { setIndex(0); setScore(0); setPicked(null); setLeft(120); setDone(false); setTimedOut(false); setRetry((n) => n + 1); toast('Bắt đầu lại') }}>Thử lại</button>
        </section>
      ) : (
        <section className="card stack">
          <div className="progress"><i style={{ width: `${((index + (picked ? 1 : 0)) / questions.length) * 100}%` }} /></div>
          <div className="cn" style={{ fontSize: '2rem' }}>{q.word.hanzi}</div>
          <div className="word-pinyin">{q.word.pinyin}</div>
          <div className="stack">{q.options.map((o) => (
            <button key={o} disabled={timedOut} className={`answer ${picked ? (o === q.word.meaning ? 'correct' : o === picked ? 'wrong' : '') : ''}`} onClick={() => choose(o)}>{o}</button>
          ))}</div>
          {picked && !timedOut && <button className="btn btn-block" onClick={next}>{index + 1 === questions.length ? 'Xem kết quả' : 'Câu tiếp'}</button>}
        </section>
      )}
      {timedOut && !done && <button className="btn btn-block" onClick={() => setDone(true)}>Hết giờ · Xem kết quả</button>}
    </div>
  )
}
