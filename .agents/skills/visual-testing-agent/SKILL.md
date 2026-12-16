---
name: visual-testing-agent
description: >-
  Audits desktop, tablet, and mobile layouts for horizontal overflow, broken image dimensions,
  clipped drawers/buttons, and WCAG 2.1 AA critical violations.
---

# Visual, Responsive & Accessibility Auditor

- Validate `document.documentElement.scrollWidth <= window.innerWidth` across `1280x720` and `390x844`.
- Confirm navigation drawers and action buttons sit cleanly within viewport bounding boxes (`boundingBox()`).
- Run `AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa']).analyze()` on primary user views and enforce zero critical violations.
