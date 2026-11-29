import { hskLabel } from '../types'
import { useState } from 'react'
import { allWords as words } from '../data/all'
import { useLearner } from '../state/LearnerContext'
import { speak } from '../engine/speech'
import { SpeedPicker, speedRates } from '../components/SpeedPicker'

const sample = words.filter((w) => w.hsk <= 2).slice(10, 22)
type Recognition = { lang: string; interimResults: boolean; onresult: (e: { results: ArrayLike<ArrayLike<{ transcript: string }>> }) => void; onend: () => void; onerror: () => void; start: () => void }

function strip(s: string) { return s.toLowerCase().replace(/[\s.,!?。！？]/g, '') }

export function Speak() {
  const { state, rate, toast } = useLearner()
  const [index, setIndex] = useState(0)
  const [heard, setHeard] = useState('')
  const [active, setActive] = useState(false)
  const word = sample[index % sample.length]

  function listen() {
    const Speech = (window as unknown as { SpeechRecognition?: new () => Recognition; webkitSpeechRecognition?: new () => Recognition }).SpeechRecognition
      ?? (window as unknown as { webkitSpeechRecognition?: new () => Recognition }).webkitSpeechRecognition
    if (!Speech) { toast('Trình duyệt không hỗ trợ nhận giọng nói. Thử Chrome trên điện thoại.'); return }
    const rec = new Speech()
    rec.lang = 'zh-CN'; rec.interimResults = false
    rec.onresult = (e) => { setHeard(e.results[0][0].transcript); setActive(false) }
    rec.onend = () => setActive(false)
    rec.onerror = () => { setActive(false); toast('Không nghe rõ. Thử lại ở nơi yên tĩnh.') }
    rec.start(); setActive(true); setHeard('')
  }

  const match = heard && strip(heard) === strip(word.hanzi)

  return (
    <div className="app stack">
      <header><div className="muted">Luyện nói</div><div className="h1">Nhắc lại và so sánh</div></header>
      <section className="card stack" style={{ textAlign: 'center' }}>
        <div className="chip chip-butter">{hskLabel(word.hsk)}</div>
        <div className="word-hanzi cn">{word.hanzi}</div>
        <div className="word-pinyin">{word.pinyin}</div>
        <div>{word.meaning}</div>
        <SpeedPicker />
        <button className="btn" onClick={listen} disabled={active}>{active ? 'Đang nghe…' : '🎤 Nói nào'}</button>
        {heard && <div className="card-soft">
          <div className="muted">Mình nghe được</div>
          <div className="cn">{heard}</div>
          <div className={match ? 'word-pinyin' : 'muted'}>{match ? 'Khớp rồi! Giỏi lắm.' : 'Chưa khớp. Nghe mẫu rồi thử lại.'}</div>
        </div>}
        <div className="row">
          <button className="btn btn-ghost" onClick={() => { if (!state.settings.sound) { toast('Bật âm thanh để nghe mẫu'); return }; if (!speak(word.hanzi, speedRates[state.settings.speechRate])) toast('Thiết bị không hỗ trợ phát âm') }}>Nghe mẫu</button>
          <button className="btn" onClick={() => { if (match) rate(word.id, 'good'); setHeard(''); setIndex((index + 1) % sample.length) }}>Từ tiếp</button>
        </div>
        <div className="muted">Chấm điểm chỉ để gợi ý, không chặn tiến trình học.</div>
      </section>
    </div>
  )
}
