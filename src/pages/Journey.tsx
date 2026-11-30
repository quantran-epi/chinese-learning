import { useEffect, useMemo, useRef, useState } from 'react'
import { allGrammar } from '../data/all'
import { allDialogues, journeyStages, stageDialogues, stageGrammar, type JourneyStage } from '../data/journey'
import { useLearner } from '../state/LearnerContext'
import { speak } from '../engine/speech'
import { speedRates } from '../components/SpeedPicker'
import { hskLabel } from '../types'

type Step = 'input' | 'notice' | 'output' | 'check' | 'reuse'
const allStages = journeyStages
const steps: { key: Step; label: string; hint: string }[] = [
  { key: 'input', label: '1 · Nghe & hiểu', hint: 'Đọc toàn câu, nghe mẫu, đoán nghĩa trước khi xem giải thích.' },
  { key: 'notice', label: '2 · Nhận diện mẫu', hint: 'Xem cấu trúc và ví dụ. Chú ý vị trí của từ mới.' },
  { key: 'output', label: '3 · Nói lại', hint: 'Nhắc lại từng câu, rồi tự thay từ vào mẫu.' },
  { key: 'check', label: '4 · Nhớ lại', hint: 'Trả lời trước khi xem đáp án; đọc giải thích dù chọn đúng.' },
  { key: 'reuse', label: '5 · Dùng lại', hint: 'Dùng cấu trúc vào tình huống thật và hẹn ôn sau vài ngày.' }
]

function stageKey(stageId: string, step: Step) { return `journey:${stageId}:${step}` }
const normalizeAnswer = (s: string) => s.replace(/[\s，。？！?.,!]/g, '').toLowerCase()

function DialogueLines({ stage, showPinyin, play, compact, showMeaning = true }: { stage: JourneyStage; showPinyin: boolean; play: (s: string) => void; compact?: boolean; showMeaning?: boolean }) {
  const dialogues = useMemo(() => stageDialogues(stage), [stage])
  return <div className="stack" style={{ gap: 8 }}>
    {dialogues.map((d) => (
      <div className="card-soft stack" key={d.id}>
        <strong>{d.title}</strong>
        {(compact ? d.lines.slice(0, 2) : d.lines).map((line, i) => (
          <div key={i} className="stack" style={{ gap: 2 }}>
            <div className="muted">{line.speaker === 'a' ? 'Bạn' : 'Người khác'}</div>
            <div className="cn" style={{ fontSize: '1.15rem' }}>{line.hanzi}</div>
            {showPinyin && <div className="muted">{line.pinyin}</div>}
            {showMeaning && <div>{line.meaning}</div>}
            <button className="btn btn-ghost" style={{ minHeight: 32, justifySelf: 'start' }} onClick={() => play(line.hanzi)}>Nghe</button>
          </div>
        ))}
        {compact && d.lines.length > 2 && <div className="muted">Mở bước “Nói lại” để xem toàn bộ hội thoại.</div>}
      </div>
    ))}
  </div>
}

function StageCheck({ stage, done, mark }: { stage: JourneyStage; done: boolean; mark: (id: string, correct: boolean) => void }) {
  const [answers, setAnswers] = useState<Record<number, number>>({})
  const [shown, setShown] = useState<Record<number, boolean>>({})
  const recorded = useRef(false)
  const answeredAll = stage.check.every((_, i) => shown[i])
  useEffect(() => {
    if (!answeredAll || recorded.current) return
    recorded.current = true
    mark(stageKey(stage.id, 'check'), stage.check.every((c, i) => answers[i] === c.options.indexOf(c.answer)))
    // mark only once per attempt; reopening the step is revision, not a new score.
  }, [answeredAll, answers, mark, stage])
  return (
    <div className="stack" style={{ gap: 12 }}>
      {stage.check.map((item, i) => {
        const picked = answers[i]
        const open = shown[i] ?? false
        const correct = picked === item.options.indexOf(item.answer)
        return (
          <div className="card-soft stack" key={item.prompt}>
            <strong>{item.prompt}</strong>
            <div className="stack" style={{ gap: 6 }}>
              {item.options.map((option, o) => (
                <button key={option} className={`answer ${open ? (option === item.answer ? 'correct' : picked === o ? 'wrong' : '') : picked === o ? 'correct' : ''}`}
                  disabled={open} onClick={() => { setAnswers((a) => ({ ...a, [i]: o })); setShown((s) => ({ ...s, [i]: true })) }}>
                  {option}
                </button>
              ))}
            </div>
            {open && <div className={correct ? 'answer-correct' : 'answer-wrong'}><strong>{correct ? 'Đúng.' : `Đáp án: ${item.answer}.`}</strong> {item.why}</div>}
          </div>
        )
      })}
      {done && <div className="chip chip-mint">Đã hoàn thành bước nhớ lại · mở lại để ôn bất cứ lúc nào</div>}
    </div>
  )
}

