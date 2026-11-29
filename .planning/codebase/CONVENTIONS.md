# Coding Conventions

**Analysis Date:** 2026-11-29

## Naming Patterns

**Files:**
- React components: PascalCase `.tsx` matching the exported function — `src/components/WordCard.tsx` exports `WordCard`, `src/pages/Review.tsx` exports `Review`, `src/state/LearnerContext.tsx` exports `LearnerProvider`.
- Non-component TS modules: lowercase `.ts` — `src/engine/srs.ts`, `src/engine/store.ts`, `src/types.ts`, and all seed files under `src/data/` (`words.ts`, `grammar.ts`, `dialogues.ts`, `hanzi.ts`, `lessons.ts`).
- Tests: `<module>.test.mjs` under `tests/` — `tests/srs.test.mjs` mirrors `src/engine/srs.ts`.
- Global styleheets: lowercase `.css` under `src/styles/` — `src/styles/app.css`, `src/styles/tokens.css`.
- Config: lowercase — `vite.config.ts`, `tsconfig.json`, `tsconfig.app.json`, `tsconfig.node.json`.

**Functions:**
- camelCase, verb-first for actions — `newCard`, `schedule`, `isDue` in `src/engine/srs.ts`; `loadState`, `saveState`, `touchStreak`, `rateWord`, `setLevel`, `completeLesson`, `toggleSaved` in `src/engine/store.ts`.
- React components are named `export function <PascalCase>` — `src/pages/Home.tsx`, `src/components/Mascot.tsx`, `src/components/BottomNav.tsx`. Do not use default exports for components.
- Hook: `use` prefix — `useLearner` in `src/state/LearnerContext.tsx`.
- Handler functions inside components are plain camelCase verbs — `grade` (`src/pages/Review.tsx`), `choose`/`next` (`src/pages/Lesson.tsx`), `watch`/`practice`/`nextChar` (`src/pages/Write.tsx`). Inline handlers for trivial actions (`onClick={() => setStroke(stroke - 1)}`).

**Variables:**
- camelCase for locals and props — `dueWords`, `cursor`, `flip` (`src/pages/Review.tsx`); `strokeLessons`, `charData` (`src/data/hanzi.ts`, `src/pages/Write.tsx`).
- Module-level constants UPPER_SNAKE_CASE for true constants — `DAY` (`src/engine/srs.ts:3`), `KEY` (`src/engine/store.ts:5`).
- Short lowercase aliases accepted in `.map()` callbacks — `l`, `w`, `e`, `s`, `d`, `t` (e.g. `src/pages/Lesson.tsx:12`, `src/data/words.ts:27`, `src/pages/Read.tsx:35`).

**Types:**
- PascalCase `interface` for structured data — `Word`, `GrammarPoint`, `Dialogue`, `SrsCard`, `ReviewLog`, `LearnerState`, `Exercise` in `src/types.ts`; `LearnerApi` in `src/state/LearnerContext.tsx`; `StrokeLesson` in `src/data/hanzi.ts`.
- PascalCase `type` unions for enumerations — `HskLevel = 1 | 2 | 3 | 4`, `Rating = 'again' | 'hard' | 'good' | 'easy'` (`src/types.ts:1,30`); local literal unions `type: 'watch' | 'practice'` (`src/pages/Write.tsx:16`), `tab: 'story' | 'grammar' | 'talk'` (`src/pages/Read.tsx:16`).
- Use `as const` / `as HskLevel[]` for literal arrays to preserve narrow types — `src/pages/Home.tsx:37`, `src/pages/Onboarding.tsx:24`, `src/pages/Profile.tsx:18,25`.
- All shared types live in `src/types.ts`; import them with `import type`.

## Code Style

**Formatting:**
- No formatter config present (no `.prettierrc`, `biome.json`). Style is consistent by hand: single quotes, **no semicolons**, 2-space indentation, no trailing commas.
- JSX attributes use double quotes; string values in JS use single quotes (`src/pages/Review.tsx:7-10`).
- Long data records kept on one line — `src/data/words.ts:5-24`, `src/data/grammar.ts:5-42`, `src/data/dialogues.ts:5-20`.
- Compact conditional/ternary chains accepted in engine logic — `src/engine/srs.ts:14-19`, `src/pages/Write.tsx:70-74`.
- No lint config present (no ESLint/Biome). `tsc -b` via `npm run build` is the only static check.

