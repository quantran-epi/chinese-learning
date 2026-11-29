import { hskLabel } from '../types'
import { useState } from 'react'
import { allWords as words } from '../data/all'
import { useLearner } from '../state/LearnerContext'
import { speak as say } from '../engine/speech'
import { SpeedPicker, speedRates } from '../components/SpeedPicker'
import { Icon } from '../components/Icons'

export function Listen() {
  const { state, setting, rate, toast } = useLearner()
  const level = state.level ?? 1
  const pool = words.filter((w) => w.hsk === level)
  const sample = pool.length ? pool.slice(0, 12) : words.filter((w) => w.hsk <= 2).slice(0, 12)
  const [index, setIndex] = useState(0)
  const [show, setShow] = useState(false)
  const [picked, setPicked] = useState<string | null>(null)
  const word = sample[index % sample.length]
  const eligible = words.filter((w) => w.hsk === word.hsk && w.id !== word.id && w.meaning !== word.meaning)
  const start = (index * 7) % Math.max(1, eligible.length - 1)
  const others = [...eligible.slice(start), ...eligible.slice(0, start)].slice(0, 2)

  function speak() {
    if (!state.settings.sound) { toast('Bật âm thanh để nghe mẫu'); return }
    if (!say(word.hanzi, speedRates[state.settings.speechRate])) { toast('Thiết bị này không hỗ trợ phát âm tiếng Trung'); return }
  }

  return (
    <div className="app stack">
      <header><div className="muted">Luyện nghe</div><div className="h1">Nghe rồi chọn nghĩa</div></header>
      <section className="card stack">
        <div className="row" style={{ justifyContent: 'space-between' }}>
          <span className="chip chip-mint">{hskLabel(word.hsk)}</span>
          <span className="muted">{index + 1}/{sample.length}</span>
        </div>
        <SpeedPicker />
        <button className="btn" onClick={speak}><Icon name="speak-out" size={18} /> Phát âm</button>
        <button className="btn btn-ghost" onClick={() => setShow(!show)}>{show ? 'Ẩn' : 'Hiện'} gợi ý</button>
        {show && <div className="card-soft"><div className="word-pinyin">{word.pinyin}</div>{picked && <div className="cn">{word.hanzi}</div>}</div>}
        <div className="stack">
          {[word.meaning, ...others.map((w) => w.meaning)].sort().map((m) => (
            <button key={m} className={`answer ${picked ? (m === word.meaning ? 'correct' : m === picked ? 'wrong' : '') : ''}`}
              onClick={() => { if (!picked) setPicked(m) }}>{m}</button>
          ))}
        </div>
        {picked && <div className="card-soft">
          <strong>{picked === word.meaning ? 'Đúng rồi!' : 'Chưa đúng — thử chọn lại'}</strong>
          {picked !== word.meaning && <button className="btn btn-ghost btn-block" onClick={() => setPicked(null)}>Chọn lại</button>}
        </div>}
        {picked && <button className="btn btn-block" onClick={() => { rate(word.id, picked === word.meaning ? 'good' : 'again'); setPicked(null); setShow(false); setIndex((index + 1) % sample.length) }}>Câu tiếp</button>}
        {state.settings.sound === false && <div className="muted">Âm thanh đang tắt. Bật trong phần Tôi.</div>}
        <button className="btn btn-ghost" onClick={() => setting('sound', !state.settings.sound)}>Âm thanh: {state.settings.sound ? 'bật' : 'tắt'}</button>
      </section>
    </div>
  )
}
