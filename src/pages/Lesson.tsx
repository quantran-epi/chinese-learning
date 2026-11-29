import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { allGrammar, allLessons, allWords } from '../data/all'
import { useLearner } from '../state/LearnerContext'
import { Mascot } from '../components/Mascot'
import { Icon } from '../components/Icons'
import { speak } from '../engine/speech'
import { speedRates } from '../components/SpeedPicker'

export function Lesson() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { state, rate, practice, finishLesson, toast } = useLearner()
  const lesson = allLessons.find((l) => l.id === id)
  const [index, setIndex] = useState(0)
  const [picked, setPicked] = useState<string | null>(null)
  const [ratedWords, setRatedWords] = useState<string[]>([])
  const exercise = lesson?.exercises[index]
  const word = allWords.find((w) => w.id === exercise?.wordId)
  const grammarPoint = exercise?.grammarId ? allGrammar.find((g) => g.id === exercise.grammarId) : undefined
  const lessonGrammar = (lesson?.grammarIds ?? []).map((gid) => allGrammar.find((g) => g.id === gid)).filter((g) => !!g)
  const isListening = exercise?.type === 'listen' && !!word

  useEffect(() => {
    if (!isListening || picked) return
    if (!state.settings.sound) { toast('Bật âm thanh để nghe mẫu'); return }
    if (!speak(word!.hanzi, speedRates[state.settings.speechRate])) toast('Thiết bị này không hỗ trợ phát âm tiếng Trung')
    return () => { window.speechSynthesis.cancel() }
  }, [isListening, index, picked, state.settings.sound, state.settings.speechRate, word, toast])

  if (!lesson || !exercise || (!word && exercise.type !== 'grammar')) return (
    <div className="app"><div className="card stack">Không tìm thấy bài học này.<button className="btn btn-ghost btn-block" onClick={() => navigate('/')}>Về trang học</button></div></div>
  )

  function choose(option: string) {
    if (picked) return
    setPicked(option)
    const correct = option === exercise!.answer
    if (word && !ratedWords.includes(word.id)) { rate(word.id, correct ? 'good' : 'again'); setRatedWords((ids) => [...ids, word.id]) }
    else if (!word) practice(exercise!.id, correct)
  }

  function next() {
    if (index + 1 < lesson!.exercises.length) { setIndex(index + 1); setPicked(null); return }
    finishLesson(lesson!.id)
    toast(`Hoàn thành ${lesson!.title}! +20 điểm`)
    navigate(`/lesson/${lesson!.id}`)
  }

  const correct = picked === exercise.answer
  return (
    <div className="app stack">
      <div className="row" style={{ justifyContent: 'space-between' }}>
        <button className="btn btn-ghost" onClick={() => navigate(`/lesson/${id}`)} aria-label="Thoát bài học">✕</button>
        <div className="progress" style={{ flex: 1 }}><i style={{ width: `${((index + (picked ? 1 : 0)) / lesson.exercises.length) * 100}%` }} /></div>
        <span className="muted">{index + 1}/{lesson.exercises.length}</span>
      </div>

      {lessonGrammar.length > 0 && (
        <details className="card">
          <summary className="h2" style={{ cursor: 'pointer' }}>Ngữ pháp trong bài ({lessonGrammar.length} điểm)</summary>
          <div className="stack" style={{ marginTop: 12 }}>
            {lessonGrammar.map((g) => (
              <div className="card-soft stack" key={g!.id}>
                <strong>{g!.title}</strong>
                {g!.pattern && <div className="chip chip-mint" style={{ justifySelf: 'start' }}>{g!.pattern}</div>}
                <div>{g!.explanation}</div>
                {g!.examples.map((ex, i) => (
                  <div className="card" key={i}>
                    <div className="cn" style={{ fontSize: '1.15rem' }}>{ex.hanzi}</div>
                    <div className="word-pinyin">{ex.pinyin}</div>
                    <div className="muted">{ex.meaning}</div>
                  </div>
                ))}
              </div>
            ))}
          </div>
        </details>
      )}

      <div className="row"><Mascot size={48} mood={correct ? 'cheer' : 'happy'} /><div className="h2">{exercise.prompt}</div></div>
      {exercise.type === 'grammar' && grammarPoint ? (
        <div className="card stack">
          <div className="row" style={{ justifyContent: 'space-between' }}>
            <strong className="h2">{grammarPoint.title}</strong>
            <span className="chip chip-butter">Ngữ pháp</span>
          </div>
          {grammarPoint.pattern && exercise.prompt.includes(grammarPoint.pattern) ? null :
            grammarPoint.pattern && <div className="chip chip-mint" style={{ justifySelf: 'start' }}>{grammarPoint.pattern}</div>}
          {exercise.answer === grammarPoint.explanation ? null : <div className="muted">{grammarPoint.explanation}</div>}
          {grammarPoint.examples[0] && ![exercise.answer, exercise.prompt].some((s) => s?.includes(grammarPoint.examples[0].meaning) || s?.split(/[\s\/]/).some((part) => part && grammarPoint.examples[0].hanzi.includes(part))) && (
            <div className="card-soft">
              <div className="cn" style={{ fontSize: '1.2rem' }}>{grammarPoint.examples[0].hanzi}</div>
              <div className="word-pinyin">{grammarPoint.examples[0].pinyin}</div>
              <div>{grammarPoint.examples[0].meaning}</div>
            </div>
          )}
        </div>
      ) : isListening ? (
        <div className="card stack" style={{ alignItems: 'center' }}>
          <button className="btn" onClick={() => { if (!state.settings.sound) { toast('Bật âm thanh để nghe mẫu'); return }; if (!speak(word!.hanzi, speedRates[state.settings.speechRate])) toast('Thiết bị này không hỗ trợ phát âm tiếng Trung') }}
            aria-label="Nghe lại"><Icon name="speak-out" size={24} /> Nghe lại</button>
          <span className="muted">Chọn nghĩa bạn vừa nghe</span>
        </div>
      ) : <div className="card cn" style={{ textAlign: 'center', fontSize: '2.4rem' }}>{word?.hanzi}</div>}
      <div className="stack">
        {exercise.options.map((option) => (
          <button key={option} className={`answer ${picked ? (option === exercise.answer ? 'correct' : option === picked ? 'wrong' : '') : ''}`} onClick={() => choose(option)}>
            {option}
          </button>
        ))}
      </div>
      {picked && (
        <div className={`card-soft ${correct ? 'answer-correct' : 'answer-wrong'}`}>
          <strong>{correct ? 'Đúng rồi! 🎉' : 'Chưa đúng — đáp án: ' + exercise.answer}</strong>
          {exercise.explanation && exercise.explanation !== exercise.answer && <div className="muted">{exercise.explanation}</div>}
          {word && <div>{word.pinyin} · {word.meaning}</div>}
          <button className="btn btn-block" onClick={next}>{index + 1 < lesson.exercises.length ? 'Câu tiếp' : 'Kết thúc bài'}</button>
        </div>
      )}
    </div>
  )
}
