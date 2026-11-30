import { lazy, Suspense, useEffect, useRef } from 'react'

const WordWriting = lazy(() => import('./WordWriting').then((m) => ({ default: m.WordWriting })))

/** Lazy wrapper: Hanzi Writer bundle loads only when someone opens the writing board. */
export function LazyWordWriting(props: { hanzi: string; pinyin?: string; meaning?: string }) {
  const panel = useRef<HTMLDivElement>(null)
  useEffect(() => { panel.current?.scrollIntoView({ block: 'nearest' }) }, [])
  return <div ref={panel}><Suspense fallback={<div className="card-soft muted">Đang mở bảng viết…</div>}><WordWriting {...props} /></Suspense></div>
}
