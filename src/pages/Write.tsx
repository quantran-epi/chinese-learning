import { useMemo, useState } from 'react'
import { allWords } from '../data/all'
import { speedRates } from '../components/SpeedPicker'
import { LazyWordWriting } from '../components/LazyWordWriting'
import { Icon } from '../components/Icons'
import { VirtualWordList } from '../components/VirtualWordList'
import { hanChars } from '../components/wordChars'
import { speak } from '../engine/speech'
import { useLearner } from '../state/LearnerContext'
import { hskLabel, hskLevels, type HskLevel, type Word } from '../types'

const normalize = (s: string) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase()
const ROW_HEIGHT = 132

function WritingWord({ word: w, onWrite }: { word: Word; onWrite: (w: Word) => void }) {
  const { state, toast } = useLearner()
  return (
    <div className="card-soft row cert-word" style={{ justifyContent: 'space-between' }}>
      <div style={{ minWidth: 0 }}>
        <div className="cn" style={{ fontSize: '1.35rem' }}>{w.hanzi}</div>
        <div className="word-pinyin">{w.pinyin}</div>
        <div>{w.meaning}</div>
        <small className="muted">{hskLabel(w.hsk)}</small>
      </div>
      <div className="row" style={{ flexWrap: 'nowrap', gap: 6 }}>
        <button className="btn btn-ghost" style={{ minHeight: 40, padding: '0 12px' }} aria-label={`Nghe ${w.hanzi}`}
          onClick={() => { if (state.settings.sound) speak(w.hanzi, speedRates[state.settings.speechRate]); else toast('Bật âm thanh để nghe mẫu') }}><Icon name="speak-out" size={17} /></button>
        <button className="btn" style={{ minHeight: 40, padding: '0 12px' }} aria-label={`Luyện viết ${w.hanzi}`}
          onClick={() => onWrite(w)}>Viết</button>
      </div>
    </div>
  )
}

export function Write() {
  const [level, setLevel] = useState<0 | HskLevel>(0)
  const [query, setQuery] = useState('')
  const [writingWord, setWritingWord] = useState<Word | null>(null)
  const writeable = useMemo(() => allWords.filter((w) => hanChars(w.hanzi).length > 0), [])
  const results = useMemo(() => {
    const needle = normalize(query.trim())
    return writeable.filter((w) => (level === 0 || w.hsk === level)
      && (!needle || w.hanzi.includes(query.trim()) || normalize(w.pinyin).includes(needle) || normalize(w.meaning).includes(needle)))
  }, [writeable, level, query])

  return (
    <div className="app stack">
      <header><div className="muted">Luyện viết chữ</div><div className="h1">{writeable.length} từ có thể viết</div></header>
      <div className="card-soft">Chọn từ, xem thứ tự nét rồi tự viết bằng chuột hoặc ngón tay. Với từ nhiều chữ, bấm vào từng chữ để luyện riêng.</div>
      <input className="card" style={{ width: '100%', minHeight: 48 }} placeholder="Tìm chữ, pinyin hoặc nghĩa…" value={query}
        onChange={(e) => setQuery(e.target.value)} aria-label="Tìm từ để luyện viết" />
      <div className="row">
        {([0, ...hskLevels] as const).map((lv) => <button key={lv} className={`chip ${level === lv ? 'chip-mint' : ''}`}
          onClick={() => setLevel(lv)}>{hskLabel(lv)}</button>)}
      </div>
      <div className="muted">{results.length} kết quả</div>
      {results.length ? <VirtualWordList items={results} rowHeight={ROW_HEIGHT} keyOf={(w) => w.id}>
        {(w) => <WritingWord word={w} onWrite={setWritingWord} />}
      </VirtualWordList> : <div className="card-soft muted">Không có từ nào khớp. Thử đổi cấp hoặc tìm kiếm khác.</div>}
      {writingWord && <>
        <div className="h2">Luyện viết {writingWord.hanzi}</div>
        <LazyWordWriting hanzi={writingWord.hanzi} pinyin={writingWord.pinyin} meaning={writingWord.meaning} />
        <button className="btn btn-ghost btn-block" onClick={() => setWritingWord(null)}>Đóng bảng viết</button>
      </>}
    </div>
  )
}
