import { Page, Locator, expect } from '@playwright/test';
import { Logger } from '../utils/logger';

/**
 * BasePage - Enterprise POM foundation
 * All page objects extend this class
 */
export abstract class BasePage {
  protected readonly page: Page;
  protected readonly logger: Logger;
  protected readonly timeout = 30000;

  constructor(page: Page, pageName: string = 'BasePage') {
    this.page = page;
    this.logger = new Logger(pageName);
  }

  /**
   * Navigate to a specific URL
   */
  async goto(url: string): Promise<void> {
    this.logger.info(`Navigating to: ${url}`);
    await this.page.goto(url, { waitUntil: 'domcontentloaded', timeout: 60000 });
    await this.page.waitForLoadState('networkidle', { timeout: 15000 }).catch(() => {});
  }

  /**
   * Wait for element visible with logging
   */
  async waitForVisible(locator: Locator, name: string = 'element'): Promise<void> {
    this.logger.debug(`Waiting for visible: ${name}`);
    await expect(locator).toBeVisible({ timeout: this.timeout });
  }

  /**
   * Safe click with retry
   */
  async safeClick(locator: Locator, name: string = 'element'): Promise<void> {
    this.logger.info(`Clicking: ${name}`);
    await locator.waitFor({ state: 'visible', timeout: this.timeout });
    await locator.scrollIntoViewIfNeeded();
    await locator.click({ timeout: this.timeout });
  }

  /**
   * Safe fill with clear
   */
  async safeFill(locator: Locator, value: string, name: string = 'field'): Promise<void> {
    this.logger.info(`Filling ${name}: ${value.replace(/./g, '*').substring(0, 8)}...`);
    await locator.waitFor({ state: 'visible', timeout: this.timeout });
    await locator.clear();
    await locator.fill(value);
  }

  /**
   * Select option by visible text
   */
  async selectByText(locator: Locator, text: string): Promise<void> {
    await locator.selectOption({ label: text });
  }

  /**
   * Take timestamped screenshot
   */
  async screenshot(name: string): Promise<Buffer> {
    const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
    const filename = `${name}-${timestamp}.png`;
    this.logger.info(`Screenshot: ${filename}`);
    return await this.page.screenshot({ 
      fullPage: true,
      path: `screenshots/${filename}`
    });
  }

  /**
   * Verify page title contains text
   */
  async verifyTitleContains(text: string): Promise<void> {
    await expect(this.page).toHaveTitle(new RegExp(text, 'i'), { timeout: this.timeout });
    this.logger.info(`Title verified contains: ${text}`);
  }

  /**
   * Verify URL contains text
   */
  async verifyUrlContains(text: string): Promise<void> {
    await expect(this.page).toHaveURL(new RegExp(text), { timeout: this.timeout });
    this.logger.info(`URL verified contains: ${text}`);
  }

  /**
   * Wait for network idle
   */
  async waitForStable(): Promise<void> {
    await this.page.waitForLoadState('networkidle', { timeout: 15000 }).catch(() => {});
    await this.page.waitForTimeout(500); // stability buffer
  }

  /**
   * Handle iframes - OpenEMR uses heavy iframe architecture
   * Fixed for Playwright 1.49+ strict typing
   */
  async getFrame(nameOrUrl: string | RegExp) {
    let frame = null;
    if (typeof nameOrUrl === 'string') {
      frame = this.page.frame({ name: nameOrUrl }) || this.page.frame({ url: nameOrUrl });
    } else {
      // RegExp case – name lookup does not accept RegExp, use url only
      frame = this.page.frame({ url: nameOrUrl });
    }
    if (!frame) {
      this.logger.warn(`Frame not found: ${String(nameOrUrl)}, searching all frames...`);
      const frames = this.page.frames();
      this.logger.debug(`Available frames: ${frames.map(f => f.name() + ' | ' + f.url()).join(' ; ')}`);
    }
    return frame;
  }

  /**
   * Dismiss any popup / alert
   */
  async dismissAlertIfPresent(): Promise<void> {
    this.page.once('dialog', async dialog => {
      this.logger.warn(`Dialog dismissed: ${dialog.message()}`);
      await dialog.dismiss().catch(() => {});
    });
  }

  /**
   * Get current timestamp for unique data
   */
  getTimestamp(): string {
    return new Date().toISOString().replace(/[-:T.Z]/g, '').substring(0, 14);
  }

  /**
   * Log current page state for debugging
   */
  async logPageState(): Promise<void> {
    const url = this.page.url();
    const title = await this.page.title();
    this.logger.debug(`PAGE STATE => Title: "${title}" | URL: ${url}`);
  }
}
