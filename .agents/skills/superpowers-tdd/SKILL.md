---
name: superpowers-tdd
description: >-
  Enforces red-green-refactor discipline whenever adding test utilities, calculation helpers, or
  bug-reproduction specs.
---

# Test-Driven Development Workflow

1. **Red**: Write a failing test demonstrating either missing coverage or an expected defect before writing helper or implementation code.
2. **Green**: Implement the minimal clean change required to pass the test (`npm run typecheck` + targeted Playwright spec).
3. **Refactor**: Deduplicate logic into shared Page Objects or pure helpers while keeping all checks green.
