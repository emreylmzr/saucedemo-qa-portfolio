---
name: fuzzing-security-agent
description: >-
  Verifies route access controls, post-logout session invalidation, cookie cleanup, and safe
  XSS/injection handling across user input forms.
---

# Security & Fuzz Testing

- Attempt direct navigation to protected routes (`/inventory.html`, `/cart.html`, checkout steps) without authentication and after logout.
- Confirm session cookies (`session-username`) are cleared cleanly upon logout.
- Submit XSS and SQLi vectors (`<script>`, event-handler attributes, quote-escape probes) into checkout inputs while monitoring `page.on('dialog')` and `pageerror` to guarantee inert plain-text escaping.
