import { expect, type Locator, type Page } from '@playwright/test';

export class BasePage {
  constructor(protected readonly page: Page) {}

  /**
   * Waits for CSS slide-in transitions to finish moving an element into the horizontal viewport.
   */
  async waitUntilInHorizontalViewport(locator: Locator): Promise<void> {
    await expect
      .poll(async () => {
        const box = await locator.first().boundingBox();
        return box ? box.x : -1;
      })
      .toBeGreaterThanOrEqual(0);
  }
}
