import type { Word } from '../types'
import { useLearner } from '../state/LearnerContext'
import { Icon } from './Icons'

export function WordCard({ word, showAnswer, onFlip }: { word: Word; showAnswer: boolean; onFlip?: () => void }) {
  const { state, saveWord, toast } = useLearner()
  const saved = state.savedWords.includes(word.id)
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
      <div className="word-hanzi cn">{word.hanzi}</div>
      {showAnswer ? (
        <>
          <div className="word-pinyin">{word.pinyin}</div>
          <div className="h2">{word.meaning}</div>
          <div className="card-soft">
            <div className="cn">{word.example}</div>
            <div className="muted">{word.examplePinyin}</div>
            <div>{word.exampleMeaning}</div>
          </div>
        </>
      ) : <div className="muted">Chạm để xem nghĩa và pinyin</div>}
    </div>
  )
}
