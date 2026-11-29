<!-- refreshed: 2026-11-29 -->
# Architecture

**Analysis Date:** 2026-11-29

## System Overview

```text
┌─────────────────────────────────────────────────────────────┐
│                    Browser / PWA shell                      │
│  `index.html` → `#root`, `src/main.tsx` entry, registerSW()  │
├─────────────────────────────────────────────────────────────┤
│  HashRouter (`react-router-dom`) + LearnerProvider           │
│  `src/state/LearnerContext.tsx`                              │
├───────────────┬───────────────┬─────────────────────────────┤
│  Pages        │  Components   │  Styles                     │
│  `src/pages/` │ `src/components/` │ `src/styles/app.css` │
├───────────────┴───────────────┴─────────────────────────────┤
│  Engine (pure transitions + persistence)                     │
│  `src/engine/store.ts`, `src/engine/srs.ts`                  │
├─────────────────────────────────────────────────────────────┤
│  Static seed data + domain types                             │
│  `src/data/`, `src/types.ts`                                 │
├─────────────────────────────────────────────────────────────┤
│  IndexedDB (`idb-keyval`, key `learner-v1`)                   │
└─────────────────────────────────────────────────────────────┘
```

No backend. All content is bundled at build time; all learner state lives on-device. Deploy target is GitHub Pages (`.github/workflows/deploy.yml`).

## Component Responsibilities

| Component | Responsibility | File |
|-----------|----------------|------|
| Browser entry | Mount React tree, register service worker, declare routes | `src/main.tsx` |
| HTML shell | `#root`, viewport, theme color, Google Fonts links | `index.html` |
| Global state | Single context holding learner state, autosave, toast | `src/state/LearnerContext.tsx` |
| State transitions + persistence | Pure reducers and IndexedDB read/write | `src/engine/store.ts` |
| Spaced repetition | SM-2-lite scheduling math | `src/engine/srs.ts` |
| Domain types | All interfaces/unions shared across layers | `src/types.ts` |
| Lesson flow | Exercise presentation, answer grading, completion | `src/pages/Lesson.tsx` |
| Review flow | Due-word queue, four-button grading | `src/pages/Review.tsx` |
| Writing lab | Hanzi Writer stroke animation and quiz | `src/pages/Write.tsx` |
| Reading flow | Story / grammar / dialogue tabs | `src/pages/Read.tsx` |
| Dashboard | Streak, points, next lesson, HSK roadmap | `src/pages/Home.tsx` |
| Onboarding | 3-step intro, level and daily-goal selection | `src/pages/Onboarding.tsx` |
| Profile | Goal, level, settings toggles, saved-word count | `src/pages/Profile.tsx` |
| Navigation | Mobile bottom nav and desktop side nav | `src/components/BottomNav.tsx` |
| Word card | Flashcard face with flip and save toggle | `src/components/WordCard.tsx` |
| Mascot | Inline SVG panda with mood variants | `src/components/Mascot.tsx` |
| Seed data | Static arrays: words, lessons, grammar, dialogues, strokes | `src/data/` |
| Styling | Utility classes, responsive shell, design tokens | `src/styles/app.css`, `src/styles/tokens.css` |
| PWA config | VitePWA manifest, workbox precache, base path | `vite.config.ts` |

## Pattern Overview

**Overall:** Static-data-driven SPA with a single React context, pure state-transition functions, and a hash router. Offline-first PWA with no server.

**Key Characteristics:**
- One global `LearnerState` object (`src/types.ts:47`) is the only mutable application state; everything else is local `useState`.
- Engine functions are pure: they take state and return new state. Persistence happens only in `LearnerContext` effects.
- All domain data is TypeScript arrays committed in `src/data/`; no fetch calls, no API layer.
- Navigation uses URL fragments (`#/review`), so no server-side rewrite rules are needed on GitHub Pages.
- Mobile-first CSS with a single `min-width: 900px` breakpoint that swaps bottom nav for sidebar.

## Layers

**Entry / shell:**
- Purpose: Bootstrap React, register service worker, choose page by route.
- Location: `src/main.tsx`, `index.html`
- Contains: `createRoot`, `<StrictMode>`, `<HashRouter>`, `<LearnerProvider>`, route table, `registerSW()`
- Depends on: all pages, `LearnerContext`, `BottomNav`, CSS
- Used by: browser only

