# Technology Stack

**Analysis Date:** 2026-11-29

## Languages

**Primary:**
- TypeScript 5.7.3 (`typescript` in `package.json`) — all application code in `src/`, plus `vite.config.ts`; strict mode with `noUnusedLocals`/`noUnusedParameters` in `tsconfig.app.json`
- TSX/JSX — React components in `src/components/`, `src/pages/`, `src/state/LearnerContext.tsx`, `src/main.tsx`; `jsx: "react-jsx"` in `tsconfig.app.json`

**Secondary:**
- JavaScript (ESM `.mjs`) — test file `tests/srs.test.mjs`; uses `node:test` and `node:assert/strict`
- CSS — `src/styles/app.css`, `src/styles/tokens.css` (plain CSS, no preprocessor; `@import` in `app.css`)
- JSON — static content/character data under `src/data/` and `hanzi-writer-data/你.json` etc.; config in `package.json`, `tsconfig*.json`

## Runtime

**Environment:**
- Node.js 22 — pinned in `.github/workflows/deploy.yml` (`actions/setup-node@v4`, `node-version: 22`)
- Browser runtime bundled by Vite; output is a static PWA in `dist/`. `package.json` declares `"type": "module"`.

**Package Manager:**
- npm — `npm ci`/`npm install` in `README.md` and `.github/workflows/deploy.yml`
- Lockfile: present — `package-lock.json` (lockfileVersion 3)

## Frameworks

**Core:**
- React 19 (`react ^19.0.0`, resolved 19.3.1) + React DOM 19 (`react-dom ^19.0.0`, resolved 19.3.1) — UI, entry in `src/main.tsx` via `createRoot` + `StrictMode`
- React Router DOM 7 (`react-router-dom ^7.1.0`, resolved 7.18.7) — client routing with `HashRouter`; routes defined in `src/main.tsx`, nav links in `src/components/BottomNav.tsx`

**Testing:**
- `node:test` built into Node.js 22 — `npm test` runs `node --test tests/*.test.mjs` (`package.json`); suite in `tests/srs.test.mjs`
- `node:assert/strict` — assertions in `tests/srs.test.mjs`
- No React/Vitest/Jest test runner present

**Build/Dev:**
- Vite 6.4.1 (`vite` pinned exact in `package.json`) — dev server (`npm run dev`), build (`tsc -b && vite build`), preview (`npm run preview`); config in `vite.config.ts`
- `@vitejs/plugin-react ^4.3.4` (resolved 4.7.0) — React JSX transform in `vite.config.ts`
- `vite-plugin-pwa ^1.2.0` (resolved 1.3.0) — service worker + web manifest generation in `vite.config.ts`; types via `vite-plugin-pwa/client` in `src/vite-env.d.ts`
- TypeScript project references — root `tsconfig.json` references `tsconfig.app.json` (src) and `tsconfig.node.json` (vite config); both `noEmit: true`

## Key Dependencies

**Critical:**
- `hanzi-writer ^3.7.3` (resolved 3.7.3) — stroke-order rendering and handwriting quiz; `HanziWriter.create(...)` / `quiz(...)` in `src/pages/Write.tsx`
- `hanzi-writer-data ^2.0.1` (resolved 2.0.1) — bundled per-character stroke JSON, imported statically in `src/pages/Write.tsx` (`你.json`, `好.json`, `我.json`, `学.json`) and served via a `charDataLoader`
- `idb-keyval ^6.2.2` (resolved 6.3.0) — IndexedDB persistence of learner state; `get`/`set` in `src/engine/store.ts` under key `learner-v1`
- `react-router-dom ^7.1.0` — `HashRouter` chosen so GitHub Pages needs no SPA 404 rule (see `ponytail:` comment in `vite.config.ts` and `README.md`)

**Infrastructure:**
- `vite-plugin-pwa ^1.2.0` — `registerType: 'autoUpdate'`, `navigateFallback: 'index.html'`, precache glob for `js,css,html,svg,woff2,json`; `registerSW({ immediate: true })` in `src/main.tsx`
- `@types/node ^26.6.11`, `@types/react ^19.0.0`, `@types/react-dom ^19.0.0` — dev type packages in `package.json`
- `tsconfig.app.tsbuildinfo`, `tsconfig.node.tsbuildinfo` — incremental build artifacts present in repo root

## Configuration

**Environment:**
- Single env var read: `process.env.VITE_BASE_PATH` in `vite.config.ts` (line 7), defaulting to `'/'`. CI sets `VITE_BASE_PATH=/${{ github.event.repository.name }}/` in `.github/workflows/deploy.yml`.
- No `.env` files present; no `import.meta.env` usage in `src/`
- Config examples: `vite.config.ts` (Vite + PWA), `tsconfig.json` (references), `tsconfig.app.json` (src compiler options), `tsconfig.node.json` (config compiler options), `.github/workflows/deploy.yml` (CI/CD)

**Build:**
- `npm run build` = `tsc -b && vite build` (`package.json`) → static `dist/`
- Base path injection via `VITE_BASE_PATH` as above; hash routing avoids server-side rewrite rules
- `index.html` loads Google Fonts (Nunito, Noto Sans SC) via `fonts.googleapis.com` / `fonts.gstatic.com`; PWA precache covers bundled assets only

## Platform Requirements

**Development:**
- Node.js 22 (CI version; npm lockfile v3), npm
- `npm install`, then `npm run dev`, `npm test`, `npm run build` per `README.md`

**Production:**
- Static hosting on GitHub Pages via `.github/workflows/deploy.yml` (`actions/checkout@v4`, `actions/setup-node@v4`, `actions/configure-pages@v5`, `actions/upload-pages-artifact@v3`, `actions/deploy-pages@v4`)
- Output: offline-capable PWA in `dist/`, installed service worker, client-side `HashRouter` (no SPA fallback rule needed)
- Browser needs IndexedDB for persistence; `src/engine/store.ts` degrades to in-memory/session-only state on storage errors

---

*Stack analysis: 2026-11-29*
