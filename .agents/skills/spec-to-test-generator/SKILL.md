---
name: spec-to-test-generator
description: >-
  Converts user stories, acceptance criteria, and persona rules into happy-path, negative,
  boundary-value, and security scenarios before implementation.
---

# Spec to Test Generator

Given a feature spec or user story:
1. Identify involved user personas, routes, and state transitions.
2. Derive at least one happy path, one negative validation case, and one boundary/edge scenario per acceptance criterion.
3. Separate fast pure logic (unit) from multi-step UI flows (E2E) so the test pyramid remains balanced.
4. Output deterministic scenario titles mapped directly to RTM requirement IDs.
