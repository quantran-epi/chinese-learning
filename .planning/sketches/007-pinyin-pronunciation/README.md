---
sketch: 007
name: pinyin-pronunciation
question: "How to make tones and pronunciation learnable?"
winner: null
tags: [pinyin, tone, speaking]
---

# Sketch 007: Pinyin Pronunciation

## Design Question

How do we make the four tones feel like four distinct shapes and sounds rather than an abstract table — and how do we give useful feedback when a learner speaks into a phone with no real speech recognition? We compare a visual tone-curve trainer, a minimal-pair listening quiz with waveform feedback, and a shadowing mic flow with a simulated comparison card.

## How to View

```
open .planning/sketches/007-pinyin-pronunciation/index.html
```

Use the floating toolbar for viewport widths (375 / 768 / full), annotation tooltips on hover, and theme switching. Audio is synthesized on demand with WebAudio oscillators — no audio files. Tap any tone card, play button, or mic to hear/see feedback.

## Variants

- **A: 4 thanh** — Four tappable syllable cards (mā / má / mǎ / mà), each with a colored SVG tone curve, Vietnamese meaning, and explanation. Tapping plays a rising/falling WebAudio beep and updates a feedback card; "Nghe tất cả" plays all four in sequence.
- **B: Nghe phân biệt** — Minimal-pair quiz: hear an unseen syllable (mā / mǎ / mà), watch an animated waveform, pick the matching meaning. Wrong and right answers get distinct feedback; "Câu tiếp theo" resets to a new target.
- **C: Nhại lại** — Shadowing flow around 我喜欢喝茶。 (wǒ xǐhuan hē chá). Listen to the model, press-and-toggle the panda mic with a recording timer and live waveform, then open a "So sánh phát âm" result card with tone accuracy, a tricky syllable, and pacing.

## What to Look For

- Do the tone-curve shapes actually map onto what the learner hears, or are they decoration? Check whether the beep pitch direction matches the drawn curve.
- In B, whether the waveform animation plus replay affordance gives enough confidence to answer before revealing the transcript.
- In C, whether a simulated score card with specific numbers (3/4 tones, +0.2s drift) reads as useful feedback or false precision.
- Vietnamese meaning placement: always adjacent to the Chinese/pinyin, never separated by a tap.
- Mic button size and tap target at 375px width; bottom nav never overlaps the primary action.