**State layer:**
- Purpose: Own learner state, expose actions, autosave, toast messages.
- Location: `src/state/LearnerContext.tsx`
- Contains: `LearnerProvider`, `useLearner`, `Ctx`, `LearnerApi`
- Depends on: `src/engine/store.ts`, `src/types.ts`
- Used by: every page and `WordCard`

**Engine layer:**
- Purpose: Deterministic state transitions and IndexedDB I/O.
- Location: `src/engine/store.ts`, `src/engine/srs.ts`
- Contains: `initialState`, `loadState`, `saveState`, `rateWord`, `setLevel`, `completeLesson`, `toggleSaved`, `touchStreak`, `newCard`, `schedule`, `isDue`
- Depends on: `idb-keyval`, `src/types.ts`
- Used by: `LearnerContext` (store); store uses `srs`

**Presentation layer:**
- Purpose: Render data, collect input, call context actions.
- Location: `src/pages/`, `src/components/`
- Contains: 7 page components, 3 shared components
- Depends on: `useLearner`, `src/data/`, `react-router-dom`, third-party UI libs
- Used by: route table in `src/main.tsx`

**Data layer:**
- Purpose: Ship seed curriculum content as static modules.
- Location: `src/data/`, `src/types.ts`
- Contains: typed arrays; `wordById` Map index in `words.ts`
- Depends on: type-only imports from `src/types.ts`
- Used by: pages directly (no state layer in between)

## Data Flow

### Primary Request Path (app boot)

1. `index.html:16` loads `/src/main.tsx` via `<script type="module">`.
2. `src/main.tsx:16` calls `registerSW({ immediate: true })`; PWA caches assets from `vite.config.ts:29` workbox config.
3. `src/main.tsx:38-43` renders `StrictMode → HashRouter → LearnerProvider → App`.
4. `src/state/LearnerContext.tsx:24-26` `loadState()` reads `learner-v1` from IndexedDB, merges over `initialState`, sets `ready`.
5. `src/state/LearnerContext.tsx:28-30` once `ready`, every state change fires `saveState(state)`.
6. `src/main.tsx:23-32` route table picks a page; main routes render `<Page /><BottomNav />`.
7. Page reads `useLearner()` state and renders; user action calls a context action.

### Lesson Answering Flow

1. `src/pages/Lesson.tsx:18-22` `choose(option)` maps correctness to rating `'good'` or `'again'`, calls `rate`.
2. `src/state/LearnerContext.tsx:39` `rate` wraps `rateWord` into `setState`.
3. `src/engine/store.ts:44-53` `rateWord` fetches existing `SrsCard` or creates one, calls `schedule`, appends `ReviewLog`, adds points, touches streak.
4. `src/engine/srs.ts:10-21` `schedule` computes new `due`, `intervalDays`, `ease`, `reps`, `lapses`.
5. Autosave effect persists updated state to IndexedDB.
6. `src/pages/Lesson.tsx:24-29` `next()` advances exercise index or calls `finishLesson`, toasts, navigates to `/`.

### Review Flow

1. `src/pages/Review.tsx:17` derives `dueWords` from `words` filtered against `state.srs` due timestamps.
2. `src/pages/Review.tsx:20-25` `grade()` calls `rate(word.id, key)`, toasts, advances cursor.
3. Same `rateWord → schedule → autosave` chain as lesson flow.

### Writing Flow

1. `src/pages/Write.tsx:22-34` effect creates a `HanziWriter` instance, loading per-character JSON bundled from `hanzi-writer-data`.
2. `src/pages/Write.tsx:36-78` `watch`, `watchAll`, `practice` drive writer animation and quiz callbacks; feedback stored in local component state.
3. `src/pages/Write.tsx:80-83` `nextChar` cycles through `strokeLessons` from `src/data/hanzi.ts`.

**State Management:** One context (`src/state/LearnerContext.tsx`) owns `LearnerState` plus transient `ready` and `message`. Pages use local `useState` for view-only state (cursor, tab, flip, picked, stroke, mode, feedback). Persistence is write-through on state change; no optimistic rollback beyond try/catch in `saveState`.

