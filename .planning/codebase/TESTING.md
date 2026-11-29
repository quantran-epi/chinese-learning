# Testing Patterns

**Analysis Date:** 2026-11-29

## Test Framework

**Runner:**
- Node.js built-in test runner `node:test` (no external test framework installed).
- Config: none. Script defined inline in `package.json:10` — `"test": "node --test tests/*.test.mjs"`.
- Verified on Node v24.16.0 / npm 11.13.0. CI pins Node 22 via `actions/setup-node@v4` (`.github/workflows/deploy.yml:21-25`).

**Assertion Library:**
- `node:assert/strict`, imported as `assert` — `tests/srs.test.mjs:2`. Use strict assertions only; no Chai/Jest expect.

**Run Commands:**
```bash
npm test                              # Run all tests (node --test tests/*.test.mjs)
node --test tests/srs.test.mjs        # Run a single test file
```

No watch mode or coverage script is defined in `package.json`. `node --test --watch` can be used ad hoc. CI runs `npm test` before `npm run build` on every push to `main` (`.github/workflows/deploy.yml:27-28`), so failing tests block deploy.

## Test File Organization

**Location:**
- All tests live in the top-level `tests/` directory, separate from `src/`. Only one test file exists: `tests/srs.test.mjs`.
- Tests are plain `.mjs` (ES modules, matching `"type": "module"` in `package.json:5`), **not** TypeScript. This is deliberate: the runner executes TS-free JS with zero build step.

**Naming:**
- `<module>.test.mjs` mirroring the source module name — `tests/srs.test.mjs` tests `src/engine/srs.ts`.

**Structure:**
```
tests/
└── srs.test.mjs     # mirror of src/engine/srs.ts — node:test + node:assert/strict
```

**Mirror discipline (critical):**
- `tests/srs.test.mjs:4-14` contains a hand-copied JS mirror of `src/engine/srs.ts`. The file header states: *"Mirror of src/engine/srs.ts for a no-build correctness check. Keep both in sync until a TS test runner is added."*
- When changing scheduling logic in `src/engine/srs.ts`, **you must apply the same change to `tests/srs.test.mjs`**, or tests will pass against stale logic. There is no import from `src/` — the mirror is intentional (avoids needing a TS loader).
- Prefer deleting the mirror over adding a second mirror. If a TS-aware runner (tsx/vitest) is adopted, import `src/engine/srs.ts` directly and remove the duplicated functions.

## Test Structure

**Suite Organization:**
```javascript
// tests/srs.test.mjs:1-18
import { test } from 'node:test'
import assert from 'node:assert/strict'

// Mirror of src/engine/srs.ts for a no-build correctness check. Keep both in sync until a TS test runner is added.
const DAY = 86_400_000
const newCard = (wordId, now = Date.now()) => ({ wordId, due: now, intervalDays: 0, ease: 2.5, reps: 0, lapses: 0 })
function schedule(card, rating, now = Date.now()) { /* ... */ }

test('new card is immediately due', () => {
  assert.equal(newCard('w-你好').due, Date.now())
})
```

**Patterns:**
- Flat top-level `test(name, fn)` calls; no `describe()` blocks, no `beforeEach`/`afterEach` hooks, no suites (`ℹ suites 0` in current run).
- Descriptive test names stating behavior — `'again resets interval and counts a lapse'`, `'good grows interval using ease, never below one day'`, `'hard never shortens an established interval'` (`tests/srs.test.mjs:20,29,37`).
- Arrange-act-assert inline: construct a card via spread override of `newCard(...)`, call `schedule(...)`, assert on returned fields (`tests/srs.test.mjs:21-26`).
- No setup/teardown needed: engine functions are pure and take injectable `now` (`src/engine/srs.ts:5,10,23`). The mirror keeps the same default-param signature.

**Assertion style:**
- `assert.equal` for exact values — `tests/srs.test.mjs:17,23-25,30,33,40`.
- `assert.ok` for inequalities and ranges — `tests/srs.test.mjs:26,33-35,41` (e.g. `assert.ok(next.due >= Date.now() + DAY)`).
- No snapshots, no `assert.deepEqual` in current tests. Use `assert.deepStrictEqual` if adding structured-state checks.

