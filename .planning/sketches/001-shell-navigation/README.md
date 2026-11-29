---
sketch: 001
name: shell-navigation
question: What mobile shell and thumb-reach navigation feels right?
winner: null
tags: [layout, navigation, mobile]
---

# 001 · Shell navigation

## Design Question

Which navigation shell lets a one-handed learner jump between Học, Ôn, Viết, Đọc, and Tôi without covering content or demanding a stretch?

## How to View

Open `index.html` directly in a browser. No build step. Use tabs A/B/C at the top; the floating toolbar switches viewport width (375 / 768 / full) and toggles hover annotations. The same home screen appears in all three variants so only the navigation shell changes.

## Variants

- **A · Bottom tab bar** — five fixed labels, always visible, conventional and predictable.
- **B · Floating thumb dial** — one `+` button opens five radial shortcuts inside the thumb arc; labels appear only on open.
- **C · Horizontal pager** — three swipeable pages with dots; navigation lives in the gesture, not in a permanent bar.

## What to Look For

- Thumb reach: can every destination be hit with the phone held in one hand?
- Discoverability: do hidden dial items and swipe pages still feel findable?
- Content cost: how much vertical space does each shell steal from the home screen?
- Feedback: active states, taps, swipes, and toasts should confirm where you are.
