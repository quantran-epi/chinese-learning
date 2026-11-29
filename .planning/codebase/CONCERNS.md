# Codebase Concerns

**Analysis Date:** 2026-11-29

Scope: full repo excluding `node_modules/`, `dist/`, `.planning/sketches/`. App is ~1250 LOC across `src/` plus one 42-line test. It is an explicitly labeled seed demo, not a full zero-to-HSK4 product; `README.md:33-35` states this. Below, "feature gap" means the repo cannot claim the HSK4 goal in `README.md:3` without new work.

## Tech Debt

**Seed-only content vs HSK4 goal:**
- Issue: All content is hand-authored TypeScript seed data. `src/data/words.ts:4-25` has 20 words (12 HSK1, 4 HSK2, 2 HSK3, 2 HSK4) vs ~2000 HSK3.0 words. `src/data/lessons.ts:4-22` has 2 lessons, both HSK1, vs a full HSK1-4 sequence. `src/data/grammar.ts:3-44` has 5 points vs 339. `src/data/dialogues.ts:3-22` has 2 dialogues. `src/data/hanzi.ts:9-58` has stroke data for 4 characters vs 400. `src/pages/Read.tsx:6-12` hardcodes a single 4-token reading text as `shortText`.
- Files: `src/data/words.ts`, `src/data/lessons.ts`, `src/data/grammar.ts`, `src/data/dialogues.ts`, `src/data/hanzi.ts`, `src/pages/Read.tsx`
- Impact: `src/pages/Home.tsx:9` falls back to `lessons[0]` for every learner, so HSK2/3/4 learners always get the same HSK1 lesson. `src/pages/Home.tsx:37-45` marks lower levels "Xong" purely from `state.level`, never from `completedLessons` — choosing HSK4 at onboarding declares HSK1-3 complete with zero study. The "Zero đến HSK4" promise in `README.md:3` and `index.html:7` is unmet.
- Fix approach: Introduce generated `src/data/*.json` + a build-time validation script (id uniqueness, HSK range, pinyin presence, stroke count), keep TS files as typed loaders. Gate "next lesson" on `completedLessons` and level, with a real authored sequence per level.

**SRS mirror test drift:**
- Issue: `tests/srs.test.mjs:4-14` hand-copies `newCard` and `schedule` from `src/engine/srs.ts:5-21` with a comment "Keep both in sync until a TS test runner is added." There is no TS test runner in `package.json:6-11`; `npm test` runs only `node --test tests/*.test.mjs`. Any change to production scheduling is not validated.
- Files: `tests/srs.test.mjs`, `src/engine/srs.ts`, `package.json`
- Impact: Silent regressions in the core learning algorithm; false green CI (`/.github/workflows/deploy.yml:27` runs `npm test` before build).
- Fix approach: Add a TS-aware runner (e.g. `tsx --test` or Vitest) as a dev dependency and import `src/engine/srs.ts` directly; delete the mirror. Keep `Node`'s built-in runner only if compiling TS to a temp dir first.

**Duplicate navigation and chip/tab code:**
- Issue: `src/components/BottomNav.tsx` defines one `items` array (lines 3-9) then renders nearly identical `NavLink` markup twice — `BottomNav` lines 14-18 and `SideNav` lines 27-31 — differing only by icon line-break and CSS class. `src/pages/Read.tsx:22-24` builds chip tabs inline; `src/pages/Profile.tsx:18-20` and `src/pages/Home.tsx:37-45` repeat HSK chip patterns; the level list `[1,2,3,4]` is hardcoded in `src/pages/Home.tsx:37`, `src/pages/Profile.tsx:18`, `src/pages/Onboarding.tsx:24`, and `src/types.ts:1`.
- Files: `src/components/BottomNav.tsx`, `src/pages/Read.tsx`, `src/pages/Profile.tsx`, `src/pages/Home.tsx`, `src/pages/Onboarding.tsx`, `src/types.ts`
- Impact: Style/behavior changes must be applied in 2-5 places; drift already visible (`Read` tabs vs `Profile` chips use different active-state logic).
- Fix approach: Extract one internal `NavItems` renderer parameterized by `className`/`showIconOnOwnLine`, and shared `Chip`/`Tabs`/`HskPicker` components in `src/components/`. Export `HSK_LEVELS` from `src/types.ts`.

