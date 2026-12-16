# Swag Labs (SauceDemo) QA Automation Portfolio

Playwright + TypeScript QA automation showcase targeting [Swag Labs (SauceDemo)](https://www.saucedemo.com). Designed with clean Page Object separation, integer-cent monetary math checks, WCAG 2.1 AA accessibility scanning, Core Web Vitals & memory leak audits, chaos asset-failure injection, and route security guards.

## Architecture & Highlights

- **Page Object Model (`src/pages/`)**: `BasePage` provides transition/viewport-settle helpers while page classes apply priority-ordered `Locator.or()` fallbacks (`data-test` -> semantic role -> placeholder), with zero hardcoded `waitForTimeout` sleeps.
- **Static Quality Gates**: Strict TypeScript (`tsc --noEmit`) + ESLint (`eslint-plugin-playwright`, `--max-warnings=0`) enforced locally via `npm run check` and in CI.
- **Multi-Layer Coverage (`tests/`)**:
  - `unit/`: Exact integer-cent tax/total rounding and synthetic data/fuzz factories.
  - `web/`: Smoke/auth, sorting, product details, E2E checkout reconciliation, known persona defect assertions (`test.fail()`), Axe WCAG 2.1 AA checks, responsive geometry, CWV/JS heap monitoring, and blocked-image chaos testing.
  - `security/`: Unauthenticated route bypass blocking, post-logout replay rejection, cookie teardown, and XSS input inertness.
- **Cross-Browser & Mobile Matrix**: Configured across `desktop-chrome`, `desktop-firefox`, `desktop-webkit`, and `mobile-chrome` (`390x844`).
- **Secret Hygiene**: `.env` is excluded in `.gitignore`. Runtime configuration is loaded from environment variables in `src/config/env.ts` and GitHub Actions Secrets in `.github/workflows/playwright-qa.yml`.

## CI/CD & Live Report Deployment

The GitHub Actions workflow ([playwright-qa.yml](.github/workflows/playwright-qa.yml)) runs a three-stage pipeline:
1. **`unit-and-typecheck`**: Runs `npm ci` and `npm run check` (`typecheck`, `eslint --max-warnings=0`, `unit`) on every push and pull request.
2. **`e2e-and-quality-gates`**: Executes Chrome, Firefox, WebKit, and Mobile Chrome suites when `SAUCEDEMO_PASSWORD` is configured in **Settings -> Secrets and variables -> Actions**, uploading `playwright-report` (14-day retention) and failure traces (`playwright-traces`).
3. **`deploy-report`**: On pushes to `main` or `master`, automatically publishes the latest Playwright HTML report to GitHub Pages (enable **Settings -> Pages -> Source: GitHub Actions**).

## Repository Layout

```text
saucedemo-qa-portfolio/
├── .github/workflows/playwright-qa.yml   # CI quality gates + GitHub Pages HTML report CD
├── .agents/skills/                       # Portable QA agent playbooks & standards
├── docs/                                 # Test strategy, RTM matrix & bug reports
├── src/
│   ├── config/                           # Env loader & SauceDemo persona definitions
│   ├── pages/                            # Base, Login, Inventory, Cart & Checkout POMs
│   └── utils/                            # Checkout cent math, network guard, synthetic data
├── tests/
│   ├── fixtures/app.fixture.ts           # Shared POM & authenticated inventory fixtures
│   ├── unit/                             # Pure unit & math checks
│   ├── web/                              # Functional, persona, A11Y, CWV & chaos suites
│   └── security/                         # Route guards, session teardown & XSS checks
├── .editorconfig
├── .env.example
├── AGENTS.md
├── eslint.config.mjs
├── package.json
├── playwright.config.ts
└── tsconfig.json
```

## Quick Start

1. Install dependencies and Playwright browsers:
   ```bash
   npm install
   npx playwright install chromium firefox webkit
   ```
2. Configure local environment variables:
   ```bash
   cp .env.example .env
   ```
   Open `.env` and populate `SAUCEDEMO_PASSWORD` with the demo password displayed on the [Swag Labs login screen](https://www.saucedemo.com).
3. Run typecheck, Playwright lint rules, unit checks, and full suite:
   ```bash
   npm run check
   npm test
   ```

## Documentation

- [Test Strategy](docs/TEST_STRATEGY.md)
- [Requirements Traceability Matrix](docs/RTM_MATRIX.md)
- [Known Defects & Bug Reports](docs/BUG_REPORTS.md)
