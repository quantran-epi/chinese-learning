import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Mascot } from '../components/Mascot'
import { useLearner } from '../state/LearnerContext'
import { hskLabel, hskLevels, type HskLevel } from '../types'

export function Onboarding() {
  const navigate = useNavigate()
  const { level } = useLearner()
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
        <div className="h1">Sẵn sàng chưa?</div>
        <div className="muted">Bài học ngắn, ôn tập lưu offline trên thiết bị. Bắt đầu khi bạn sẵn sàng.</div>
        <button className="btn btn-block" onClick={() => navigate('/')}>Bắt đầu học</button>
      </>}
    </div>
  )
}