**No error boundary:**
- Issue: No `ErrorBoundary`, `componentDidCatch`, or `react-error-boundary` anywhere. `src/main.tsx:38-44` mounts the whole app without a catch. Unguarded `!` assertions exist at `src/pages/Lesson.tsx:16` (`words.find(...)!`) and array indexing at `src/pages/Write.tsx:20` (`strokeLessons[index]`) plus `src/pages/Write.tsx:40` (`item.strokes[stroke]`).
- Files: `src/main.tsx`, `src/pages/Lesson.tsx`, `src/pages/Write.tsx`, `src/engine/srs.ts`
- Impact: A bad exercise `wordId`, a missing stroke entry, or a HanziWriter failure produces a blank screen with no recovery. PWA offline users have no fallback UI.
- Fix approach: Add a minimal class-based boundary around `<Routes>` in `src/main.tsx` with a Vietnamese fallback card and a "reload" action; validate data at load instead of relying on `!`.

**No i18n layer:**
- Issue: Every UI string is hardcoded Vietnamese in JSX (`src/pages/*.tsx`, `src/components/*.tsx`), and all `meaning`/`explanation`/`exampleMeaning` fields in `src/data/*.ts` are Vietnamese. Locale fixed at `index.html:2` (`lang="vi"`) and `vite.config.ts:17` (`manifest.lang: 'vi'`).
- Files: `src/pages/`, `src/components/`, `src/data/`, `index.html`, `vite.config.ts`
- Impact: Adding English or other UI languages requires touching every component; no path to localized content meanings.
- Fix approach: Only add if a second language is actually planned; otherwise keep Vietnamese-only by design and delete the label "no i18n" from risk list. If planned, use a flat `src/i18n/vi.ts` dictionary + `useI18n()` and move data meanings into per-locale JSON.

**No content pipeline:**
- Issue: No JSON data files, no generator script, no schema validation, no import tooling. `README.md:35` explicitly says a content pipeline is needed before claiming full HSK4; `README.md:39` lists it as backlog #1.
- Files: `src/data/`, `README.md`, `package.json`
- Impact: Scaling to 2000 words / 400 chars / 339 grammar points by hand-editing TS arrays is error-prone; no way to verify pinyin tone marks, duplicate IDs, or stroke counts.
- Fix approach: Author in JSON under `src/data/`, validate with a small script wired into `npm test` and `npm run build`, generate `wordById`-style indexes at module load as today.

## Known Bugs

**Onboarding daily goal is discarded:**
- Symptoms: User picks 5/10/20 minutes; `Profile.tsx:11` still displays the default `dailyGoalMinutes: 10` from `src/engine/store.ts:9`. No code writes `dailyGoalMinutes` anywhere.
- Files: `src/pages/Onboarding.tsx:34`, `src/pages/Profile.tsx:11`, `src/engine/store.ts:9`, `src/types.ts:49`
- Trigger: Complete onboarding at `src/pages/Onboarding.tsx:33-35` — handler sets `reminders` and emits a toast but never sets the goal.
- Workaround: None in UI. Fix: add a `setDailyGoal` action in `LearnerContext` and call it in the handler.

**"Streak" is not consecutive and uses UTC:**
- Symptoms: `Home.tsx:17` and `Profile.tsx:13-14` render `streakDays.length` as "Chuỗi N ngày" / "ngày liên tiếp". `src/engine/store.ts:34-42` only checks whether today's ISO date is already present; it never verifies adjacency and never resets on a missed day. `new Date().toISOString().slice(0,10)` uses UTC, so local-day rollover is wrong for non-UTC users.
- Files: `src/engine/store.ts:34-42`, `src/pages/Home.tsx:17`, `src/pages/Profile.tsx:13`
- Trigger: Study on day 1 and day 30 → UI reports a 2-day streak. Study at 23:30 local in UTC+7 → streak credited to tomorrow's UTC date.
- Workaround: None. Fix: derive local date via `getFullYear()/getMonth()/getDate()`, compute consecutive run ending today/yesterday, and store a single `lastActiveDate` + count instead of an unbounded array.

**Read page "Lưu" button is a no-op:**
- Symptoms: `src/pages/Read.tsx:41` renders a "Lưu" button that only calls `toast('Đã lưu từ')`; `saveWord` is never invoked. No word is added to `state.savedWords`.
- Files: `src/pages/Read.tsx:1-4`, `src/pages/Read.tsx:41`, `src/components/WordCard.tsx:13`
- Trigger: Story tab → tap any token → tap "Lưu". Toast says saved; `src/pages/Profile.tsx:34` count stays unchanged.
- Workaround: Use `Review` page and the star button in `WordCard`. Fix: model `shortText` tokens as `Word` records (or map to existing `words` by hanzi) and call `saveWord(word.id)`.