## Key Abstractions

**`LearnerApi` context contract:**
- Purpose: Typed surface exposed to consumers via `useLearner()`.
- Examples: `src/state/LearnerContext.tsx:5-15`
- Pattern: `createContext<LearnerApi | null>(null)` with guard hook that throws outside provider (`:53-57`)

**`LearnerState` domain model:**
- Purpose: Single serializable snapshot persisted to IndexedDB.
- Examples: `src/types.ts:47-63`
- Pattern: Plain object; nested `srs` record, `history` array, `settings` object

**Pure transition functions:**
- Purpose: All domain mutations deterministically map old state to new state.
- Examples: `src/engine/store.ts:44-76` (`rateWord`, `setLevel`, `completeLesson`, `toggleSaved`)
- Pattern: Spread-based immutability; no side effects inside reducers

**SRS scheduler:**
- Purpose: Compute next review interval from a `Rating`.
- Examples: `src/engine/srs.ts:5-25` (`newCard`, `schedule`, `isDue`)
- Pattern: Pure functions with injectable `now` for testability

**Exercise union:**
- Purpose: Lesson question format discriminator.
- Examples: `src/types.ts:65-72`, consumed in `src/pages/Lesson.tsx`
- Pattern: `'choice' | 'pinyin' | 'translate' | 'arrange' | 'listen'`; all currently render the same multiple-choice UI

**Static data modules:**
- Purpose: Curriculum content as typed arrays with no runtime loading.
- Examples: `src/data/words.ts`, `src/data/lessons.ts`, `src/data/grammar.ts`, `src/data/dialogues.ts`, `src/data/hanzi.ts`
- Pattern: Named exports; `wordById` Map index in `src/data/words.ts:27`

## Entry Points

**Browser entry:**
- Location: `src/main.tsx`
- Triggers: `<script type="module" src="/src/main.tsx">` in `index.html:16`
- Responsibilities: Mount tree, register SW, define all routes

**Route entries (all in `src/main.tsx:23-32`):**
- `#/start` → `src/pages/Onboarding.tsx`
- `#/lesson/:id` → `src/pages/Lesson.tsx` (no bottom nav)
- `#/` → `src/pages/Home.tsx` + `BottomNav`
- `#/review` → `src/pages/Review.tsx` + `BottomNav`
- `#/write` → `src/pages/Write.tsx` + `BottomNav`
- `#/read` → `src/pages/Read.tsx` + `BottomNav`
- `#/profile` → `src/pages/Profile.tsx` + `BottomNav`
- `*` → `<Navigate to="/" replace />`

**Build/deploy entry:**
- Location: `vite.config.ts`, `.github/workflows/deploy.yml`
- Triggers: push to `main` or manual dispatch
- Responsibilities: `tsc -b && vite build`, base path from `VITE_BASE_PATH`, upload `dist/` to GitHub Pages

## Architectural Constraints

- **Threading:** Single-threaded browser event loop. No Web Workers. Service worker runs separately for caching (`registerSW` in `src/main.tsx:16`, config in `vite.config.ts:10-35`). Hanzi Writer animations run on main thread via SVG/canvas.
- **Global state:** One React context instance (`Ctx` in `src/state/LearnerContext.tsx:17`). Module-level singletons: `initialState` and `KEY` in `src/engine/store.ts:5-18`; static arrays in `src/data/`; `charData` map in `src/pages/Write.tsx:10`. No mutable module globals.
- **Circular imports:** None detected. Dependency DAG flows one way: `types ← data/engine ← state ← pages/components ← main`.
- **Routing:** Hash-based. `vite.config.ts:5` documents the choice: GitHub Pages serves `/index.html` on unknown paths only via a 404 rule; hashes avoid that rule. `base` comes from `VITE_BASE_PATH` (`vite.config.ts:7`) so repo-subpath deploys work.
- **Offline:** Content bundled; workbox precaches `js,css,html,svg,woff2,json` with `navigateFallback: 'index.html'` (`vite.config.ts:29-33`). Google Fonts remain a network dependency (`index.html:9-11`).
- **Persistence:** IndexedDB only via `idb-keyval`; both read and write swallow errors, so private mode yields session-only state (`src/engine/store.ts:20-32`).
- **No auth / no network API:** No login, no user accounts, no remote sync.

