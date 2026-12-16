---
name: root-cause-analyst
description: >-
  Diagnoses test failures using traces, network logs, DOM state, and deterministic re-runs to
  separate application bugs, selector drift, and environment issues.
---

# Root Cause Analysis

1. Reproduce the failure cleanly on a targeted single-worker run before concluding root cause.
2. Inspect Playwright traces (`trace.zip`), console logs, and failed screenshot evidence.
3. Classify the defect strictly as `Application Bug`, `Test/Selector Issue`, or `Environment/Network`, and capture concrete reproduction steps.
