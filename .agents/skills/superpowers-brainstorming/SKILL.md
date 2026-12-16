---
name: superpowers-brainstorming
description: >-
  Clarifies scope, user personas, edge cases, and verification criteria before authoring new QA
  automation modules or refactoring suite architecture.
---

# Design & Risk Review First

Before writing new test suites:
1. Map all affected user personas (`standard`, `locked`, `problem`, `performance`, `error`, `visual`).
2. Identify potential monetary rounding, state-sync, responsive, or authorization edge cases.
3. Decide which layer (`unit`, `web`, `security`, `mobile` viewport) gives the fastest, most reliable signal.
