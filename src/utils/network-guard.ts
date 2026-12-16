import type { Page, Response } from '@playwright/test';

export interface NetworkAuditReport {
  consoleErrors: string[];
  policyNotices: string[];
  pageErrors: string[];
  failedRequests: Array<{ url: string; method: string; failure: string; pageUrl: string }>;
  httpErrors: Array<{ status: number; url: string; method: string }>;
  slowResources: Array<{ method: string; url: string; durationMs: number }>;
}

/**
 * Attaches passive runtime listeners for console errors, uncaught exceptions,
 * failed network calls, HTTP >= 400 responses, and latency budget overruns.
 */
export function attachNetworkGuard(page: Page, latencyBudgetMs = 2000): NetworkAuditReport {
  const report: NetworkAuditReport = {
    consoleErrors: [],
    policyNotices: [],
    pageErrors: [],
    failedRequests: [],
    httpErrors: [],
    slowResources: [],
  };

  page.on('console', (msg) => {
    if (msg.type() === 'error') {
      const text = msg.text();
      // Chromium logs a Permissions-Policy notice for legacy unload listeners on hosted sites.
      if (text.includes('Permissions policy violation')) {
        report.policyNotices.push(`[${page.url()}] ${text}`);
      } else {
        report.consoleErrors.push(`[${page.url()}] ${text}`);
      }
    }
  });

  page.on('pageerror', (err) => {
    report.pageErrors.push(`[${page.url()}] ${err.message}`);
  });

  page.on('requestfailed', (req) => {
    report.failedRequests.push({
      url: req.url(),
      method: req.method(),
      failure: req.failure()?.errorText || 'unknown',
      pageUrl: page.url(),
    });
  });

  page.on('response', (res: Response) => {
    const req = res.request();
    const timing = req.timing();
    const durationMs = Math.round(timing.responseEnd - timing.requestStart);
    if (timing.responseEnd > 0 && durationMs > latencyBudgetMs) {
      report.slowResources.push({ method: req.method(), url: res.url(), durationMs });
    }

    if (res.status() >= 400) {
      report.httpErrors.push({ status: res.status(), url: res.url(), method: req.method() });
    }
  });

  return report;
}

export function requirePresent<T>(value: T | null | undefined, label: string): T {
  if (value === null || value === undefined) {
    throw new Error(`Expected ${label} to be present.`);
  }
  return value;
}

/**
 * Intercepts SauceDemo's broken third-party Backtrace beacon (shipped with placeholder token=TOKEN)
 * so external 401 telemetry noise does not mask real first-party HTTP or console errors.
 */
export async function stubThirdPartyTelemetry(page: Page): Promise<void> {
  await page.route('https://events.backtrace.io/**', (route) =>
    route.fulfill({ status: 204, body: '' }),
  );
}

export async function auditPageLayout(page: Page) {
  // Wait for in-flight image fetches to settle so incomplete downloads are not misreported as broken.
  await page
    .waitForFunction(() => Array.from(document.images).every((img) => img.complete), {
      timeout: 10_000,
    })
    .catch(() => {});

  return page.evaluate(() => {
    const hasHorizontalOverflow = document.documentElement.scrollWidth > window.innerWidth;
    const brokenImages = Array.from(document.images)
      .filter((img) => !img.complete || img.naturalWidth === 0)
      .map((img) => img.src);

    return {
      hasHorizontalOverflow,
      scrollWidth: document.documentElement.scrollWidth,
      innerWidth: window.innerWidth,
      brokenImages,
    };
  });
}
