import { useEffect, useLayoutEffect, useRef, useState, type ReactNode } from 'react'

export function visibleRange(scrollTop: number, height: number, rowHeight: number, count: number, overscan = 2) {
  const first = Math.max(0, Math.floor(scrollTop / rowHeight) - overscan)
  const last = Math.min(count, Math.ceil((scrollTop + height) / rowHeight) + overscan)
  return { first, last }
}

/** Fixed-height windowing for long vocabulary lists: only visible rows are mounted. */
export function VirtualWordList<T>({ items, rowHeight, maxHeight = 560, children, keyOf }: {
  items: T[]
  rowHeight: number
  maxHeight?: number
  children: (item: T, index: number) => ReactNode
  keyOf: (item: T) => string
}) {
  const viewport = useRef<HTMLDivElement>(null)
  const [scrollTop, setScrollTop] = useState(0)
  const [height, setHeight] = useState(maxHeight)

  useEffect(() => {
    const node = viewport.current
    if (!node || typeof ResizeObserver === 'undefined') return
    const observer = new ResizeObserver(([entry]) => setHeight(Math.min(maxHeight, entry.contentRect.height)))
    observer.observe(node)
    return () => observer.disconnect()
  }, [maxHeight])

  // Clamp in layout effect before paint when filtering shrinks the list.
  useLayoutEffect(() => {
    const node = viewport.current
    if (!node) return
    const top = Math.min(scrollTop, Math.max(0, items.length * rowHeight - height))
    if (top !== scrollTop) setScrollTop(top)
  }, [items.length, rowHeight, height, scrollTop])

  const { first, last } = visibleRange(scrollTop, height, rowHeight, items.length)
  const visible = items.slice(first, last)

  return (
    <div ref={viewport} className="virtual-list" style={{ maxHeight }} onScroll={(e) => setScrollTop(e.currentTarget.scrollTop)}
      role="list" aria-label="Danh sách từ vựng">
      <div style={{ height: items.length * rowHeight, position: 'relative', minWidth: 0 }}>
        {visible.map((item, i) => (
          <div key={keyOf(item)} role="listitem" className="virtual-row"
            style={{ position: 'absolute', top: (first + i) * rowHeight, height: rowHeight, left: 0, right: 0 }}>
            {children(item, first + i)}
          </div>
        ))}
      </div>
    </div>
  )
}
