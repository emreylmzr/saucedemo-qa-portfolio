# QA Engineering Core Instructions

This repository serves as a modular Playwright QA automation showcase targeting Swag Labs (SauceDemo). Any AI coding assistant or contributor working in this workspace should adhere to the engineering rules below.

## Core Testing Architecture

1. **Layered Coverage**
   - Keep pure arithmetic and data generation fast and isolated under `tests/unit/`.
   - Encapsulate DOM selectors and interaction logic inside Page Object Models (`src/pages/`), never inside spec assertions.
   - Share browser setup and page instances cleanly through custom fixtures (`tests/fixtures/`).

2. **Locator & Synchronization Discipline**
   - Prefer Swag Labs `data-test` attributes (`page.getByTestId(...)`), followed by semantic roles (`getByRole`, `getByLabel`) and `Locator.or(...)` fallbacks inside page objects, using `BasePage` transition helpers where CSS animations occur.
   - Never use `page.waitForTimeout()` or static sleeps. Rely on Playwright web-first assertions and URL/state predicates.

3. **Monetary & State Precision**
   - Always calculate item subtotals, tax rates, and totals in integer cents (`src/utils/checkout-math.ts`) to prevent floating-point rounding discrepancies.

4. **Known Product Defects (`test.fail()`)**
   - Never relax assertions or delete failing checks to hide real application bugs. Mark confirmed known defects (`problem_user`, `performance_glitch_user`, `error_user`, `visual_user`) with `test.fail()` and reference the corresponding ID in `docs/BUG_REPORTS.md`.

5. **Security & Secret Hygiene**
   - Never commit `.env` files, personal credentials, tokens, or trace artifacts.
   - Always read passwords and environment targets from `src/config/env.ts`.
   - Maintain negative route-guard and input-sanitization checks alongside functional E2E paths.

6. **Verification Gate**
   - Before marking any task complete, run `npm run check` and the relevant Playwright projects (`unit`, `desktop-chrome`, `desktop-firefox`, `desktop-webkit`, `mobile-chrome`) cleanly.
