---
name: test-authoring-agent
description: >-
  Authors maintainable Playwright TypeScript tests adhering strictly to Page Object Models,
  testId/role-first locators, custom fixtures, and zero arbitrary sleeps.
---

# Playwright Test Authoring Rules

- Keep selectors inside `src/pages/` Page Objects; specs should invoke domain actions and assert outcomes.
- Prioritize `getByTestId` (mapped to `data-test`) -> `getByRole` -> `getByLabel` -> explicit `Locator.or(...)` fallback unions inside page objects.
- Never introduce `waitForTimeout()`, `pause()`, or static sleep calls.
- Load environment URLs and credentials strictly from `src/config/env.ts`; never inline secrets in spec files.
- Annotate confirmed open application defects with `test.fail()` referencing `docs/BUG_REPORTS.md` instead of weakening assertions.
