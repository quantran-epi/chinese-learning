import { lazy, Suspense, useEffect, useRef } from 'react'

const WordWriting = lazy(() => import('./WordWriting').then((m) => ({ default: m.WordWriting })))

/** Lazy wrapper: Hanzi Writer bundle loads only when someone opens the writing board. */
export function LazyWordWriting(props: { hanzi: string; pinyin?: string; meaning?: string; onClose?: () => void }) {
  const { hanzi, pinyin, meaning, onClose } = props
  const sheet = useRef<HTMLDivElement>(null)
  useEffect(() => {
    sheet.current?.focus()
    if (!onClose) return
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose() }
    document.addEventListener('keydown', onKey)
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => { document.removeEventListener('keydown', onKey); document.body.style.overflow = prev }
  }, [onClose])
  return (
    <div className="sheet-overlay" onClick={onClose && ((e) => { if (e.target === e.currentTarget) onClose() })}>
      <div ref={sheet} className="sheet" role="dialog" aria-modal="true" aria-label={`Luyện viết ${hanzi}`} tabIndex={-1}>
        <div className="sheet-head">
          <div style={{ minWidth: 0 }}>
            <div className="h2 cn">Luyện viết {hanzi}</div>
            {(pinyin || meaning) && <div className="muted">{pinyin}{pinyin && meaning ? ' · ' : ''}{meaning}</div>}
          </div>
          {onClose && <button className="btn btn-ghost sheet-close" aria-label="Đóng bảng viết" onClick={onClose}>✕</button>}
        </div>
        <div className="sheet-body">
          <Suspense fallback={<div className="card-soft muted">Đang mở bảng viết…</div>}><WordWriting hanzi={hanzi} pinyin={pinyin} meaning={meaning} /></Suspense>
        </div>
      </div>
    </div>
  )
}
