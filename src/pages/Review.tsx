import { useEffect, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { allWords as words } from '../data/all'
import { useLearner } from '../state/LearnerContext'
import { WordCard } from '../components/WordCard'
import { hskLabel, type HskLevel } from '../types'

const ratings = [
  { key: 'again' as const, label: 'Lại', hint: '1 ngày' },
  { key: 'hard' as const, label: 'Khó', hint: 'giữ nhịp' },
  { key: 'good' as const, label: 'Tốt', hint: 'dài hơn' },
  { key: 'easy' as const, label: 'Dễ', hint: 'dài nhất' }
]

export function Review() {
  const { state, rate, toast } = useLearner()
  const [params] = useSearchParams()
  const rawLevel = Number(params.get('level'))
  const scopedLevel = Number.isInteger(rawLevel) && rawLevel >= 1 && rawLevel <= 7 ? rawLevel as HskLevel : null
  const pool = scopedLevel ? words.filter((w) => w.hsk === scopedLevel) : words
  const dueWords = pool.filter((w) => !state.srs[w.id] || state.srs[w.id].due <= Date.now())
  const [queue, setQueue] = useState<string[]>(() => dueWords.map((w) => w.id))
  const [graded, setGraded] = useState(0)
  const [flip, setFlip] = useState(false)
  useEffect(() => {
    setQueue(dueWords.map((w) => w.id))
    setGraded(0)
    setFlip(false)
  }, [scopedLevel])
  const activeId = queue[graded]
  const word = words.find((w) => w.id === activeId)
  const total = queue.length || dueWords.length

  function grade(key: 'again' | 'hard' | 'good' | 'easy') {
    if (!word) return
    rate(word.id, key)
    toast('Đã xếp lịch ôn lại')
    setFlip(false)
    setGraded((g) => g + 1)
  }

  function restart() {
    setQueue(dueWords.map((w) => w.id))
    setGraded(0)
    setFlip(false)
  }

  return (
    <div className="app stack">
      <header><div className="muted">Ôn tập{scopedLevel ? ` · ${hskLabel(scopedLevel)}` : ''}</div><div className="h1">{total} từ trong phiên này</div></header>
      <div className="progress"><i style={{ width: `${total ? Math.min(100, (graded / total) * 100) : 0}%` }} /></div>
      {word ? <WordCard word={word} showAnswer={flip} onFlip={() => setFlip(!flip)} /> : (
        <div className="card-soft stack">
          <strong>Hết từ cần ôn</strong>
          <div className="muted">Quay lại khi đến hạn, hoặc học bài mới để thêm từ.</div>
          <button className="btn btn-ghost" onClick={restart}>Bắt đầu phiên mới</button>
        </div>
      )}
      {word && flip && (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 8 }}>
          {ratings.map((r) => (
            <button key={r.key} className="btn btn-ghost" style={{ padding: 0, flexDirection: 'column', minHeight: 64 }}
              onClick={() => grade(r.key)}>
              <span>{r.label}</span><small className="muted">{r.hint}</small>
            </button>
          ))}
        </div>
      )}
      <p className="muted">Lịch ôn dùng SM-2 rút gọn, lưu offline trên thiết bị.</p>
    </div>
  )
}