**Linting:**
- TypeScript strict project references are the enforced gate. `tsconfig.app.json` sets `strict: true`, `noUnusedLocals: true`, `noUnusedParameters: true`, `noFallthroughCasesInSwitch: true`, `isolatedModules: true`, `noEmit: true`, target `ES2022`, `moduleResolution: bundler`, `jsx: react-jsx`. `tsconfig.node.json` mirrors strictness for `vite.config.ts` with `types: ["node"]`.
- Root `tsconfig.json` only references the two child configs; it has no `files`. Add new app code under `src/` (covered by `tsconfig.app.json`) and build tooling under the root (covered by `tsconfig.node.json`).
- No ESLint/Prettier enforced — match the manual style above in new files.

## Import Organization

**Order:**
1. External library imports — `react`, `react-dom/client`, `react-router-dom`, `hanzi-writer`, `idb-keyval` (e.g. `src/main.tsx:1-3`, `src/pages/Write.tsx:1-2`).
2. Internal module imports — components, state, engine, data, ordered roughly by layer then alphabetically (e.g. `src/pages/Review.tsx:2-4` data → state → component; `src/state/LearnerContext.tsx:2-3` types → engine).
3. Side-effect style imports last — `import './styles/app.css'` (`src/main.tsx:14`).

**Path Aliases:**
- None. All internal imports use relative paths (`../types`, `../engine/store`, `./components/WordCard`). Do not introduce aliases without adding them to `tsconfig.app.json`.

**Type-only imports:**
- Use `import type { ... }` for types — `src/engine/srs.ts:1`, `src/engine/store.ts:2`, `src/types.ts` consumers, `src/components/WordCard.tsx:1`, `src/pages/Onboarding.tsx:5`.
- Inline `type` specifier for mixed value/type imports — `import { createContext, ..., type ReactNode } from 'react'` (`src/state/LearnerContext.tsx:1`).

## Error Handling

**Patterns:**
- Pure engine functions return new objects via spread, never mutate inputs — `src/engine/srs.ts:5-25`, all reducers in `src/engine/store.ts`.
- Persistence degrades silently: `loadState()` wraps `idb-keyval` `get` in `try/catch` returning `initialState` on failure (`src/engine/store.ts:20-28`); `saveState()` swallows errors with an inline comment `/* private mode: session-only state */` (`src/engine/store.ts:30-32`). Keep this behavior — do not throw on IndexedDB failure in private mode.
- Merge saved state over defaults with nested settings merge to survive schema additions — `src/engine/store.ts:24`.
- Context misuse throws an explicit error — `useLearner()` throws `'useLearner must be used inside LearnerProvider'` (`src/state/LearnerContext.tsx:53-57`).
- Non-null assertions used where data is guaranteed by seed — `document.getElementById('root')!` (`src/main.tsx:38`), `words.find(...)` (`src/pages/Lesson.tsx:16`). Guard with `??` fallback where data may be missing — `lessons.find(...) ?? lessons[0]` (`src/pages/Lesson.tsx:12`), `dueWords[cursor % ...] ?? words[0]` (`src/pages/Review.tsx:18`).
- Toast messages surface user-facing outcomes — `toast(...)` calls in `src/pages/Review.tsx:22`, `src/pages/Lesson.tsx:27`, `src/components/WordCard.tsx:13`; rendered via `role="status"` in `src/main.tsx:33`.

## Logging

**Framework:** None. No `console.*` calls anywhere in `src/` or `tests/`.

**Patterns:**
- Do not add console logging. User-facing feedback goes through the toast in `LearnerContext` (`src/state/LearnerContext.tsx:13,38`) and inline `role="status"` feedback text (`src/pages/Write.tsx:17,100`).

## Comments

