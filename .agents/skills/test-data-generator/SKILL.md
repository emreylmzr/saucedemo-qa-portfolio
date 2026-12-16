---
name: test-data-generator
description: >-
  Produces deterministic, isolated synthetic customer payloads, boundary strings, and
  non-destructive security test vectors via src/utils/test-data-factory.ts.
---

# Synthetic Test Data Generator

- Use `buildSyntheticCustomer()` for checkout identities so test runs remain isolated and repeatable.
- Cover boundary classes defined in `BOUNDARY_STRINGS` (empty, whitespace, single character, unicode, 256-char overflow).
- Keep all test payloads generic and free of personally identifiable information (PII).
