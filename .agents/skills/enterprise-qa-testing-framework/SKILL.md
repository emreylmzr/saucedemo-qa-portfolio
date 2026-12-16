---
name: enterprise-qa-testing-framework
description: >-
  Core multi-discipline QA methodology covering unit math, boundary validation, smoke checks,
  API/network guards, E2E journeys, performance budgets, responsive geometry, WCAG accessibility,
  security vectors, and chaos resilience.
---

# Multi-Discipline QA Testing Framework

Apply these quality layers across every application feature before signing off a release:

1. **Unit & Financial Math**: Verify pure calculations (integer cents, tax rounding, sorting comparators) offline in milliseconds.
2. **Smoke & Persona Health**: Confirm baseline journeys load cleanly with zero uncaught errors, broken assets, or layout shifts.
3. **Negative & Boundary Analysis (BVA)**: Exercise empty, whitespace, oversized, unicode, and out-of-range inputs alongside required field errors.
4. **End-to-End Business Flows**: Test complete user journeys (catalog -> cart -> checkout -> confirmation) through Page Objects.
5. **Network & Contract Observation**: Assert HTTP status codes, broken asset detection, and latency thresholds passively via network listeners.
6. **Accessibility (WCAG 2.1 AA)**: Run `axe-core` and keyboard traversal (`Tab`/`Enter`) across Desktop and Mobile breakpoints.
7. **Responsive & Visual Integrity**: Check desktop (`1280x720`) and mobile (`390x844`) viewports for horizontal overflow or clipped interactive elements.
8. **Security & Route Guards**: Validate direct-URL protection, session teardown on logout, and XSS/injection input rendering safety.
9. **Performance & Memory**: Measure TTFB, LCP, CLS, and post-GC JS heap deltas across repeated SPA navigation.
10. **Chaos Resilience**: Simulate blocked third-party/image assets and ensure graceful fallback without uncaught page errors.
