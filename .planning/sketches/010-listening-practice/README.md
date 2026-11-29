---
sketch: 010
name: listening-practice
question: "How to train ear with tap-to-transcript and shadowing?"
winner: null
tags: [listening, audio, shadowing]
---

# Sketch 010: Listening Practice

## Design Question

How much scaffolding should a listening exercise give before it stops training the ear? We compare a play / transcript / comprehension-questions flow, a dictation blank that accepts characters or pinyin, and a shadow-and-record loop with a progress ring and playback comparison.

## How to View

```
open .planning/sketches/010-listening-practice/index.html
```

Use the floating toolbar for viewport widths (375 / 768 / full), annotation tooltips on hover, and theme switching. Audio is synthesized with WebAudio oscillators — no external files. Play buttons, transcript toggle, inputs, and recording loop are all interactive.

## Variants

- **A: Nghe & hiểu** — Player for a market dialogue (在市场) with animated waveform and progress bar, play and slow-speed controls, a transcript reveal toggle showing 你好！这个苹果多少钱？ / 五块一斤。要吗？ with pinyin and Vietnamese, followed by two comprehension questions with explanations.
- **B: Điền từ** — Dictation of 我 xǐhuan hē ______。 with a character slot, tappable word bank (茶 / chá / 咖啡 / kāfēi / 水 / shuǐ), and a free-text answer field accepting either 茶 or pinyin chá. Check button reveals the full sentence and meaning.
- **C: Nhại & ghi âm** — Three-round shadow loop for 我想买一杯咖啡。 (wǒ xiǎng mǎi yì bēi kāfēi). Listen / record / compare buttons, step checklist, SVG progress ring, and a comparison card with match percentage, a specific tip, and simulated playback of the learner's recording.

## What to Look For

- Transcript gating: does the toggle feel like a reward after listening, or an escape hatch used immediately? Check the "play twice" nudge in the toast copy.
- Variant B: does accepting both characters and pinyin reduce friction without letting the learner guess from the word bank alone?
- Variant C: is the progress ring legible at 92px, and does the simulated playback comparison feel credible?
- Real content throughout: piano-free synthesized tones follow the syllable count of each sentence.
- Thumb reach on 375px: play button, transcript toggle, word bank chips, and record button placement.
