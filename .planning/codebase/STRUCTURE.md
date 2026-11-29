# Codebase Structure

**Analysis Date:** 2026-11-29

## Directory Layout

```text
chinese-learning-app/
├── .github/
│   └── workflows/       # GitHub Actions deploy to Pages
│       └── deploy.yml
├── .planning/
│   ├── codebase/        # GSD codebase maps (this directory)
│   └── sketches/        # Design sketches, 15 × 3 variants (excluded from scope)
├── public/
│   ├── favicon.svg      # Browser favicon
│   └── icons/           # PWA icons (192/512 SVG)
│       ├── icon-192.svg
│       └── icon-512.svg
├── src/
│   ├── components/      # Shared UI components (3 files)
│   ├── data/            # Static curriculum seed data (5 files)
│   ├── engine/          # State transitions + SRS + persistence (2 files)
│   ├── pages/           # Route-level screens (7 files)
│   ├── state/           # React context provider (1 file)
│   ├── styles/          # CSS (2 files)
│   ├── main.tsx         # Application entry point
│   ├── types.ts         # Shared domain types
│   └── vite-env.d.ts    # Vite + PWA client type references
├── tests/
│   └── srs.test.mjs     # Node built-in tests for SRS math
├── .gitignore
├── README.md
├── index.html           # HTML shell + font links
├── package.json         # Dependencies and scripts
├── package-lock.json
├── tsconfig.json        # Root TS config (references)
├── tsconfig.app.json    # App TS config (strict)
├── tsconfig.node.json   # Vite config TS config
├── tsconfig.app.tsbuildinfo  # Generated TS build cache
├── tsconfig.node.tsbuildinfo # Generated TS build cache
└── vite.config.ts       # Vite + React + PWA config
```

## Directory Purposes

**`src/`:**
- Purpose: All application source code.
- Contains: Entry point, domain types, state, engine, data, pages, components, styles.
- Key files: `src/main.tsx`, `src/types.ts`, `src/state/LearnerContext.tsx`

**`src/pages/`:**
- Purpose: Route-level screen components. One component per route.
- Contains: Named-export React function components, each returning `<div className="app stack">`.
- Key files: `src/pages/Home.tsx`, `src/pages/Lesson.tsx`, `src/pages/Review.tsx`, `src/pages/Write.tsx`, `src/pages/Read.tsx`, `src/pages/Profile.tsx`, `src/pages/Onboarding.tsx`

**`src/components/`:**
- Purpose: Reusable UI shared across pages.
- Contains: Navigation components, word flashcard, mascot SVG.
- Key files: `src/components/BottomNav.tsx` (exports both `BottomNav` and `SideNav`), `src/components/WordCard.tsx`, `src/components/Mascot.tsx`

**`src/state/`:**
- Purpose: Global learner state via React context.
- Contains: Provider and typed hook.
- Key files: `src/state/LearnerContext.tsx`

**`src/engine/`:**
- Purpose: Framework-agnostic domain logic and persistence.
- Contains: Pure transition functions and IndexedDB wrapper.
- Key files: `src/engine/store.ts`, `src/engine/srs.ts`

**`src/data/`:**
- Purpose: Committed seed curriculum content. No runtime fetching.
- Contains: Typed arrays, one per content type.
- Key files: `src/data/words.ts`, `src/data/lessons.ts`, `src/data/grammar.ts`, `src/data/dialogues.ts`, `src/data/hanzi.ts`

**`src/styles/`:**
- Purpose: Global CSS and design tokens. Imported once from `src/main.tsx`.
- Contains: Two plain CSS files (no CSS modules, no preprocessor).
- Key files: `src/styles/app.css`, `src/styles/tokens.css`

**`public/`:**
- Purpose: Static assets copied verbatim into build output.
- Contains: Favicon and PWA icon SVGs.
- Key files: `public/favicon.svg`, `public/icons/icon-192.svg`, `public/icons/icon-512.svg`

**`tests/`:**
- Purpose: Node built-in test files, no build step.
- Contains: `.test.mjs` files.
- Key files: `tests/srs.test.mjs`

**`.github/workflows/`:**
- Purpose: CI/CD.
- Contains: Single deploy workflow.
- Key files: `.github/workflows/deploy.yml`

## Key File Locations

**Entry Points:**
- `src/main.tsx`: React root, `HashRouter`, `LearnerProvider`, route table, service worker registration
- `index.html`: HTML shell with `#root`, viewport meta, Google Fonts
- `vite.config.ts`: Vite build + PWA plugin config

**Configuration:**
- `package.json`: Scripts (`dev`, `build`, `preview`, `test`) and dependencies
- `tsconfig.json`: Root project references
- `tsconfig.app.json`: Strict app compiler options, `jsx: react-jsx`, `moduleResolution: bundler`
- `tsconfig.node.json`: Config for `vite.config.ts`
- `.github/workflows/deploy.yml`: Build with `VITE_BASE_PATH`, deploy `dist/`
- `.gitignore`: Ignored files

