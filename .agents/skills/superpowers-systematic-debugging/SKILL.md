---
name: superpowers-systematic-debugging
description: >-
  Requires evidence-based root-cause analysis from traces, network logs, and DOM snapshots before
  editing selectors or claiming an application bug.
---

# Systematic Debugging

Never apply speculative patches or silent workarounds when a test fails:
1. Capture the exact Playwright error, trace (`retain-on-failure`), and network/console output.
2. Verify whether a locator actually changed or if a real persona/functional bug blocked the UI state.
3. Prove the root cause on a clean targeted run before changing POMs or filing a bug card.
