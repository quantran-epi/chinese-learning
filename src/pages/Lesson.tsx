import { useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { allLessons as lessons } from '../data/all'
import { allWords as words } from '../data/all'
import { useLearner } from '../state/LearnerContext'
import { Mascot } from '../components/Mascot'

export function Lesson() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { rate, finishLesson, toast } = useLearner()
  const lesson = lessons.find((l) => l.id === id)
  const [index, setIndex] = useState(0)
  const [picked, setPicked] = useState<string | null>(null)
  const exercise = lesson?.exercises[index]
  const word = words.find((w) => w.id === exercise?.wordId)

  if (!lesson || !exercise || !word) return <div className="app"><div className="card stack">Không tìm thấy bài học này.<button className="btn btn-ghost btn-block" onClick={() => navigate('/')}>Về trang học</button></div></div>
  const wordId = word.id

  function choose(option: string) {
    if (picked) return
    setPicked(option)
    rate(wordId, option === exercise!.answer ? 'good' : 'again')
  }

  function next() {
    if (index + 1 < lesson!.exercises.length) { setIndex(index + 1); setPicked(null); return }
    finishLesson(lesson!.id)
    toast(`Hoàn thành ${lesson!.title}! +20 điểm`)
    navigate('/')
  }

  const correct = picked === exercise!.answer
  return (
    <div className="app stack">
      <div className="row" style={{ justifyContent: 'space-between' }}>
        <button className="btn btn-ghost" onClick={() => navigate('/')}>✕</button>
        <div className="progress" style={{ flex: 1 }}><i style={{ width: `${(index / lesson.exercises.length) * 100}%` }} /></div>
        <span className="muted">{index + 1}/{lesson.exercises.length}</span>
      </div>
      <div className="row"><Mascot size={48} mood={correct ? 'cheer' : 'happy'} /><div className="h2">{exercise.prompt}</div></div>
      <div className="card cn" style={{ textAlign: 'center', fontSize: '2.4rem' }}>{word.hanzi}</div>
      <div className="stack">
        {exercise.options.map((option) => (
          <button key={option} className={`answer ${picked ? (option === exercise!.answer ? 'correct' : option === picked ? 'wrong' : '') : ''}`} onClick={() => choose(option)}>
            {option}
          </button>
        ))}
      </div>
      {picked && (
        <div className={`card-soft ${correct ? 'answer-correct' : 'answer-wrong'}`}>
          <strong>{correct ? 'Đúng rồi! 🎉' : 'Chưa đúng — đáp án: ' + exercise.answer}</strong>
          <div>{word.pinyin} · {word.meaning}</div>
          <button className="btn btn-block" onClick={next}>{index + 1 < lesson!.exercises.length ? 'Câu tiếp' : 'Kết thúc bài'}</button>
        </div>
      )}
    </div>
  )
}
