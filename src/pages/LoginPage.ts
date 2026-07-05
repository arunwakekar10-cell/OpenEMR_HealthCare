import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from './BasePage';
import { config, Credentials } from '../support/config';

/**
 * LoginPage - OpenEMR Login POM
 * URL: https://demo.openemr.io/openemr/interface/login/login.php
 */
export class LoginPage extends BasePage {
  // Locators - based on OpenEMR 7.x demo
  private readonly usernameInput: Locator;
  private readonly passwordInput: Locator;
  private readonly languageSelect: Locator;
  private readonly loginButton: Locator;
  private readonly logoImage: Locator;
  private readonly loginForm: Locator;
  private readonly errorMessage: Locator;

  constructor(page: Page) {
    super(page, 'LoginPage');
    
    // Primary locators - OpenEMR uses authUser and clearPass
    this.usernameInput = page.locator('input[name="authUser"]').first()
      .or(page.getByLabel('Username', { exact: true }))
      .or(page.locator('#authUser'))
      .or(page.locator('input[id*="authUser"]'));
    
    this.passwordInput = page.locator('input[name="clearPass"]').first()
      .or(page.getByLabel('Password', { exact: true }))
      .or(page.locator('#clearPass'));
    
    this.languageSelect = page.locator('select[name="languageChoice"]')
      .or(page.getByLabel('Language'));
    
    this.loginButton = page.getByRole('button', { name: /login/i })
      .or(page.locator('button[type="submit"]'))
      .or(page.locator('#login-button'));
    
    this.logoImage = page.locator('img[src*="logo"]');
    this.loginForm = page.locator('form[name="login_form"]').or(page.locator('form').first());
    this.errorMessage = page.locator('.alert-danger, .text-danger, [class*="error"]');
  }

  /**
   * Navigate to login page
   */
  async navigate(): Promise<void> {
    await this.goto(config.loginUrl);
    await this.verifyLoginPageLoaded();
  }

  /**
   * Verify login page is loaded
   */
  async verifyLoginPageLoaded(): Promise<void> {
    await this.waitForVisible(this.usernameInput, 'Username Input');
    await expect(this.passwordInput).toBeVisible();
    await expect(this.loginButton).toBeVisible();
    await this.verifyTitleContains('OpenEMR Login');
    this.logger.info('✅ Login page loaded successfully');
  }

  /**
   * Perform login with credentials
   */
  async login(credentials: Credentials): Promise<void> {
    this.logger.info(`Attempting login as: ${credentials.username} (${credentials.description})`);
    
    await this.safeFill(this.usernameInput, credentials.username, 'Username');
    await this.safeFill(this.passwordInput, credentials.password, 'Password');
    
    // Optional language selection
    if (await this.languageSelect.isVisible().catch(() => false)) {
      this.logger.debug('Language selector present, using default');
    }

    await this.screenshot(`pre-login-${credentials.username}`);
    await this.safeClick(this.loginButton, 'Login Button');
    
    // Wait for navigation away from login
    await this.page.waitForLoadState('networkidle', { timeout: 15000 }).catch(() => {});
    await this.page.waitForTimeout(2000); // OpenEMR heavy JS
    
    this.logger.info(`Login submitted for ${credentials.username}`);
  }

  /**
   * Login with username/password strings
   */
  async loginWith(username: string, password: string): Promise<void> {
    await this.login({ username, password, description: 'Custom User' });
  }

  /**
   * Attempt invalid login
   */
  async attemptInvalidLogin(username: string, password: string): Promise<void> {
    await this.safeFill(this.usernameInput, username, 'Username');
    await this.safeFill(this.passwordInput, password, 'Password');
    await this.safeClick(this.loginButton, 'Login Button');
    await this.page.waitForTimeout(1500);
  }

  /**
   * Verify login successful - should leave login page
   */
  async verifyLoginSuccess(): Promise<void> {
    // OpenEMR redirects to main/tabs/main.php
    await this.page.waitForURL(/main|tabs|dashboard|interface/i, { timeout: 20000 });
    const url = this.page.url();
    expect(url).not.toContain('login.php');
    this.logger.info(`✅ Login SUCCESS verified - landed at: ${url}`);
  }

  /**
   * Verify login failed - still on login page
   */
  async verifyLoginFailed(): Promise<void> {
    // Should still be on login page, or error visible
    await this.page.waitForTimeout(2000);
    const url = this.page.url();
    const isStillLogin = url.includes('login');
    
    if (isStillLogin) {
      this.logger.info('✅ Login failure verified - still on login page');
      return;
    }
    
    // Check for error message
    if (await this.errorMessage.isVisible().catch(() => false)) {
      const errorText = await this.errorMessage.textContent();
      this.logger.info(`Login error displayed: ${errorText}`);
      return;
    }
    
    throw new Error('Expected login to fail but appeared successful');
  }

  /**
   * Select language
   */
  async selectLanguage(language: string): Promise<void> {
    if (await this.languageSelect.isVisible()) {
      await this.languageSelect.selectOption({ label: language });
      this.logger.info(`Language selected: ${language}`);
    } else {
      this.logger.warn('Language selector not visible');
    }
  }

  /**
   * Verify UI elements present
   */
  async verifyLoginFormElements(): Promise<void> {
    await expect(this.usernameInput).toBeVisible();
    await expect(this.passwordInput).toBeVisible();
    await expect(this.loginButton).toBeVisible();
    // Logo is optional check
    if (await this.logoImage.isVisible().catch(() => false)) {
      this.logger.info('Logo verified');
    }
    this.logger.info('✅ All login form elements verified');
  }

  /**
   * Clear login form
   */
  async clearForm(): Promise<void> {
    await this.usernameInput.clear();
    await this.passwordInput.clear();
    this.logger.debug('Login form cleared');
  }

  /**
   * Get login page timestamp for allure
   */
  getLoginTimestamp(): string {
    return new Date().toISOString();
  }
}
