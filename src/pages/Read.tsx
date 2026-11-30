import { useState } from 'react'
import { Link } from 'react-router-dom'
import { allGrammar as grammarPoints, allWords as words } from '../data/all'
import { useLearner } from '../state/LearnerContext'
import { speak } from '../engine/speech'
import { SpeedPicker, speedRates } from '../components/SpeedPicker'
import { Icon } from '../components/Icons'
import { LazyWordWriting } from '../components/LazyWordWriting'
import { allDialogues } from '../data/journey'
import { hskLabel, hskLevels, type Word } from '../types'

const shortText = ['今天', '我', '去', '学校', '。']

function LookupRow({ word: w, showPinyin, play }: { word: Word; showPinyin: boolean; play: (text: string) => void }) {
  const { state, saveWord, toast } = useLearner()
  const [writing, setWriting] = useState(false)
  const saved = state.savedWords.includes(w.id)
  return (
    <div className="stack" style={{ gap: 6 }}>
      <div><strong className="cn">{w.hanzi}</strong> · {w.pinyin} · {w.meaning}</div>
      {showPinyin && <div className="muted">{w.examplePinyin ?? w.pinyin}</div>}
      <div className="row">
        <button className="btn btn-ghost" style={{ minHeight: 32 }} onClick={() => { saveWord(w.id); toast(saved ? 'Đã bỏ khỏi danh sách lưu' : 'Đã lưu từ') }}>
          <Icon name="star" size={15} /> {saved ? 'Đã lưu' : 'Lưu'}
        </button>
        <button className="btn btn-ghost" style={{ minHeight: 32 }} onClick={() => play(w.hanzi)}>Nghe</button>
        <button className="btn btn-ghost" style={{ minHeight: 32 }} aria-expanded={writing} onClick={() => setWriting(!writing)}>Viết</button>
      </div>
      {writing && <LazyWordWriting hanzi={w.hanzi} pinyin={w.pinyin} meaning={w.meaning} onClose={() => setWriting(false)} />}
    </div>
  )
}

export function Read() {
  const { setting, state, toast } = useLearner()
  const [tab, setTab] = useState<'story' | 'grammar' | 'talk'>('story')
  const [picked, setPicked] = useState<string | null>(null)
  const [grammarLevel, setGrammarLevel] = useState<0 | 1 | 2 | 3 | 4 | 5 | 6 | 7>(1)
  const [grammarLimit, setGrammarLimit] = useState(10)
  const [dialogueLevel, setDialogueLevel] = useState<0 | 1 | 2 | 3 | 4 | 5 | 6 | 7>(0)
  const [dialogueLimit, setDialogueLimit] = useState(6)
  const showPinyin = state.settings.pinyinByDefault
  const play = (text: string) => { if (state.settings.sound) speak(text, speedRates[state.settings.speechRate]); else toast('Bật âm thanh để nghe mẫu') }
  const grammarTotal = grammarPoints.filter((g) => grammarLevel === 0 || g.hsk === grammarLevel).length
  const shownGrammar = grammarPoints.filter((g) => grammarLevel === 0 || g.hsk === grammarLevel).slice(0, grammarLimit)
  const dialogueTotal = allDialogues.filter((d) => dialogueLevel === 0 || d.hsk === dialogueLevel).length
  const shownDialogues = allDialogues.filter((d) => dialogueLevel === 0 || d.hsk === dialogueLevel).slice(0, dialogueLimit)

  return (
    <div className="app stack">
      <header><div className="muted">Đọc & giao tiếp</div><div className="h1">Khám phá tiếng Trung</div></header>
      <div className="row">
        {([['story', 'Đọc'], ['grammar', 'Ngữ pháp'], ['talk', 'Hội thoại']] as const).map(([key, label]) => (
          <button key={key} className={`chip ${tab === key ? 'chip-mint' : ''}`} onClick={() => setTab(key)}>{label}</button>
        ))}
      </div>
      <SpeedPicker />
      <Link className="btn btn-ghost btn-block" to="/journey">Mở hành trình ngữ pháp & hội thoại có dẫn dắt →</Link>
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
                {matches.map((w) => <LookupRow key={w.id} word={w} showPinyin={showPinyin} play={play} />)}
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
        <>
        <div className="row">
          {([0, ...hskLevels] as const).map((lv) => <button key={lv} className={`chip ${dialogueLevel === lv ? 'chip-mint' : ''}`}
            onClick={() => { setDialogueLevel(lv); setDialogueLimit(6) }}>{hskLabel(lv)}</button>)}
        </div>
        <div className="muted">{dialogueTotal} hội thoại · hiển thị {shownDialogues.length}</div>
        <div className="stack">{shownDialogues.map((d) => (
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
        {dialogueTotal > dialogueLimit && <button className="btn btn-ghost btn-block" onClick={() => setDialogueLimit((n) => n + 6)}>Xem thêm hội thoại</button>}
        </>
      )}
    </div>
  )
}
