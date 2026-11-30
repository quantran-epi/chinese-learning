import { useMemo, useState } from 'react'
import { hskLabel, hskLevels, type HskLevel, type Word } from '../types'
import { allWords as words } from '../data/all'
import { useLearner } from '../state/LearnerContext'
import { speak } from '../engine/speech'
import { speedRates } from '../components/SpeedPicker'
import { Icon } from '../components/Icons'
import { LazyWordWriting } from '../components/LazyWordWriting'
import { VirtualWordList } from '../components/VirtualWordList'
import { hanChars } from '../components/wordChars'

const normalize = (s: string) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase()
const ROW_HEIGHT = 132

function DictionaryWord({ word: w, onWrite }: { word: Word; onWrite: (w: Word) => void }) {
  const { state, saveWord, toast } = useLearner()
  const saved = state.savedWords.includes(w.id)
  return (
    <div className="card row" style={{ justifyContent: 'space-between' }}>
      <div style={{ minWidth: 0 }}>
        <div className="cn" style={{ fontSize: '1.4rem' }}>{w.hanzi}</div>
        <div className="word-pinyin">{w.pinyin}</div>
        <div>{w.meaning}</div>
      </div>
      <div style={{ display: 'grid', gap: 4, justifyItems: 'end' }}>
        <span className="chip chip-butter">{hskLabel(w.hsk)}</span>
        <div className="row" style={{ gap: 6, flexWrap: 'nowrap' }}>
          <button className="btn btn-ghost" style={{ minHeight: 40, padding: '0 10px' }} aria-label={saved ? `Bỏ lưu ${w.hanzi}` : `Lưu ${w.hanzi}`}
            onClick={() => { saveWord(w.id); toast(saved ? 'Đã bỏ khỏi danh sách lưu' : 'Đã lưu từ') }}><Icon name="star" size={16} /></button>
          <button className="btn btn-ghost" style={{ minHeight: 40, padding: '0 10px' }} aria-label={`Nghe ${w.hanzi}`}
            onClick={() => { if (state.settings.sound) speak(w.hanzi, speedRates[state.settings.speechRate]); else toast('Bật âm thanh để nghe mẫu') }}><Icon name="speak-out" size={16} /></button>
          {hanChars(w.hanzi).length > 0 && <button className="btn btn-ghost" style={{ minHeight: 40, padding: '0 10px' }}
            aria-label={`Luyện viết ${w.hanzi}`} onClick={() => onWrite(w)}><Icon name="write" size={16} /></button>}
        </div>
      </div>
    </div>
  )
}

export function Dictionary() {
  const [q, setQ] = useState('')
  const [hsk, setHsk] = useState<0 | HskLevel>(0)
  const [writingWord, setWritingWord] = useState<Word | null>(null)
  const results = useMemo(() => {
    const needle = normalize(q.trim())
    return words.filter((w) => (hsk === 0 || w.hsk === hsk) && (!needle || w.hanzi.includes(q.trim()) || normalize(w.pinyin).includes(needle) || normalize(w.meaning).includes(needle)))
  }, [q, hsk])

  return (
    <div className="app stack">
      <header><div className="muted">Từ điển</div><div className="h1">Tra cứu nhanh</div></header>
      <input className="card" style={{ width: '100%', minHeight: 48 }} placeholder="Tìm theo chữ, pinyin hoặc nghĩa…" value={q} onChange={(e) => setQ(e.target.value)} aria-label="Tìm từ" />
      <div className="row">
        {([0, ...hskLevels] as const).map((lv) => <button key={lv} className={`chip ${hsk === lv ? 'chip-mint' : ''}`} onClick={() => setHsk(lv)}>{hskLabel(lv)}</button>)}
      </div>
      <div className="muted">{results.length} kết quả · {words.length} từ trong từ điển</div>
      <VirtualWordList items={results} rowHeight={ROW_HEIGHT} keyOf={(w) => w.id}>
        {(w) => <DictionaryWord word={w} onWrite={setWritingWord} />}
      </VirtualWordList>
      {writingWord && <>
        <div className="h2">Luyện viết {writingWord.hanzi}</div>
        <LazyWordWriting hanzi={writingWord.hanzi} pinyin={writingWord.pinyin} meaning={writingWord.meaning} />
        <button className="btn btn-ghost btn-block" onClick={() => setWritingWord(null)}>Đóng bảng viết</button>
      </>}
    </div>
  )
}