**Core Logic:**
- `src/state/LearnerContext.tsx`: Global state provider, actions, autosave, toast
- `src/engine/store.ts`: State reducers, IndexedDB load/save with key `learner-v1`
- `src/engine/srs.ts`: SM-2-lite scheduler (`newCard`, `schedule`, `isDue`)
- `src/types.ts`: All shared interfaces and unions

**Testing:**
- `tests/srs.test.mjs`: Mirrored scheduler tests via `node:test` + `node:assert/strict`

**Content:**
- `src/data/words.ts`: 20 seed words plus `wordById` Map
- `src/data/lessons.ts`: 2 seed lessons with 7 exercises
- `src/data/grammar.ts`: 5 grammar points
- `src/data/dialogues.ts`: 2 dialogues
- `src/data/hanzi.ts`: 4 stroke-order lessons with Vietnamese hints

## Naming Conventions

**Files:**
- Components/pages: PascalCase `.tsx` (`src/pages/Home.tsx`, `src/components/WordCard.tsx`)
- Data/engine/state logic: lowercase `.ts` (`src/engine/srs.ts`, `src/data/words.ts`) except `LearnerContext.tsx` (contains JSX)
- Styles: lowercase `.css` (`src/styles/app.css`, `src/styles/tokens.css`)
- Tests: `<module>.test.mjs` (`tests/srs.test.mjs`)
- Config: lowercase with dots (`vite.config.ts`, `tsconfig.app.json`)

**Directories:**
- Lowercase plural nouns: `src/pages/`, `src/components/`, `src/data/`, `src/engine/`, `src/state/`, `src/styles/`, `tests/`, `public/`

**Exports:**
- Named exports only; no default exports in app code (`src/main.tsx` has no default export)
- Third-party imports may be default (`HanziWriter` in `src/pages/Write.tsx:2`)

## Where to Add New Code

**New page / route:**
- Implementation: add `src/pages/<Name>.tsx` with a named export returning `<div className="app stack">`
- Register route: add `<Route>` in `src/main.tsx:23-32`; add `<BottomNav />` alongside if it is a main tab
- Add nav entry: update `items` array in `src/components/BottomNav.tsx:3-9`
- Styles: add classes to `src/styles/app.css` (prefer utility classes over inline styles)
- Tests: no page test harness exists

**New shared component:**
- Implementation: `src/components/<Name>.tsx`, named export
- Use typed props from `src/types.ts` where applicable
- Import into pages via relative path `../components/<Name>`

**New domain type:**
- Add to `src/types.ts`; import with `import type` in consumers (pattern used throughout `src/data/` and `src/engine/`)

**New state action:**
- Add pure transition to `src/engine/store.ts`
- Add wrapper callback to `LearnerApi` interface and `LearnerProvider` in `src/state/LearnerContext.tsx`
- Consume via `useLearner()` in pages

**New curriculum content:**
- Add static typed array in `src/data/` following existing module shape (e.g. `export const <items>: <Type>[] = [...]`)
- Add index Map if lookup by id is needed (see `wordById` in `src/data/words.ts:27`)
- Import directly in the page that renders it; no service layer

**New engine logic:**
- Keep functions pure in `src/engine/`; pass `now` as an optional parameter for testability (see `src/engine/srs.ts`)
- Mirror into `tests/srs.test.mjs` until a TS test runner exists, or introduce a shared JS module

**New test:**
- Add `tests/<name>.test.mjs` using `node:test`; picked up by `npm test` glob in `package.json:10`

**New static asset:**
- Put in `public/` and reference with absolute path (`/favicon.svg`)
- Add to `includeAssets` in `vite.config.ts:12` and workbox `globPatterns` if it should be precached

## Special Directories

**`public/`:**
- Purpose: Static files served at root, copied to `dist/`
- Generated: No
- Committed: Yes

**`dist/`:**
- Purpose: Vite build output deployed by `.github/workflows/deploy.yml`
- Generated: Yes
- Committed: No (excluded from scope)

**`.planning/sketches/`:**
- Purpose: Design sketches with per-sketch READMEs and `MANIFEST.md`
- Generated: No
- Committed: Yes
- Note: Excluded from this analysis scope

**`.planning/codebase/`:**
- Purpose: GSD codebase maps consumed by planning/execution commands
- Generated: Yes (by `/gsd-map-codebase`)
- Committed: Yes

**`node_modules/`:**
- Purpose: Installed dependencies
- Generated: Yes
- Committed: No (excluded from scope)

---

*Structure analysis: 2026-11-29*
