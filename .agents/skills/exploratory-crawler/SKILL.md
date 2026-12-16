---
name: exploratory-crawler
description: >-
  Systematically exercises application routes, filters, edge states, and persona accounts while
  capturing console errors, broken media, and UI defects.
---

# Exploratory Crawler

When surveying routes or persona accounts:
1. Attach `attachNetworkGuard(page)` before navigation to capture `console.error`, `pageerror`, and HTTP `>= 400` responses passively.
2. Exercise sorting, empty-cart states, item removal, and direct URL entries.
3. Verify broken-image states via `auditPageLayout(page)` (including duplicate placeholder art across distinct products).
4. Re-test every anomaly twice before documenting it in `docs/BUG_REPORTS.md`.
