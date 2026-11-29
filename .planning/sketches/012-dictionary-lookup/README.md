---
sketch: 012
name: dictionary-lookup
question: "How should tap-to-lookup and word saving work?"
winner: null
tags: [dictionary, lookup, collections]
---

# 012 · Dictionary lookup

## Design Question

How should tap-to-lookup and word saving work? A dictionary is a utility, not a lesson — the path from an unknown word to a saved, reviewable item must be near-instant and forgiving.

## How to View

Open `index.html` in a browser. No build step, no server required. Google Fonts load online; system rounded fallbacks work offline. Use the floating toolbar to switch viewport (375 / 768 / full) and toggle `A` for design annotations (hover a marked element to read its note).

## Variants

- **A · Tìm kiếm** — Pleco-style search field accepting Chinese, pinyin or Vietnamese; live results, recent searches, radical and stroke-count filter chips. Typing `苹果`, `péngyou` or `trà` filters the dictionary inline.
- **B · Chi tiết từ** — Word sheet for 朋友 with large glyph, tone-marked pinyin, part-of-speech and HSK tags, audio and save-to-collection actions, two real example sentences with Vietnamese glosses, and related words.
- **C · Scan OCR** — Camera/scan placeholder with animated scanline over 欢迎光临, OCR result list with pinyin and meaning, per-item add buttons and an “add all to review” CTA with live count.

## What to Look For

- Does search accept all three input modes without a mode switch?
- Is the save action unambiguous and reversible?
- Do filters feel lightweight enough to actually use?
- In OCR, can a learner tell which result is the phrase versus individual words?
- Is the primary action within one-handed reach on all three screens?
