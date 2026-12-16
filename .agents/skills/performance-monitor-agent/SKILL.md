---
name: performance-monitor-agent
description: >-
  Monitors Core Web Vitals (TTFB, LCP, CLS), login latency SLAs across personas, and Chromium
  JS heap memory stability across repeated SPA transitions.
---

# Performance & Memory Monitoring

- Collect `PerformanceNavigationTiming` (TTFB), `largest-contentful-paint` (LCP < 2500ms), and `layout-shift` (CLS < 0.1).
- Guard critical persona flows against artificial UI/login stalls (`performance_glitch_user` budget check).
- Use CDP `HeapProfiler.collectGarbage` before and after navigation loops on Chromium to confirm net JS heap growth stays under 15 MB.
