import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Mascot } from '../components/Mascot'
import { useLearner } from '../state/LearnerContext'
import { hskLabel, hskLevels, type HskLevel } from '../types'

export function Onboarding() {
  const navigate = useNavigate()
  const { state, level, dailyGoal, toast } = useLearner()
  const [step, setStep] = useState(0)
  const pick = (lv: HskLevel) => { level(lv); setStep(2) }
  return (
    <div className="app stack" style={{ justifyItems: 'center', textAlign: 'center' }}>
      <Mascot size={96} mood="cheer" />
      {step === 0 && <>
        <div className="h1">Chào! Mình là Panda 🐼</div>
        <div className="muted">Mình sẽ cùng bạn đi từ chữ đầu tiên đến HSK7-9. Mỗi ngày chỉ cần vài phút.</div>
        <button className="btn btn-block" onClick={() => setStep(1)}>Bắt đầu</button>
      </>}
      {step === 1 && <>
        <div className="h1">Bạn đang ở đâu?</div>
        <div className="muted">Chọn mức bạn muốn bắt đầu. Có thể đổi sau.</div>
        <div className="row" style={{ flexWrap: 'wrap', justifyContent: 'center' }}>
          {hskLevels.map((lv) => (
            <button key={lv} className="btn btn-ghost" onClick={() => pick(lv)}>{hskLabel(lv)}</button>
          ))}
        </div>
        <button className="btn btn-ghost" onClick={() => pick(1)}>Chưa biết gì — bắt đầu từ HSK1</button>
      </>}
      {step === 2 && <>
        <div className="h1">Mỗi ngày bao lâu?</div>
        <div className="row" style={{ flexWrap: 'wrap', justifyContent: 'center' }}>
          {[5, 10, 20].map((min) => (
            <button key={min} className="btn btn-ghost" onClick={() => { dailyGoal(min); toast(`Mục tiêu ${min} phút/ngày`); navigate('/') }}>{min} phút</button>
          ))}
        </div>
        <div className="muted">Đang ôn {state.level ? hskLabel(state.level) : 'HSK 1'} · dữ liệu lưu offline.</div>
      </>}
    </div>
  )
}
