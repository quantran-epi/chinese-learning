---
sketch: 008
name: grammar-explainer
question: "How to explain grammar simply to a Vietnamese beginner?"
winner: null
tags: [grammar, explanation]
---

# Sketch 008: Grammar Explainer

## Design Question

Can grammar be explained visually, in Vietnamese, without a terminology dump? We compare color-coded sentence chunks with a per-word gloss, a swappable formula card (A 喜欢 B), and grammar discovered inside an actual café dialogue through a bottom explanation sheet.

## How to View

```
open .planning/sketches/008-grammar-explainer/index.html
```

Use the floating toolbar for viewport widths (375 / 768 / full), annotation tooltips on hover, and theme switching. Tab bar switches variants. Every colored chunk, chip, highlighted dialogue span, and sheet button is interactive.

## Variants

- **A: Thẻ câu** — 我 + 喜欢 + 吃 + 苹果 as four color-coded chunks. Tapping a chunk updates a detail card explaining its grammatical role in Vietnamese; a parallel gloss row shows "tôi · thích · ăn · táo". A legend maps colors to subject / verb / auxiliary verb / object.
- **B: Công thức** — Formula card showing A 喜欢 B with tappable chips to swap A (我 / 你 / 她 / 他) and B (苹果 / 茶 / 米饭 / 书). The Vietnamese translation updates live; "Tạo câu ngẫu nhiên" and "Về mẫu gốc" cycle states.
- **C: Trong hội thoại** — Four-turn café dialogue between panda and barista. Grammar points inside bubbles are highlighted; tapping one slides up a bottom sheet with the rule and an example sentence. Includes a sticky "Mẹo nhỏ" comparison to Vietnamese word order.

## What to Look For

- Whether color-coding four chunks lowers or raises cognitive load — check if the legend is needed, and whether colors remain distinguishable in the pastel palette.
- Variant B: does swapping chips teach the pattern, or just produce novelty sentences? Is the Vietnamese gloss specific enough ("tôi thích trà")?
- Variant C: is the bottom sheet discoverable from the yellow highlight, and does it feel lighter than a separate grammar page?
- Explanation language: all rules written in Vietnamese with Chinese example and pinyin; no English or lorem ipsum.
- Sheet dismiss behavior, tap targets, and bottom nav at 375px width.