## Anti-Patterns

### Mirrored test logic instead of shared module

**What happens:** `tests/srs.test.mjs:4-14` re-implements `schedule` and `newCard` rather than importing `src/engine/srs.ts`. Comment says "Keep both in sync until a TS test runner is added."
**Why it's wrong:** The test can pass while the shipped scheduler is broken. Any change to `src/engine/srs.ts` silently escapes coverage.
**Do this instead:** Extract scheduler to a `.mjs` module both TS and tests import, or run tests through a TS-aware runner (e.g. `tsx`/Vitest) so `tests/srs.test.mjs` imports `src/engine/srs.ts` directly.

### Inline style objects scattered through page components

**What happens:** Layout values such as `style={{ justifyContent: 'space-between' }}` repeat in `src/pages/Home.tsx:12,16,21`, `src/pages/Review.tsx:33`, `src/pages/Profile.tsx:12`, and `src/pages/Write.tsx:94`.
**Why it's wrong:** Duplicated styling bypasses the token system in `src/styles/tokens.css` and makes the responsive shell harder to adjust.
**Do this instead:** Add reusable utility classes (e.g. `.row-between`) to `src/styles/app.css` and reference them; keep inline styles only for genuinely dynamic values such as progress widths.

### Data hardcoded inside a page component

**What happens:** `shortText` array lives inline in `src/pages/Read.tsx:6-12` while all other curriculum content lives in `src/data/`.
**Why it's wrong:** Content edits require touching UI code, breaking the data/presentation separation used everywhere else.
**Do this instead:** Move `shortText` into `src/data/` as a typed export (e.g. `src/data/readers.ts`) and import it in `src/pages/Read.tsx`.

### Dead save action in reading view

**What happens:** The "Lưu" button in `src/pages/Read.tsx:41` only calls `toast('Đã lưu từ')`; it never calls `saveWord`, unlike `src/components/WordCard.tsx:13`.
**Why it's wrong:** UI reports success without persisting. Violates the single-write-path contract through `LearnerContext`.
**Do this instead:** Wire the button to `saveWord(wordId)` using a real word ID from `src/data/words.ts`, or remove the affordance until lookup maps to a word.

## Error Handling

**Strategy:** Defensive defaults at the persistence boundary; compile-time strictness elsewhere. No runtime validation library.

**Patterns:**
- `loadState` catches IndexedDB read failure and returns `initialState` (`src/engine/store.ts:20-28`).
- `saveState` swallows write failure with a comment about private mode (`src/engine/store.ts:30-32`).
- `useLearner()` throws a clear error when used outside `LearnerProvider` (`src/state/LearnerContext.tsx:53-57`).
- Unknown lesson id falls back to `lessons[0]` (`src/pages/Lesson.tsx:12`); unknown routes redirect to `/` (`src/main.tsx:31`).
- Missing word for an exercise uses a non-null assertion (`src/pages/Lesson.tsx:16`) — will throw if seed data drifts.
- User-facing errors/feedback go through the centralized `message` toast, auto-cleared after 2200 ms (`src/state/LearnerContext.tsx:32-36`).

## Cross-Cutting Concerns

**Logging:** None. No `console` calls in `src/`. Feedback is UI-only via the toast in `src/main.tsx:33`.

**Validation:** TypeScript strict mode (`tsconfig.app.json:14-17`) with `noUnusedLocals`, `noUnusedParameters`, `noFallthroughCasesInSwitch`. No runtime schema checks on IndexedDB data; `loadState` merges saved objects over defaults without shape validation.

**Authentication:** None. No auth provider, tokens, or user identity; state keyed by a single fixed IndexedDB key `learner-v1`.

**Theming:** CSS custom properties in `src/styles/tokens.css`; dark mode via `prefers-color-scheme` and `[data-theme='dark']` (`:36-49`). `theme-color` meta in `index.html:6`.

---

*Architecture analysis: 2026-11-29*
