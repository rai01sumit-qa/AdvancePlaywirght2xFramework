# AGENTS.md

Playwright + TypeScript test automation framework (early scaffold stage). Target app flavor: SauceDemo (see page object names).

## Read this first: repo reality vs README

The README describes features that **do not exist yet** (fixtures, utils, env config, data readers, Allure setup). Trust the code, not the README. As of now:

- `src/pages/` — only real code; `BasePage.ts` plus 7 empty 0-byte page files (LoginPage, InventoryPage, CartPage, Checkout*, ItemDetailPage).
- `src/api/`, `src/config/`, `src/fixtures/`, `src/testdata/`, `src/utils/`, `src/tests/` — empty (`.gitkeep` only).
- `docs/`, `rules/`, `.commandcode/` — empty placeholders.
- Deps installed but unused so far: dotenv, @faker-js/faker, ajv, csv-parse, xlsx, winston, allure-playwright.

## Known breakage (do not "fix" silently without checking with the user)

1. **Test discovery is broken.** `playwright.config.ts` sets `testDir: './tests'`, but `tests/example.spec.ts` was deleted and the only spec now lives at `e2e/example.spec.ts`. `npx playwright test` reports "No tests found". To make tests run, either change `testDir` to `'./e2e'` or put specs back under `tests/`. CI (`.github/workflows/playwright.yml`) has the same problem.
2. **Typecheck is broken.** `typescript` is not a devDependency, so `npx tsc` fetches TS 6.x, which hard-errors on the repo's `tsconfig.json` (`moduleResolution: "node"` and `baseUrl` are deprecated). Pin TS 5.x (`npm i -D typescript@^5`) or modernize the tsconfig before relying on `tsc --noEmit`.
3. **`src/pages/BasePage.ts` does not compile**: `class BasePage extends Page` — Playwright's `Page` is an interface; use `implements` or composition (hold a `page: Page` field, the usual POM pattern).

## Commands

No npm scripts exist (`package.json` scripts is empty) — invoke Playwright directly:

- `npx playwright test` — all tests (currently finds none, see above)
- `npx playwright test <file>` — single spec file
- `npx playwright test -g "<title>"` — single test by title
- `npx playwright test --project=chromium` — one browser (config also defines `firefox`, `webkit`)
- `npx playwright show-report` — open HTML report
- First-time setup: `npx playwright install --with-deps`

Config defaults: `fullyParallel: true`, retries 2 on CI / 0 locally, workers 1 on CI, `html` reporter, `trace: 'on-first-retry'`.

## Conventions

- Path aliases (tsconfig): `@api/*`, `@config/*`, `@fixtures/*`, `@pages/*`, `@testdata/*`, `@utils/*` → `src/*`. Playwright resolves these natively; new code should use them instead of relative paths.
- POM: locators and page actions belong in `src/pages/` classes, not in specs. Shared setup/teardown belongs in `src/fixtures/` (when created, import `test` from the fixture, not from `@playwright/test`).
- Env vars: `.env` is gitignored; dotenv loading in `playwright.config.ts` is present but **commented out** — uncomment it if specs need `process.env` values at config time.
- `tsconfig.json` `include` covers only `src/**` and `playwright.config.ts` — spec dirs outside `src/` are not typechecked by tsc.

## CI

`.github/workflows/playwright.yml` (push/PR to main/master): `npm ci` → `npx playwright install --with-deps` → `npx playwright test`, uploads `playwright-report/` artifact (30 days).
