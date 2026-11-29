import { useEffect, useRef, useState } from 'react'
import { hskLabel } from '../types'
import { allWords as words } from '../data/all'
import { useLearner } from '../state/LearnerContext'
import { speak } from '../engine/speech'
import { SpeedPicker, speedRates } from '../components/SpeedPicker'

interface Recognition {
  lang: string
  continuous: boolean
  interimResults: boolean
  onresult: (e: { resultIndex: number; results: ArrayLike<ArrayLike<{ transcript: string }> & { isFinal: boolean }> }) => void
  onend: () => void
  onerror: (e: { error: string }) => void
  start: () => void
  stop: () => void
}

function normalize(s: string) {
  return s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9一-鿿]/g, '')
}
function matches(heard: string, expected: string) {
  return normalize(heard) === normalize(expected)
}

export function Speak() {
  const { state, rate, toast } = useLearner()
  const level = state.level ?? 1
  const pool = words.filter((w) => w.hsk === level)
  const sample = (pool.length ? pool : words.filter((w) => w.hsk <= 2)).slice(10, 22)
  const [index, setIndex] = useState(0)
  const [heard, setHeard] = useState<{ id: string; text: string } | null>(null)
  const [active, setActive] = useState(false)
  const recRef = useRef<Recognition | null>(null)
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null)
  const hasFinal = useRef(false)
  const timedOut = useRef(false)
  const failed = useRef(false)
  const word = sample[index % sample.length]

  function finish() {
    if (timer.current) { clearTimeout(timer.current); timer.current = null }
    recRef.current = null
    setActive(false)
  }

  function stop() {
    if (timer.current) { clearTimeout(timer.current); timer.current = null }
    try { recRef.current?.stop() } catch { /* already stopped */ }
    finish()
    if (!hasFinal.current) setHeard(null)
  }

  useEffect(() => () => {
    if (timer.current) clearTimeout(timer.current)
    try { recRef.current?.stop() } catch { /* already stopped */ }
  }, [])

  function listen() {
    if (active) { stop(); return }
    const Constructor = (window as unknown as { SpeechRecognition?: new () => Recognition; webkitSpeechRecognition?: new () => Recognition }).SpeechRecognition
      ?? (window as unknown as { webkitSpeechRecognition?: new () => Recognition }).webkitSpeechRecognition
    if (!Constructor) { toast('Trình duyệt không hỗ trợ nhận giọng nói. Thử Chrome trên điện thoại.'); return }

    const rec = new Constructor()
    rec.lang = 'zh-CN'
    rec.continuous = false
    rec.interimResults = true
    recRef.current = rec
    hasFinal.current = false
    timedOut.current = false
    failed.current = false
    let finalText = ''
    let heardAnything = false

    rec.onresult = (e) => {
      let interim = ''
      for (let i = e.resultIndex; i < e.results.length; i++) {
        const result = e.results[i]
        heardAnything = true
        if (result.isFinal) finalText += result[0].transcript
        else interim += result[0].transcript
      }
      const id = word.id
      if (finalText) { hasFinal.current = true; setHeard({ id, text: finalText.trim() }); finish() }
      else if (interim) setHeard({ id, text: interim.trim() })
    }
    rec.onend = () => {
      const noResult = !heardAnything
      finish()
      if (!hasFinal.current) setHeard(null)
      if (noResult && !timedOut.current && !failed.current) toast('Không nghe thấy gì. Nhấn "Nói nào" rồi nói gần micro hơn.')
    }
    rec.onerror = (e) => {
      const message = e.error === 'not-allowed' || e.error === 'service-not-allowed'
        ? 'Cần cấp quyền micro cho trình duyệt.'
        : e.error === 'no-speech'
          ? 'Không nghe thấy gì. Thử lại ở nơi yên tĩnh.'
          : 'Không nhận được giọng nói. Thử lại.'
      failed.current = true
      finish()
      setHeard(null)
      toast(message)
    }

    setActive(true)
    setHeard(null)
    try {
      rec.start()
      timer.current = setTimeout(() => { if (recRef.current === rec) { timedOut.current = true; stop(); toast('Nghe quá lâu. Nhấn "Nói nào" rồi thử lại.') } }, 8000)
    } catch {
      finish()
      toast('Không bật được micro. Kiểm tra quyền truy cập.')
    }
  }

  const match = !active && heard?.id === word.id && matches(heard.text, word.hanzi)

  return (
    <div className="app stack">
      <header><div className="muted">Luyện nói</div><div className="h1">Nhắc lại và so sánh</div></header>
      <section className="card stack" style={{ textAlign: 'center' }}>
        <div className="chip chip-butter">{hskLabel(word.hsk)}</div>
        <div className="word-hanzi cn">{word.hanzi}</div>
        <div className="word-pinyin">{word.pinyin}</div>
        <div>{word.meaning}</div>
        <SpeedPicker />
        <button className="btn" onClick={listen}>{active ? 'Đang nghe… nhấn để dừng' : '🎤 Nói nào'}</button>
        {heard && <div className="card-soft">
          <div className="muted">{active ? 'Nghe được…' : 'Mình nghe được'}</div>
          <div className="cn">{heard.text}</div>
          {!active && <div className={match ? 'word-pinyin' : 'muted'}>{match ? 'Khớp rồi! Giỏi lắm.' : 'Chưa khớp. Nghe mẫu rồi thử lại.'}</div>}
        </div>}
        <div className="row">
          <button className="btn btn-ghost" onClick={() => { if (!state.settings.sound) { toast('Bật âm thanh để nghe mẫu'); return }; if (!speak(word.hanzi, speedRates[state.settings.speechRate])) toast('Thiết bị không hỗ trợ phát âm') }}>Nghe mẫu</button>
          <button className="btn" onClick={() => { if (active) stop(); if (match) rate(word.id, 'good'); setHeard(null); setIndex((index + 1) % sample.length) }}>Từ tiếp</button>
        </div>
        <div className="muted">Chấm điểm chỉ để gợi ý, không chặn tiến trình học.</div>
      </section>
    </div>
  )
}
