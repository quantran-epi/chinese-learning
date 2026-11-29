---
sketch: 013
name: progress-insights
question: "How to show growth and keep motivation?"
winner: null
tags: [progress, analytics, streak]
---

# 013 · Progress insights

## Design Question

How to show growth and keep motivation? Progress screens easily become dashboards of guilt; this sketch tests whether concrete streaks, honest skill gaps and attainable badges can motivate without shaming a missed day.

## How to View

Open `index.html` in a browser. No build step, no server required. Google Fonts load online; system rounded fallbacks work offline. Use the floating toolbar to switch viewport (375 / 768 / full) and toggle `A` for design annotations (hover a marked element to read its note).

## Variants

- **A · Streak** — 12-day flame streak, siren item, weekly goal ring (5/7), an interactive November 2026 calendar and weekly XP. Tapping a day toggles completion and recomputes the ring.
- **B · Kỹ năng** — Five single-series skill bars (vocab, grammar, listening, speaking, hanzi) with explicit numeric labels and a table view for accessibility. HSK3 readiness estimate derived from the bar values; tapping a bar explains the underlying counts.
- **C · Huy hiệu** — Achievement shelf with six earned badges, two locked ones, an 8-column compact grid, and a milestone timeline with real dates.

## What to Look For

- Does the weekly ring read instantly without a legend?
- Are skill values legible by number, not only by bar length or hue?
- Does a missed calendar day feel recoverable rather than punitive?
- Do locked badges communicate a concrete next step?
- Is the HSK readiness estimate credible given the numbers shown?
