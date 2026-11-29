import { useState } from 'react'
import { dialogues, extraDialogues } from '../data/dialogues'
import { allGrammar as grammarPoints, allWords as words } from '../data/all'
import { useLearner } from '../state/LearnerContext'
import { speak } from '../engine/speech'
import { SpeedPicker, speedRates } from '../components/SpeedPicker'
import { Icon } from '../components/Icons'
import { hskLabel, hskLevels } from '../types'

const shortText = ['今天', '我', '去', '学校', '。']

export function Read() {
  const { setting, state, saveWord, toast } = useLearner()
  const [tab, setTab] = useState<'story' | 'grammar' | 'talk'>('story')
  const [picked, setPicked] = useState<string | null>(null)
  const [grammarLevel, setGrammarLevel] = useState<0 | 1 | 2 | 3 | 4 | 5 | 6 | 7>(1)
  const [grammarLimit, setGrammarLimit] = useState(10)
  const showPinyin = state.settings.pinyinByDefault
  const play = (text: string) => { if (state.settings.sound) speak(text, speedRates[state.settings.speechRate]); else toast('Bật âm thanh để nghe mẫu') }
  const grammarTotal = grammarPoints.filter((g) => grammarLevel === 0 || g.hsk === grammarLevel).length
  const shownGrammar = grammarPoints.filter((g) => grammarLevel === 0 || g.hsk === grammarLevel).slice(0, grammarLimit)

  return (
    <div className="app stack">
      <header><div className="muted">Đọc & giao tiếp</div><div className="h1">Khám phá tiếng Trung</div></header>
      <div className="row">
        {([['story', 'Đọc'], ['grammar', 'Ngữ pháp'], ['talk', 'Hội thoại']] as const).map(([key, label]) => (
          <button key={key} className={`chip ${tab === key ? 'chip-mint' : ''}`} onClick={() => setTab(key)}>{label}</button>
        ))}
      </div>
      <SpeedPicker />
      {tab === 'story' && (
        <section className="card stack">
          <div className="row" style={{ justifyContent: 'space-between' }}>
            <span className="chip chip-butter">HSK 1</span>
            <button className="btn btn-ghost" style={{ minHeight: 36 }} onClick={() => setting('pinyinByDefault', !showPinyin)}>
              Pinyin: {showPinyin ? 'bật' : 'tắt'}
            </button>
          </div>
          <div style={{ fontSize: '1.8rem', lineHeight: 2 }}>
            {shortText.map((hanzi, i) => {
              const word = words.find((w) => w.hanzi === hanzi)
              return (
                <button key={i} className="btn btn-ghost" style={{ minHeight: 0, padding: '2px 6px', marginRight: 4 }}
                  onClick={() => setPicked(hanzi)}
                  title={word ? (showPinyin ? `${word.pinyin} — ${word.meaning}` : word.meaning) : 'Dấu câu'}>
                  <span className="cn">{hanzi}</span>
                </button>
              )
            })}
          </div>
          {picked && (() => {
            const matches = words.filter((w) => w.hanzi === picked)
            if (!matches.length) return <div className="card-soft"><strong>Dấu câu</strong></div>
            return (
              <div className="card-soft stack">
                {matches.map((w) => {
                  const saved = state.savedWords.includes(w.id)
                  return <div key={w.id}>
                    <strong className="cn">{w.hanzi}</strong> · {w.pinyin} · {w.meaning}
                    {showPinyin && <div className="muted">{w.examplePinyin ?? w.pinyin}</div>}
                    <button className="btn btn-ghost" style={{ minHeight: 32 }} onClick={() => { saveWord(w.id); toast(saved ? 'Đã bỏ khỏi danh sách lưu' : 'Đã lưu từ') }}>
                      <Icon name="star" size={15} /> {saved ? 'Đã lưu' : 'Lưu'}
                    </button>
                    <button className="btn btn-ghost" style={{ marginLeft: 8, minHeight: 32 }} onClick={() => play(w.hanzi)}>Nghe</button>
                  </div>
                })}
              </div>
            )
          })()}
          <div className="muted">Chạm vào từ để xem nghĩa. Bật/tắt pinyin ở góc trên.</div>
        </section>
      )}
      {tab === 'grammar' && (
        <>
        <div className="row">
          {([...hskLevels, 0] as const).map((lv) => <button key={lv} className={`chip ${grammarLevel === lv ? 'chip-mint' : ''}`} onClick={() => { setGrammarLevel(lv); setGrammarLimit(10) }}>{hskLabel(lv)}</button>)}
        </div>
        <div className="stack">{shownGrammar.map((g) => (
          <section className="card stack" key={g.id}>
            <div className="row" style={{ justifyContent: 'space-between' }}><strong>{g.title}</strong><span className="chip">{hskLabel(g.hsk)}</span></div>
            <div className="word-pinyin">{g.pattern}</div>
            <div>{g.explanation}</div>
            {g.examples.map((e) => <div key={e.hanzi} className="card-soft">
              <div className="cn">{e.hanzi}</div>
              {showPinyin && <div className="muted">{e.pinyin}</div>}
              <div>{e.meaning}</div>
              <button className="btn btn-ghost" style={{ minHeight: 32 }} onClick={() => play(e.hanzi)}>Nghe</button>
            </div>)}
          </section>
        ))}</div>
        {grammarTotal > grammarLimit && <button className="btn btn-ghost btn-block" onClick={() => setGrammarLimit((n) => n + 10)}>Xem thêm ngữ pháp</button>}
        </>
      )}
      {tab === 'talk' && (
        <div className="stack">{[...dialogues, ...extraDialogues].map((d) => (
          <section className="card stack" key={d.id}>
            <div className="row" style={{ justifyContent: 'space-between' }}><strong>{d.title}</strong><span className="chip chip-mint">{hskLabel(d.hsk)}</span></div>
            {d.lines.map((line, i) => (
              <div key={i} className="card-soft"><div className="muted">{line.speaker === 'a' ? 'Bạn' : 'Người khác'}</div>
                <div className="cn">{line.hanzi}</div>
                {showPinyin && <div className="muted">{line.pinyin}</div>}
                <div>{line.meaning}</div>
                <button className="btn btn-ghost" style={{ minHeight: 32 }} onClick={() => play(line.hanzi)}>Nghe</button>
              </div>
            ))}
          </section>
        ))}</div>
      )}
    </div>
  )
}
