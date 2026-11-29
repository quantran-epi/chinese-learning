---
sketch: 014
name: vocabulary-collections
question: "How to browse and manage saved words?"
winner: null
tags: [vocabulary, collections]
---

# 014 · Vocabulary collections

## Design Question

How to browse and manage saved words? Saved vocabulary needs two competing views: a chronological “what did I just collect” list and a thematic “where would I use this” folder shelf, with a fast path back into review.

## How to View

Open `index.html` in a browser. No build step, no server required. Google Fonts load online; system rounded fallbacks work offline. Use the floating toolbar to switch viewport (375 / 768 / full) and toggle `A` for design annotations (hover a marked element to read its note).

## Variants

- **A · Danh sách** — Saved words grouped by HSK level with a Vietnamese-aware search field and filter chips (`Tất cả`, `HSK1/2/3`, `Cần ôn`). Search matches Chinese, pinyin and Vietnamese meaning; empty groups collapse. Tapping a word opens its practice card.
- **B · Thư mục** — Three themed folders (Food, Travel, Family) with character covers, real word samples and counts. Sorting toggles between name and count.
- **C · Ô lại** — A flip flashcard for 公园 with pinyin, Vietnamese meaning, example sentence and translation. `Chưa thuộc` / `Thuộc rồi` advance the review progress; “Ôn lại ngày mai” schedules the word.

## What to Look For

- Does grouping by HSK level help or hide the words a learner actually needs?
- Can search find a word by Vietnamese meaning alone?
- Do folder covers communicate theme without reading the label?
- Is the flip gesture discoverable and does the back face answer a real question?
- Is the review CTA distinct from the grading buttons?
