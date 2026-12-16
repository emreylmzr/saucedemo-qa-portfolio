# Requirements Traceability Matrix (RTM)

| Req ID | Feature / Risk Area | Test Spec & Location | Layer | Browser Coverage |
|---|---|---|---|---|
| `RTM-01` | Integer-cent subtotal, 8% sales tax & total rounding | `tests/unit/checkout-math.spec.ts` | Unit | Node / Unit |
| `RTM-02` | Boundary strings & non-PII synthetic data generation | `tests/unit/test-data-factory.spec.ts` | Unit | Node / Unit |
| `RTM-03` | Standard user login & passive console/network/broken-image guard | `tests/web/smoke-and-auth.spec.ts` | Smoke | Chrome, Firefox, WebKit, Mobile Chrome |
| `RTM-04` | Locked-out user & invalid/empty login feedback | `tests/web/smoke-and-auth.spec.ts` | Negative / Auth | Chrome, Firefox, WebKit, Mobile Chrome |
| `RTM-05` | Logout clears `session-username` cookie cleanly | `tests/web/smoke-and-auth.spec.ts` | Session / Auth | Chrome, Firefox, WebKit, Mobile Chrome |
| `RTM-06` | Catalog sorting (`A-Z`, `Z-A`, `Low-High`, `High-Low`) | `tests/web/e2e-checkout-and-sorting.spec.ts` | Functional E2E | Chrome, Firefox, WebKit |
| `RTM-07` | Full checkout workflow + tax reconciliation + cart reset | `tests/web/e2e-checkout-and-sorting.spec.ts` | Functional E2E | Chrome, Firefox, WebKit |
| `RTM-08` | Cart removal, Continue Shopping & Reset App State synchronization | `tests/web/e2e-checkout-and-sorting.spec.ts` | State Sync | Chrome, Firefox, WebKit |
| `RTM-09` | Checkout Step 1 missing/boundary input validation | `tests/web/e2e-checkout-and-sorting.spec.ts` | Negative / BVA | Chrome, Firefox, WebKit |
| `RTM-10` | Persona defect capture (`BUG-SD-001`..`BUG-SD-005`) | `tests/web/personas-and-known-defects.spec.ts` | Regression | Chrome |
| `RTM-11` | WCAG 2.1 AA automated audit, keyboard Tab+Enter & mobile layout bounds | `tests/web/a11y-and-responsive.spec.ts` | A11Y / Responsive | Chrome, Mobile Chrome |
| `RTM-12` | Core Web Vitals (`TTFB`, `LCP`, `CLS`) & Chromium heap growth audit | `tests/web/performance-and-chaos.spec.ts` | Performance / Memory | Chrome |
| `RTM-13` | Asset CDN outage fault tolerance (`**/*.jpg` aborted) | `tests/web/performance-and-chaos.spec.ts` | Chaos | Chrome |
| `RTM-14` | Direct-URL auth guard, post-logout replay & XSS payload inertness | `tests/security/auth-guard-and-xss.spec.ts` | Security | Chrome |
| `RTM-15` | Product detail page price accuracy, cart addition & back navigation | `tests/web/e2e-checkout-and-sorting.spec.ts` | Functional E2E | Chrome, Firefox, WebKit |