**When to Comment:**
- Explain non-obvious algorithm choices with a one-line preceding comment — SM-2-lite rationale in `src/engine/srs.ts:9`.
- Mark deliberate simplifications with a `ponytail:` comment that names the ceiling and the upgrade trigger — `src/data/words.ts:3`, `src/data/lessons.ts:3`, `vite.config.ts:5`. Keep this convention when adding temporary seeds or shortcuts.
- Comment in Vietnamese for data/domain notes — `src/data/hanzi.ts:1` describes stroke ordering data.
- Inline silence comment for intentional no-op catch — `src/engine/store.ts:31`.
- No JSDoc block comments found; do not add them for simple functions.

**JSDoc/TSDoc:**
- Not used. Type information lives in `src/types.ts` and inline prop annotations rather than doc comments.

## Function Design

**Size:**
- Engine functions short and pure — `src/engine/srs.ts` each function under 12 lines. Reducers in `src/engine/store.ts` under 12 lines each. Page components are the largest units — `src/pages/Write.tsx` (~127 lines), `src/pages/Read.tsx` (~68 lines). Prefer keeping logic in components small and moving reusable mutations into `src/engine/store.ts`.

**Parameters:**
- Inject `now = Date.now()` as a default param in time-dependent pure functions so callers/tests can fix the clock — `src/engine/srs.ts:5,10,23`. Match this when adding scheduling logic.
- Engine state functions take `(state, ...args)` first and return new state — `rateWord(state, wordId, rating)`, `completeLesson(state, lessonId)` (`src/engine/store.ts:44,59`).
- Component props inline as an object type in the signature for small components — `src/components/WordCard.tsx:4`, `src/components/Mascot.tsx:1`. Use a named `interface` when props grow (`LearnerApi` in `src/state/LearnerContext.tsx`).
- Callback props optional when not always needed — `onFlip?: () => void` (`src/components/WordCard.tsx:4`).

**Return Values:**
- Reducers return full new `LearnerState`; no-op returns same reference (`completeLesson` when already complete, `src/engine/store.ts:60`).
- Async persistence returns typed promises — `Promise<LearnerState>` / `Promise<void>` (`src/engine/store.ts:20,30`).
- Components return JSX directly; no explicit return type annotations.

## Module Design

**Exports:**
- Named exports only in `src/` — every component and function uses `export function` / `export const`. No `export default` in app code.
- The sole default export is the Vite config — `export default defineConfig(...)` (`vite.config.ts:6`).
- Shared data exported as typed constants from `src/data/` (`words`, `wordById`, `grammarPoints`, `dialogues`, `strokeLessons`, `lessons`), consumed via named imports in pages.

**Barrel Files:**
- None. Import directly from the defining module (`import { useLearner } from '../state/LearnerContext'`, not from a directory index). Do not add barrel files.

**State module pattern:**
- `src/state/LearnerContext.tsx` holds React state + effects and exposes a `LearnerApi` object via context. All mutations delegate to pure reducers in `src/engine/store.ts` wrapped in `useCallback`. Add new learner mutations as pure functions in `src/engine/store.ts`, then expose a wrapped callback in `LearnerApi`.

**Styling:**
- Global utility-ish classes in `src/styles/app.css` with kebab-case names (`btn-ghost`, `chip-mint`, `card-soft`, `word-hanzi`, `stroke-step`). Reuse these classes before adding new ones.
- Design tokens as CSS custom properties in `src/styles/tokens.css:1-34` (`--primary`, `--mint`, `--space-*`, `--radius-*`, `--shadow-*`, `--text-*`). Dark mode overrides under `@media (prefers-color-scheme: dark)` (`src/styles/tokens.css:36`). Use tokens instead of raw hex values in new styles.
- Small per-element layout overrides via inline `style={{ ... }}` are accepted throughout pages (e.g. `src/pages/Home.tsx:27-33`, `src/pages/Write.tsx:87-99`).

**Accessibility:**
- Add `aria-label` to nav landmarks and non-text controls — `src/components/BottomNav.tsx:13,25`, `src/pages/Write.tsx:94`.
- Mark decorative icons `aria-hidden="true"` — `src/components/BottomNav.tsx:16,29`.
- Provide `role`/`tabIndex`/keyboard handler on clickable non-button elements — `src/components/WordCard.tsx:8-9` (Enter/Space flip).
- Use `role="status"` for live feedback/toasts — `src/main.tsx:33`, `src/pages/Write.tsx:100`.

---

*Convention analysis: 2026-11-29*
