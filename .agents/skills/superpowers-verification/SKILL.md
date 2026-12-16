---
name: superpowers-verification
description: >-
  Requires fresh post-edit execution of typecheck and relevant Playwright suites before reporting
  any task or QA milestone complete.
---

# Verification Before Completion

Never declare tests passing or work complete from memory or cached runs:
1. Run `npm run typecheck` and confirm exit code `0`.
2. Execute the affected Playwright projects after the final edit and inspect `test-results/results.json`.
3. Report exact observed pass, fail, expected-fail (`test.fail()`), and skip counts honestly.