## Mocking

**Framework:** None. `node:test` has `mock` support but it is not used.

**Patterns:**
- Time is not mocked. Tests use real `Date.now()` and relative assertions (`>= Date.now() + DAY`) — `tests/srs.test.mjs:17,26`. The `now` parameter exists on both source and mirror for deterministic injection; prefer passing a fixed `now` to new tests over global clock mocking.
- No network, IndexedDB, or DOM mocking exists. `idb-keyval` in `src/engine/store.ts` is not exercised by tests.

**What to Mock:**
- Nothing currently. For future store tests, stub `idb-keyval` `get`/`set` rather than opening a real IndexedDB, since tests run in plain Node.

**What NOT to Mock:**
- Do not mock the SRS functions under test — they are pure. Test them directly.

## Fixtures and Factories

**Test Data:**
```javascript
// tests/srs.test.mjs:6,21,38
const newCard = (wordId, now = Date.now()) => ({ wordId, due: now, intervalDays: 0, ease: 2.5, reps: 0, lapses: 0 })
const card = { ...newCard('w-吃'), intervalDays: 9, reps: 4 }
const card = { ...newCard('w-苹果'), intervalDays: 12 }
```

**Location:**
- Inline in `tests/srs.test.mjs`. No `tests/fixtures/`, no shared factory module, no JSON fixtures.
- Word IDs in tests mirror seed IDs from `src/data/words.ts` (`'w-你好'`, `'w-吃'`, `'w-水'`, `'w-苹果'`) but are just opaque strings to the engine.

## Coverage

**Requirements:** None enforced. No coverage threshold, no `--experimental-test-coverage` script.

**View Coverage:**
```bash
node --test --experimental-test-coverage tests/*.test.mjs
```
This works with the built-in runner but is not wired into `npm test` or CI.

**Current scope:** 4 tests, all passing, covering `newCard`/`schedule` happy paths and one lapse path. `isDue` (`src/engine/srs.ts:23`) is **not** tested. Nothing else in `src/` is tested.

## Test Types

**Unit Tests:**
- Only type present. Scope: pure engine scheduling in `src/engine/srs.ts`, mirrored into `tests/srs.test.mjs`. Approach: native `node:test` + `node:assert/strict`, no build step.

**Integration Tests:**
- None. `src/engine/store.ts` reducers (`rateWord`, `completeLesson`, `touchStreak`, `toggleSaved`, `loadState`/`saveState`) have no tests. `src/state/LearnerContext.tsx` provider/hooks have no tests.

**E2E Tests:**
- None. No Playwright, Cypress, or Puppeteer dependency in `package.json`. No E2E config or spec files.

**Browser verification:**
- UI behavior is verified manually via Chrome DevTools MCP against `npm run dev` (running the app in a real browser, exercising routes/Write/Review/Profile flows). This is the current substitute for E2E — no automated browser test exists yet.
- When adding UI features, verify in-browser via Chrome DevTools MCP until an automated browser harness is introduced.

## Common Patterns

**Async Testing:**
- Not used. All current tests are synchronous. Engine functions are synchronous; only `src/engine/store.ts` persistence is async, and it is untested.
- For future async tests, use `test('...', async () => { ... })` with `await` — native runner supports it without extra config.

**Error Testing:**
- Not used. No `assert.throws` in current tests.
- Future candidate: `useLearner()` misuse error (`src/state/LearnerContext.tsx:55`) requires a React test environment that does not yet exist — defer until a React testing setup is added.

## Adding a New Test

1. Add a `test(name, () => { ... })` block to `tests/srs.test.mjs` for scheduling changes; keep the mirror functions at the top in sync with `src/engine/srs.ts`.
2. For a new pure module under `src/engine/`, create `tests/<module>.test.mjs` with the same import style (`node:test`, `node:assert/strict`) and a mirrored or directly-inlined implementation. `npm test`'s `tests/*.test.mjs` glob picks it up automatically.
3. Run `npm test` and confirm all pass before pushing — CI gate in `.github/workflows/deploy.yml:27`.

---

*Testing analysis: 2026-11-29*
