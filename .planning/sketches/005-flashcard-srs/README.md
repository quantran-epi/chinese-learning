---
sketch: 005
name: flashcard-srs
question: Which review interaction makes spaced repetition pleasant?
winner: null
tags: [flashcard, srs, vocabulary]
---

# 005 · Flashcard & SRS

## Design Question

Which review gesture keeps spaced repetition light and rewarding — deliberate flip and grade, fast swipe stack, or active typing recall?

## How to View

Open `index.html`, switch A/B/C with top tabs. Variant A flips on click and grades; variant B supports mouse drag and touch swipe; variant C accepts typed pinyin with or without diacritics. Toolbar controls width and annotations.

## Variants

- **A · Classic flip card** — tap to reveal pinyin and Vietnamese meaning, then Again / Good / Easy with SRS intervals.
- **B · Swipeable stack** — draggable card stack with left/right swipe, interval chips, undo, and touch support.
- **C · Typing recall** — listen, type pinyin, instant correctness feedback, tone-mark shortcut chips.

## What to Look For

- Effort: does active recall feel engaging or exhausting compared to recognition?
- Gesture clarity: are swipe directions and SRS intervals obvious before the first swipe?
- Vietnamese input: are tone-marked and unmarked pinyin both accepted?
- Feedback: grade, undo, and correctness states should respond immediately.
