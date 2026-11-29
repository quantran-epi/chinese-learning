---
sketch: 015
name: settings-profile
question: "How to handle goals, reminders, offline, accessibility?"
winner: null
tags: [settings, profile, offline]
---

# 015 · Settings profile

## Design Question

How to handle goals, reminders, offline, accessibility? Settings are where a learning PWA earns trust: goals must be editable, data controls honest about what they do, and destructive actions hard to trigger by accident.

## How to View

Open `index.html` in a browser. No build step, no server required. Google Fonts load online; system rounded fallbacks work offline. Use the floating toolbar to switch viewport (375 / 768 / full) and toggle `A` for design annotations (hover a marked element to read its note).

## Variants

- **A · Cài đặt** — Daily goal, reminder time, voice preference, pinyin display, feedback, theme and current HSK path. Toggles and the goal chip update live.
- **B · Hồ sơ** — Panda profile card with level 7, HSK2, 12-day streak and joined date 14/09/2026, three progress stats, and a bottom-sheet editor for name, handle and level.
- **C · Dữ liệu** — Export JSON placeholder, cloud sync toggle with status, offline HSK2 pack download progress, and a destructive reset-progress flow guarded by a confirmation modal.

## What to Look For

- Does the settings list stay scannable with mixed control types (chip, toggle, navigation)?
- Is the edit sheet reachable and dismissible with one hand?
- Does the confirmation modal name exactly what will be lost?
- Are placeholder actions (export, sync) clearly labeled as such rather than pretending to work?
- Does offline data show concrete size and progress rather than an abstract switch?
