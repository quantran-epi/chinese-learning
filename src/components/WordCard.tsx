import type { Word } from '../types'
import { useLearner } from '../state/LearnerContext'
import { Icon } from './Icons'
import { speak } from '../engine/speech'
import { speedRates } from './SpeedPicker'

export function WordCard({ word, showAnswer, onFlip }: { word: Word; showAnswer: boolean; onFlip?: () => void }) {
  const { state, saveWord, toast } = useLearner()
  const saved = state.savedWords.includes(word.id)
  const example = {
    hanzi: word.example ?? word.hanzi,
    pinyin: word.examplePinyin ?? word.pinyin,
    meaning: word.exampleMeaning ?? word.meaning
  }
  return (
    <div className="card stack">
      <div className="row" style={{ justifyContent: 'space-between' }}>
        <span className="chip chip-mint">HSK {word.hsk}</span>
        <button className="btn btn-ghost" style={{ minHeight: 36, padding: '0 12px' }}
          onClick={() => { saveWord(word.id); toast(saved ? 'Đã bỏ khỏi danh sách lưu' : 'Đã lưu từ') }}>
          <Icon name="star" size={16} /> {saved ? 'Đã lưu' : 'Lưu'}
        </button>
      </div>
      <button type="button" className="stack" style={{ width: '100%', background: 'none', border: 0, padding: 0, textAlign: 'center', color: 'inherit' }}
        onClick={onFlip} disabled={!onFlip} aria-label={onFlip ? (showAnswer ? 'Ẩn nghĩa và pinyin' : 'Xem nghĩa và pinyin') : undefined}>
        <span className="row" style={{ justifyContent: 'center' }}>
          <span className="word-hanzi cn">{word.hanzi}</span>
        </span>
        {showAnswer ? (
          <>
            <span className="word-pinyin">{word.pinyin}</span>
            <span className="h2">{word.meaning}</span>
            {word.example && <span className="card-soft">
              <span className="cn">{example.hanzi}</span>
              <span className="muted">{example.pinyin}</span>
              <span>{example.meaning}</span>
            </span>}
          </>
        ) : <span className="muted">Chạm để xem nghĩa và pinyin</span>}
      </button>
      <button className="btn btn-ghost btn-block" aria-label={`Nghe ${word.hanzi}`}
        onClick={() => { if (!state.settings.sound) { toast('Bật âm thanh để nghe mẫu'); return }; if (!speak(word.hanzi, speedRates[state.settings.speechRate])) toast('Thiết bị không hỗ trợ phát âm') }}>
        <Icon name="speak-out" size={16} /> Nghe mẫu
      </button>
    </div>
  )
}
