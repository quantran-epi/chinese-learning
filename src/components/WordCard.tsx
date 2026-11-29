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
    <div className="card stack" onClick={onFlip} role={onFlip ? 'button' : undefined} tabIndex={onFlip ? 0 : undefined}
      onKeyDown={(e) => { if (onFlip && e.target === e.currentTarget && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); onFlip() } }}>
      <div className="row" style={{ justifyContent: 'space-between' }}>
        <span className="chip chip-mint">HSK {word.hsk}</span>
        <button className="btn btn-ghost" style={{ minHeight: 36, padding: '0 12px' }}
          onClick={(e) => { e.stopPropagation(); saveWord(word.id); toast(saved ? 'Đã bỏ khỏi danh sách lưu' : 'Đã lưu từ') }}>
          <Icon name="star" size={16} /> {saved ? 'Đã lưu' : 'Lưu'}
        </button>
      </div>
      <div className="row" style={{ justifyContent: 'center' }}>
        <div className="word-hanzi cn">{word.hanzi}</div>
        <button className="btn btn-ghost" style={{ minHeight: 40, padding: '0 12px' }} aria-label={`Nghe ${word.hanzi}`}
          onClick={(e) => { e.stopPropagation(); if (!state.settings.sound) { toast('Bật âm thanh để nghe mẫu'); return }; if (!speak(word.hanzi, speedRates[state.settings.speechRate])) toast('Thiết bị không hỗ trợ phát âm') }}>
          <Icon name="speak-out" size={16} />
        </button>
      </div>
      {showAnswer ? (
        <>
          <div className="word-pinyin">{word.pinyin}</div>
          <div className="h2">{word.meaning}</div>
          {word.example && <div className="card-soft">
            <div className="cn">{example.hanzi}</div>
            <div className="muted">{example.pinyin}</div>
            <div>{example.meaning}</div>
          </div>}
        </>
      ) : <div className="muted">Chạm để xem nghĩa và pinyin</div>}
    </div>
  )
}
