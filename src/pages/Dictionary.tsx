import { useMemo, useState } from 'react'
import { hskLabel, hskLevels, type HskLevel } from '../types'
import { allWords as words } from '../data/all'
import { useLearner } from '../state/LearnerContext'
import { speak } from '../engine/speech'
import { speedRates } from '../components/SpeedPicker'
import { Icon } from '../components/Icons'

const normalize = (s: string) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase()

export function Dictionary() {
  const { state, saveWord, toast } = useLearner()
  const [q, setQ] = useState('')
  const [hsk, setHsk] = useState<0 | HskLevel>(0)
  const results = useMemo(() => {
    const needle = normalize(q.trim())
    return words.filter((w) => (hsk === 0 || w.hsk === hsk) && (!needle || w.hanzi.includes(q.trim()) || normalize(w.pinyin).includes(needle) || normalize(w.meaning).includes(needle))).slice(0, 80)
  }, [q, hsk])

  return (
    <div className="app stack">
      <header><div className="muted">Từ điển</div><div className="h1">Tra cứu nhanh</div></header>
      <input className="card" style={{ width: '100%', minHeight: 48 }} placeholder="Tìm theo chữ, pinyin hoặc nghĩa…" value={q} onChange={(e) => setQ(e.target.value)} aria-label="Tìm từ" />
      <div className="row">
        {([0, ...hskLevels] as const).map((lv) => <button key={lv} className={`chip ${hsk === lv ? 'chip-mint' : ''}`} onClick={() => setHsk(lv)}>{hskLabel(lv)}</button>)}
      </div>
      <div className="muted">{results.length} kết quả · hiển thị tối đa 80</div>
      <div className="stack">
        {results.map((w) => {
          const saved = state.savedWords.includes(w.id)
          return <div className="card row" key={w.id} style={{ justifyContent: 'space-between' }}>
            <div style={{ minWidth: 0 }}>
              <div className="cn" style={{ fontSize: '1.4rem' }}>{w.hanzi}</div>
              <div className="word-pinyin">{w.pinyin}</div>
              <div>{w.meaning}</div>
            </div>
            <div style={{ display: 'grid', gap: 6 }}>
              <span className="chip chip-butter">{hskLabel(w.hsk)}</span>
              <button className="btn btn-ghost" style={{ minHeight: 44, padding: '0 12px' }} aria-label={saved ? `Bỏ lưu ${w.hanzi}` : `Lưu ${w.hanzi}`}
                onClick={() => { saveWord(w.id); toast(saved ? 'Đã bỏ khỏi danh sách lưu' : 'Đã lưu từ') }}><Icon name="star" size={18} /></button>
              <button className="btn btn-ghost" style={{ minHeight: 44, padding: '0 12px' }} aria-label={`Nghe ${w.hanzi}`}
                onClick={() => { if (state.settings.sound) speak(w.hanzi, speedRates[state.settings.speechRate]); else toast('Bật âm thanh để nghe mẫu') }}><Icon name="speak-out" size={18} /></button>
            </div>
          </div>
        })}
      </div>
    </div>
  )
}
