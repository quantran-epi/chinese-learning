---
sketch: 009
name: dialogue-conversation
question: "How to practice daily conversation interactively?"
winner: null
tags: [dialogue, speaking, scenario]
---

# Sketch 009: Dialogue Conversation

## Design Question

How should a beginner practice a café conversation on a phone — by choosing responses, by reading and translating a transcript, or by speaking under a timer? Each variant tests a different balance of comprehension support and active production, with panda as the learner's stand-in.

## How to View

```
open .planning/sketches/009-dialogue-conversation/index.html
```

Use the floating toolbar for viewport widths (375 / 768 / full), annotation tooltips on hover, and theme switching. Tab bar switches variants. Choice bubbles, transcript lines, timer, and role-play buttons all respond to taps.

## Variants

- **A: Chọn câu trả lời** — Four-turn choose-your-response dialogue at 咖啡馆. Barista lines show Chinese, pinyin, and Vietnamese; three plausible reply options per turn, with correct/wrong feedback and a hint that reveals the right reply. Progress pill tracks 1/4 through 4/4.
- **B: Bản ghi hội thoại** — Six-line transcript with explicit role labels (Nhân viên / Panda). Tap any line to reveal its Vietnamese translation; buttons reveal or hide all translations at once. A vocabulary footer lists 想 / 喝 / 些 / 推荐 with pinyin and meaning.
- **C: Nhập vai** — Role-play card: "Gọi một ly trà xanh" with a 20-second SVG countdown ring, animated waveform, "Nói" action, and a simulated barista reply 好的，给您绿茶。 with pronunciation score. Start / reset controls cycle timer states.

## What to Look For

- Variant A: are wrong options plausible enough to teach something, or is the correct reply obvious from translation alone?
- Variant B: does tap-to-translate support reading without replacing it? Is the Vietnamese hidden state clear?
- Variant C: does the countdown create helpful urgency or anxiety? Is the simulated feedback card trustworthy enough to act on?
- Panda mascot presence: enough to add warmth without eating vertical space.
- One-handed reach: primary actions near the bottom, transcript tap rows tall enough, bottom nav never competing with the active control.
