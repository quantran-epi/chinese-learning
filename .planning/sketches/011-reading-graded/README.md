---
sketch: 011
name: reading-graded
question: "How to make graded reading feel rewarding, not homework?"
winner: null
tags: [reading, graded, lookup]
---

# 011 · Reading graded

## Design Question

How to make graded reading feel rewarding, not homework? A graded reader must make unknown characters feel like an opportunity (tap to understand) rather than an interruption, while the end of the passage leads to a satisfying payoff.

## How to View

Open `index.html` in a browser. No build step, no server required. Google Fonts load online; system rounded fallbacks work offline. Use the floating toolbar to switch viewport (375 / 768 / full) and toggle `A` for design annotations (hover a marked element to read its note).

## Variants

- **A · Bài đọc** — HSK2 passage “Ở công viên” with pinyin line above each sentence, inline tappable word chips, and a persistent lookup bar at thumb height showing pinyin, Vietnamese meaning, audio and save actions.
- **B · Từ vựng** — A running word count and live vocab harvest from the same passage. Tapping words in the text or rows in the list saves/unsaves them and updates the count.
- **C · Quiz** — Three multiple-choice comprehension questions after the passage with inline correctness feedback, score, progress bar, and a mascot reward screen with XP and gem.

## What to Look For

- Does the lookup panel stay within thumb reach while the passage scrolls?
- Is pinyin toggle discoverable and does it reduce visual noise when off?
- Do saved words feel like progress rather than bookkeeping?
- Does quiz feedback teach (correct answer shown) rather than just scoring?
- Is the reward proportionate to a 3-minute reading session?
