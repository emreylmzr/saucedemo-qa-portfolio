# Test Strategy — Swag Labs (SauceDemo) QA Suite

## 1. Purpose & Scope
This portfolio suite validates the Swag Labs e-commerce storefront (`https://www.saucedemo.com`) across functional, non-functional, security, and cross-browser layers. Rather than limiting automation to happy-path UI scripts, the repository demonstrates how a structured test pyramid isolates business rules, surfaces known persona regressions with `test.fail()`, and prevents false positives.

## 2. Test Pyramid & Layer Ownership

| Layer | Location | Execution Speed | Scope |
|---|---|---|---|
| Unit | `tests/unit/` | Milliseconds | Integer-cent tax/total rounding, price parsing, synthetic boundary factories |
| Smoke & Auth | `tests/web/smoke-and-auth.spec.ts` | Seconds | Login validation, locked-out blocking, console/HTTP error guard, logout cookie cleanup |
| E2E & BVA | `tests/web/e2e-checkout-and-sorting.spec.ts` | Seconds | 4 sort orders, product detail flow, multi-item checkout tax accuracy, cart badge sync, missing checkout field validation |
| Persona Defects | `tests/web/personas-and-known-defects.spec.ts` | Seconds | Deterministic defect detection for `problem_user`, `performance_glitch_user`, `error_user`, and `visual_user` using `test.fail()` |
| A11Y & Responsive | `tests/web/a11y-and-responsive.spec.ts` | Seconds | `@axe-core/playwright` (`wcag2a`/`wcag2aa`), keyboard navigation, desktop & mobile viewport layout |
| Performance & Chaos | `tests/web/performance-and-chaos.spec.ts` | Seconds | TTFB/LCP/CLS budgets, Chromium CDP JS heap audit, blocked image CDN fault tolerance |
| Security | `tests/security/auth-guard-and-xss.spec.ts` | Seconds | Unauthenticated direct-route blocking, post-logout replay prevention, XSS/SQLi input inertness |

## 3. Cross-Browser & Viewport Matrix
- **Desktop Chrome (`1280x720`)**: Full functional, accessibility, security, heap, and chaos coverage.
- **Desktop Firefox (`1280x720`) & Desktop WebKit (`1280x720`)**: Core auth, sorting, cart sync, and checkout flow parity.
- **Mobile Chrome (`390x844`, Pixel 7 profile)**: Smoke auth, WCAG audit, horizontal overflow check, and drawer geometry.

## 4. Environment & Secret Management
All runtime URLs, demo usernames, and passwords load from `.env` (gitignored) or CI secrets via `src/config/env.ts`. Source-controlled files never store plaintext credentials.