**Pinyin toggle has no visual effect:**
- Symptoms: `src/pages/Read.tsx:30-32` toggles `settings.pinyinByDefault`, but the story tokens render only `t.hanzi` (line 37), grammar examples always render `e.pinyin` (line 51), and dialogues always render `line.pinyin` (line 61). Only the button label changes.
- Files: `src/pages/Read.tsx:26-62`, `src/state/LearnerContext.tsx:43-44`, `src/types.ts:59`
- Trigger: Toggle "Pinyin: bật/tắt" on the story tab.
- Workaround: None. Fix: gate pinyin `<div>` rendering on `state.settings.pinyinByDefault`, or remove the setting if the design intends pinyin always on.

**Favicon breaks on GitHub Pages subpath:**
- Symptoms: `index.html:8` uses absolute `href="/favicon.svg"`. `vite.config.ts:7` sets `base` to `VITE_BASE_PATH` (e.g. `/<repo>/`), and manifest icons at `vite.config.ts:25-26` use relative paths. On Pages the favicon 404s.
- Files: `index.html:8`, `vite.config.ts:7`, `vite.config.ts:25-26`, `.github/workflows/deploy.yml:30`
- Trigger: Deploy to `https://<user>.github.io/<repo>/`.
- Workaround: None. Fix: use `href="./favicon.svg"` (Vite rewrites relative base correctly).

**Flaky SRS test:**
- Symptoms: `tests/srs.test.mjs:16-18` asserts exact equality between `newCard(...).due` and a separate `Date.now()` call. Crossing a millisecond boundary makes this fail.
- Files: `tests/srs.test.mjs:16-18`, `src/engine/srs.ts:5-7`
- Trigger: Rare timing during `npm test`. Fix: pass a fixed `now` to `newCard` and assert against it.

**Dead conditional in Lesson feedback:**
- Symptoms: `src/pages/Lesson.tsx:49` uses `className={`card-soft ${correct ? '' : ''}`}` — both branches identical.
- Files: `src/pages/Lesson.tsx:49`
- Impact: Harmless but signals unfinished styling; fix to `className="card-soft"` or add the intended correct/incorrect modifier.

## Security Considerations

**Third-party font CDN undermines offline guarantee:**
- Risk: `index.html:9-11` loads Google Fonts CSS and font files at runtime from `fonts.googleapis.com` / `fonts.gstatic.com`. `vite.config.ts:30` precaches only locally bundled `woff2` files, so remote fonts are never cached by Workbox. The app advertises offline use (`index.html:7`, `README.md:3`) but a cold offline start loses typography and makes a third-party network call on every online load (privacy/tracking).
- Files: `index.html:9-11`, `vite.config.ts:29-33`, `src/styles/app.css`
- Current mitigation: None. Recommendations: self-host the two font families under `public/fonts/` with `@font-face` and let Workbox precache them, or drop to system font stack. Add a `Content-Security-Policy` meta in `index.html` restricting script/style/font sources if external fonts remain.

**Auto-update can interrupt in-progress work:**
- Risk: `src/main.tsx:16` calls `registerSW({ immediate: true })` and `vite.config.ts:11` sets `registerType: 'autoUpdate'`. A new deploy reloads the page without warning; quiz state lives only in React local state (`src/pages/Lesson.tsx:13-14`, `src/pages/Review.tsx:15-16`, `src/pages/Write.tsx:14-17`), so an in-progress exercise is lost.
- Files: `src/main.tsx:16`, `vite.config.ts:11`, `src/pages/Lesson.tsx`, `src/pages/Review.tsx`, `src/pages/Write.tsx`
- Current mitigation: SRS ratings persist immediately via `LearnerContext` → `saveState`, but ungraded progress does not. Recommendations: switch to `prompt` registration with an in-app "update available" toast, or persist session cursor/phase alongside `LearnerState`.

**Silent data loss on load failure:**
- Risk: `src/engine/store.ts:20-32` swallows all `get`/`set` errors and returns or writes nothing. Corrupted IndexedDB data or a private-mode failure silently resets the learner to `initialState`, wiping progress with no notice.
- Files: `src/engine/store.ts:20-32`, `src/state/LearnerContext.tsx:24-30`
- Current mitigation: `try/catch` prevents crashes. Recommendations: surface a recoverable error state in `LearnerContext`, keep a versioned backup key before overwriting, and add migration logic for `learner-v1` (`store.ts:5` has a version in the name but no migration).

