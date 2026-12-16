---
name: api-contract-agent
description: >-
  Validates passive HTTP responses, asset integrity, and client-side monetary invariants where
  frontend state relies on network or local storage boundaries.
---

# Network & Contract Verification

- Fail smoke and E2E flows automatically on unexpected HTTP `>= 400` responses via `attachNetworkGuard`.
- Verify client-side calculated order subtotals, tax percentages, and totals against `calculateOrderTotals()` down to exact integer cents.
- When testing fault tolerance, intercept specific asset types via `page.route()` to validate degraded-state behavior without crashing core flows.
