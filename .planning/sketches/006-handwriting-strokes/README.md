---
sketch: 006
name: handwriting-strokes
question: "How to teach character writing by hand on a phone?"
winner: null
tags: [handwriting, stroke, canvas]
---

# Sketch 006: Handwriting Strokes

## Design Question

How do we guide a beginner's finger through the strokes of 你 (7 nét) and 好 (6 nét) on a phone screen — with enough scaffolding to feel achievable, but without turning the canvas into a checklist? We compare explicit stroke-by-stroke tracing, a static grid with stroke-order cards, and free drawing with a forgiving accuracy score.

## How to View

```
open .planning/sketches/006-handwriting-strokes/index.html
```

Use the floating toolbar (bottom-right) to switch viewport width (375 / 768 / full), toggle annotation tooltips on hover, or switch theme. Tab bar at top switches variants. Drawing works with both mouse drag and touch/pointer events.

## Variants

- **A: Dò nét** — Guided tracing. Schematic numbered strokes for 你 / 好, a highlighted current stroke, live numbered dots, animated "ghost" hint, "Nét tiếp theo" and "Thử lại" controls. Pointer-drag on the canvas commits a stroke and shows per-stroke feedback toast.
- **B: Ô chữ** — 田字格 grid with progressively revealed strokes, numbered start dots, and a vertical list of stroke-order cards. Tapping a card reveals up to that stroke; "Kiểm tra" quizzes the next stroke number.
- **C: Tự do** — Free-form canvas over faint guide paths. Tap-drag as many strokes as you like, then "Chấm điểm" computes a simulated stroke-accuracy percentage with an SVG progress ring and per-stroke dots.

## What to Look For

- Does the numbered dot + highlighted current stroke make the next action obvious at phone width, or does the character become visually muddy?
- Variant A's ghost hint versus B's static grid cards: which actually teaches stroke order, and which just shows it?
- In C, whether a simulated percentage feels motivating or arbitrary — check the scoring copy and the "need more practice" verdict.
- Thumb reach: canvas size, control placement at bottom, and bottom nav on a 375px viewport.
- All strokes are schematic SVG/canvas paths derived locally from coordinate arrays — no external asset or handwriting library dependency. Real character shapes should be swapped in before implementation.