**No authentication or server-side secret surface:** No auth, API keys, or backend exist; state is local IndexedDB via `idb-keyval` (`src/engine/store.ts:1-5`). No secret files present. Risk limited to local device access and the external font request above.

## Performance Bottlenecks

**Eager loading of all pages and HanziWriter:**
- Problem: `src/main.tsx:5-11` statically imports all seven pages; `src/pages/Write.tsx:2-6` statically imports `hanzi-writer` and four JSON char-data files. Everything lands in the initial bundle, which `vite.config.ts:30` precaches wholesale.
- Files: `src/main.tsx:5-11`, `src/pages/Write.tsx:2-10`, `vite.config.ts:30`
- Cause: No `React.lazy`/dynamic import, no route-based code splitting.
- Improvement path: Lazy-load `Write` (and its HanziWriter + char data) via `React.lazy` with a small `<Suspense>` fallback. For 400 future chars, switch `charDataLoader` (`src/pages/Write.tsx:29`) to dynamic `import()` of individual char JSON plus an on-demand fetch, not a static map.

**Unbounded re-render/persist loop:**
- Problem: `src/state/LearnerContext.tsx:28-30` fires `saveState(state)` on every state change, and every consumer gets a fresh context value object on each render. Each rating writes the entire `LearnerState` (including `history` up to 2000 entries) to IndexedDB.
- Files: `src/state/LearnerContext.tsx:46-50`, `src/engine/store.ts:30-32`, `src/engine/store.ts:49`
- Cause: No debounce, no memoized context value, no partial persistence.
- Improvement path: `useMemo` the context value and debounce persistence (e.g. 300 ms) or persist slices independently; compact `history` more aggressively.

## Fragile Areas

**`src/pages/Write.tsx` HanziWriter lifecycle:**
- Files: `src/pages/Write.tsx:22-34`, `src/pages/Write.tsx:36-78`
- Why fragile: Effect recreation depends on `item.char`, but imperative animations/quizzes reference `stroke` from closures; `w.cancelQuiz()` on cleanup does not cancel `animateCharacter` from `watchAll()`. Cleanup wipes `node.innerHTML` outside React. `charDataLoader` returns `undefined` via `done?.(charData[char])` for any char not in the 4-entry map (line 10), which can throw inside HanziWriter.
- Safe modification: Keep writer creation keyed on `item.char`; store the HanziWriter instance in a ref and cancel all animations (`cancelQuiz()` plus any animation handle) before teardown; validate `charData[char]` before calling `done`. Add a test that all `strokeLessons` chars have char data.
- Test coverage: None.

**`src/state/LearnerContext.tsx` hydration:**
- Files: `src/state/LearnerContext.tsx:19-30`, `src/engine/store.ts:20-28`
- Why fragile: `ready` gates persistence but not rendering; pages render `initialState` for one frame before hydration. `React.StrictMode` (`src/main.tsx:39`) double-invokes effects in dev, so `loadState()` runs twice and the later resolution can overwrite a fast user action.
- Safe modification: Guard mutations until `ready`, or render a loading shell when `!ready`; make `loadState` idempotent/cancellable on unmount.
- Test coverage: None.

**`src/pages/Review.tsx` cursor math:**
- Files: `src/pages/Review.tsx:15-18`, `src/pages/Review.tsx:30`
- Why fragile: `cursor % Math.max(1, dueWords.length)` wraps to a previously graded card when `dueWords` shrinks mid-session; with zero due words it falls back to `words[0]` and lets the user grade it repeatedly. The progress bar uses total cards seen over total words, not session progress, so its label is misleading.
- Safe modification: Track a queue of due word IDs captured at session start and advance through it by index; compute progress from `gradedCount / queueLength`.
- Test coverage: None.

## Scaling Limits

**SRS history and streak arrays:**
- Current capacity: `src/engine/store.ts:49` caps `history` at 2000 reviews; `src/engine/store.ts:41` caps `streakDays` at 365 entries.
- Limit: After ~2000 reviews older logs are dropped (no aggregate stats possible); after one year of daily study the streak array silently truncates from the front. With 2000 words, 2000 reviews is roughly one pass — far too small for long-term analytics.
- Scaling path: Store per-day aggregates (`{date, reviews, correct}`) and a computed streak number; keep raw logs in a separate rotated key or drop them after aggregation.