export function Journey() {
  const { state, practice, toast } = useLearner()
  const [stageId, setStageId] = useState<string>(() => {
    const firstIncomplete = findFirstIncomplete(state.practice)
    return firstIncomplete?.id ?? 'j1'
  })
  const [step, setStep] = useState<Step>('input')
  const [revealed, setRevealed] = useState(false)
  const [produced, setProduced] = useState('')
  const [producedShown, setProducedShown] = useState(false)
  const stage = allStages.find((s) => s.id === stageId) ?? allStages[0]
  const stepsDone = new Set(state.practice.filter((p) => p.exerciseId.startsWith(`journey:${stage.id}:`)).map((p) => p.exerciseId))
  const showPinyin = state.settings.pinyinByDefault
  const play = (s: string) => {
    if (!state.settings.sound) { toast('Bật âm thanh để nghe mẫu'); return }
    if (!speak(s, speedRates[state.settings.speechRate])) toast('Thiết bị không hỗ trợ phát âm tiếng Trung')
  }
  const grammar = useMemo(() => stageGrammar(stage, allGrammar), [stage])
  const index = allStages.findIndex((s) => s.id === stage.id)

  function mark(id: string, correct = true) { if (!stepsDone.has(id)) practice(id, correct) }
  function openStage(id: string) { setStageId(id); setStep('input'); setRevealed(false); setProduced(''); setProducedShown(false) }
  function next() {
    const current = steps.findIndex((s) => s.key === step)
    if (current < steps.length - 1) setStep(steps[current + 1].key)
    else if (index < allStages.length - 1) openStage(allStages[index + 1].id)
    else { toast('Bạn đã đi hết hành trình. Ôn lại các chặng bất cứ lúc nào!'); openStage(allStages[0].id) }
  }

  return (
    <div className="app stack">
      <header><div className="muted">Hành trình ngữ pháp & hội thoại</div><div className="h1">{stage.title}</div></header>
      <div className="card-soft">
        <strong>{stage.goal}</strong>
        <div className="muted">Cách học: nghe và hiểu → nhận diện mẫu → tự nói → nhớ lại → dùng lại. Đi theo thứ tự để hiệu quả nhất; bạn vẫn chọn lại bước bất cứ lúc nào để ôn.</div>
      </div>
      <div className="row" style={{ gap: 6 }}>
        {allStages.map((s) => {
          const done = state.practice.some((p) => p.exerciseId === stageKey(s.id, 'reuse'))
          return <button key={s.id} className={`chip ${s.id === stage.id ? 'chip-mint' : ''} ${done ? 'chip-butter' : ''}`}
            onClick={() => openStage(s.id)} aria-label={`Chặng ${s.title}`}>{done ? '✓' : ''}{s.id.slice(1)}</button>
        })}
      </div>
      <div className="row" style={{ gap: 6 }}>
        {steps.map((s) => {
          const done = stepsDone.has(stageKey(stage.id, s.key))
          return <button key={s.key} className={`chip ${step === s.key ? 'chip-mint' : ''}`} onClick={() => setStep(s.key)} aria-current={step === s.key ? 'step' : undefined}>
            {done ? '✓ ' : ''}{s.label}
          </button>
        })}
      </div>
      <section className="card stack">
        <div className="row" style={{ justifyContent: 'space-between' }}>
          <div className="h2">{steps.find((s) => s.key === step)!.label}</div>
          <span className="chip">{hskLabel(stage.hsk)} · chặng {index + 1}/{allStages.length}</span>
        </div>
        <p className="muted">{steps.find((s) => s.key === step)!.hint}</p>
        {step === 'input' && <>
          <div className="card-soft"><strong>Trước khi đọc:</strong> {stage.before}</div>
          <div className="row">
            <button className="btn btn-ghost" onClick={() => setRevealed(!revealed)}>{revealed ? 'Ẩn nghĩa' : 'Xem nghĩa sau khi đoán'}</button>
            <span className="muted">Nghe 2–3 lần, đoán nghĩa rồi mới mở.</span>
          </div>
          <DialogueLines stage={stage} showPinyin={showPinyin} play={play} compact showMeaning={revealed} />
          <button className="btn btn-ghost btn-block" onClick={() => mark(stageKey(stage.id, 'input'))}>Đã nghe & đọc hiểu</button>
        </>}
        {step === 'notice' && <>
          {grammar.map((g) => (
            <details className="card-soft" key={g.id}>
              <summary style={{ cursor: 'pointer', fontWeight: 800 }}>{g.title}</summary>
              <div className="stack" style={{ marginTop: 8 }}>
                {g.pattern && <div className="word-pinyin">{g.pattern}</div>}
                <div>{g.explanation}</div>
                {g.examples.slice(0, 2).map((ex, i) => (
                  <div key={i} className="card">
                    <div className="cn">{ex.hanzi}</div>
                    {showPinyin && <div className="muted">{ex.pinyin}</div>}
                    <div>{ex.meaning}</div>
                    <button className="btn btn-ghost" style={{ minHeight: 32 }} onClick={() => play(ex.hanzi)}>Nghe</button>
                  </div>
                ))}
              </div>
            </details>
          ))}
          <div className="card-soft"><strong>Nhận xét:</strong> {stage.notice}</div>
          <button className="btn btn-ghost btn-block" onClick={() => mark(stageKey(stage.id, 'notice'))}>Đã nhận diện mẫu</button>
        </>}
        {step === 'output' && <>
          <DialogueLines stage={stage} showPinyin={showPinyin} play={play} />
          <div className="card-soft stack">
            <strong>Tự viết câu mục tiêu</strong>
            <div className="muted">{stage.check[0].prompt} — gõ câu tiếng Trung rồi kiểm tra. Đây là bước tạo ra ngôn ngữ, không chỉ chọn có/không.</div>
            <input className="card" style={{ width: '100%', minHeight: 48 }} value={produced}
              onChange={(e) => { setProduced(e.target.value); setProducedShown(false) }} aria-label="Tự viết câu tiếng Trung" placeholder="Gõ câu tiếng Trung…" />
            <button className="btn btn-ghost" onClick={() => setProducedShown(true)}>Kiểm tra câu của bạn</button>
            {producedShown && <div className={normalizeAnswer(produced) === normalizeAnswer(stage.check[0].answer) ? 'answer-correct' : 'answer-wrong'}>
              {normalizeAnswer(produced) === normalizeAnswer(stage.check[0].answer) ? 'Đúng câu mẫu.' : `Câu mẫu: ${stage.check[0].answer}`}
            </div>}
            <div>{stage.practice}</div>
          </div>
          <button className="btn btn-ghost btn-block" onClick={() => { mark(stageKey(stage.id, 'output')); toast('Đã ghi nhận. Nhắc lại to để nhớ lâu hơn.') }}>Đã tự nói lại</button>
        </>}
        {step === 'check' && <StageCheck key={stage.id} stage={stage} done={stepsDone.has(stageKey(stage.id, 'check'))} mark={mark} />}
        {step === 'reuse' && <>
          <div className="card-soft stack">
            <strong>Dùng lại trong đời thường</strong>
            <div>{stage.reuse}</div>
            <div className="muted">Gợi ý: ôn chặng này sau 2–7 ngày, rồi tăng dần khoảng cách. Nhớ lại trước khi xem lại bài là cách nhớ lâu nhất.</div>
          </div>
          <div className="muted">{allDialogues.length} hội thoại trong thư viện · {allStages.length} chặng luyện tập</div>
          <button className="btn btn-ghost btn-block" onClick={() => mark(stageKey(stage.id, 'reuse'))}>Đã hẹn ôn lại</button>
        </>}
        <button className="btn btn-block" onClick={next}>
          {step === 'reuse' && index < allStages.length - 1 ? 'Sang chặng tiếp theo' : step === 'reuse' ? 'Về chặng đầu' : 'Bước tiếp theo'}
        </button>
      </section>
    </div>
  )
}

function findFirstIncomplete(logs: { exerciseId: string }[]) {
  const done = new Set(logs.map((l) => l.exerciseId))
  return allStages.find((s) => !done.has(stageKey(s.id, 'reuse'))) ?? allStages[0]
}

