---
name: self-healing-agent
description: >-
  Recovers broken Playwright selectors safely by inspecting DOM accessibility trees and updating
  POM fallback chains rather than masking genuine product bugs.
---

# Self-Healing Selector Workflow

When a locator stops matching:
1. Determine whether the failure reflects an actual application defect (missing UI element, broken state) or a harmless DOM/attribute refactor.
2. If it is a product defect, preserve the failing assertion and file/verify the bug report.
3. If it is a selector drift, update the corresponding Page Object in `src/pages/` using resilient role/test-id `.or()` fallbacks and re-run the affected spec across Chromium, Firefox, and WebKit.