**Word-count growth in static imports:**
- Current capacity: 20 words in `src/data/words.ts`, all statically imported into `Home`, `Lesson`, `Review`, `Profile`, `WordCard`.
- Limit: At 2000 words, `wordById` (`src/data/words.ts:27`) is still fine, but `src/pages/Review.tsx:17` filters the full array every render and every page ships the full dataset in the precached bundle.
- Scaling path: Pre-index due cards in `LearnerState`, paginate/virtualize saved-word lists, and load word data lazily per HSK level.

## Dependencies at Risk

**`@types/node ^26.6.11` vs Node 22 CI:**
- Risk: `package.json:21` requests Node 26 type definitions while `.github/workflows/deploy.yml:24` pins Node 22 and `vite.config.ts:7` uses `process.env`. Type/runtime mismatch can hide API availability errors.
- Impact: Builds may type-check against APIs absent in CI runtime.
- Migration plan: Pin `@types/node` to `^22` to match the workflow, or upgrade CI to Node 26.

**No TS test runner:**
- Risk: `package.json:10` test script only runs `.mjs` files; TypeScript engine code is untested directly (see SRS mirror drift above).
- Impact: CI green does not mean production code correct.
- Migration plan: Add `tsx`/Vitest as devDependency; migrate `tests/srs.test.mjs` to import `src/engine/srs.ts`.

**`react-router-dom ^7.1.0` caret on a major version:** Future 7.x minors may change behavior; `HashRouter` usage (`src/main.tsx:3,40`) should be locked with an integration test once tests exist. Low immediate risk.

## Missing Critical Features

**Audio / TTS:** `src/types.ts:67` declares exercise type `'listen'`, but no exercise uses it (`src/data/lessons.ts` uses only `choice`/`pinyin`/`translate`/`arrange`), and no `Audio`, `speechSynthesis`, or audio assets exist. `settings.sound` (`src/types.ts:58`, toggled at `src/pages/Profile.tsx:25`) is dead — no code reads it. Blocks listening comprehension and native pronunciation.

**Speaking / ASR:** No `SpeechRecognition` usage anywhere. `README.md:41` lists ASR scoring as backlog #3; no retry-formative flow exists. Blocks speaking practice.

**400 handwriting characters:** Only 4 chars in `src/data/hanzi.ts` and the hardcoded `charData` map at `src/pages/Write.tsx:10`. No free-form whole-character-from-memory mode; `README.md:40` backlog #2.

**Graded reader HSK1-4:** `src/pages/Read.tsx:6-12` has one 4-token text with no tap-to-lookup into real `Word` data and a fake save action (see Known Bugs). `README.md:42` backlog #4.

**Exam simulator HSK4:** Not present; `README.md:43` backlog #5.

**FSRS / adaptive scheduling:** `src/engine/srs.ts` is SM-2-lite; no FSRS, no difficulty stability modeling; `README.md:44` backlog #6.

**Full HSK3.0 content and pipeline:** See Tech Debt above and `README.md:35,39`.

## Test Coverage Gaps

**Only SRS mirror unit test exists:**
- What's not tested: `src/engine/store.ts` (`loadState` merge/migration, `rateWord`, `touchStreak`, `completeLesson`, `toggleSaved`), all seven pages, routing in `src/main.tsx`, `LearnerContext` hydration/persistence, HanziWriter integration, PWA/offline behavior, favicon path on subpath deploy. No component or DOM tests; no `@testing-library/*` in `package.json`.
- Files: `tests/srs.test.mjs` (only test file), `src/engine/store.ts`, `src/`, `index.html`, `vite.config.ts`
- Risk: The two real bugs above (discarded daily goal, fake save button) and the streak logic bug would be caught by minimal component/reducer tests. CI currently verifies only a copy of scheduling math.
- Priority: High for `store.ts` reducers and streak logic; Medium for `Review`/`Read` interactions; Low for PWA/E2E until features stabilize.

**No E2E tests:**
- What's not tested: Full onboarding → lesson → review → writing flow on mobile and desktop viewports; service worker install/update; deployment under a subpath `base`.
- Files: `tests/`, `.github/workflows/deploy.yml`
- Risk: Navigation duplication (`src/components/BottomNav.tsx`) and absolute favicon path escape unit-level checks.
- Priority: Medium; add a single Playwright smoke test covering the primary flow and the Pages subpath base once the content pipeline lands.

---

*Concerns audit: 2026-11-29*
