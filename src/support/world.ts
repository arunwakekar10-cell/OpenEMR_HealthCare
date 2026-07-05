import { World, IWorldOptions, setWorldConstructor } from '@cucumber/cucumber';
import { Browser, BrowserContext, Page, chromium, firefox, webkit, ConsoleMessage } from '@playwright/test';
import { config } from './config';
import { Logger } from '../utils/logger';

export interface CustomWorld extends World {
  browser?: Browser;
  context?: BrowserContext;
  page?: Page;
  testName?: string;
  startTime?: number;
  logger: Logger;
  // Page Object instances
  loginPage?: any;
  dashboardPage?: any;
  attachScreenshot?: (name: string) => Promise<void>;
}

export class OpenEMRWorld extends World implements CustomWorld {
  browser?: Browser;
  context?: BrowserContext;
  page?: Page;
  testName?: string;
  startTime?: number;
  logger: Logger;

  constructor(options: IWorldOptions) {
    super(options);
    // Cucumber 11+: IWorldOptions no longer contains pickle directly
    // Initialize with generic logger, will be re-initialized in Before hook with scenario name
    this.logger = new Logger('OpenEMRWorld');
    this.testName = 'Unnamed Scenario';
    this.startTime = Date.now();
  }

  async initBrowser() {
    const browserType = config.browser;
    const launchOptions = {
      headless: config.headless,
      slowMo: config.slowMo,
      args: [
        '--start-maximized',
        '--disable-dev-shm-usage',
        '--no-sandbox',
        '--disable-setuid-sandbox'
      ]
    };

    this.logger.info(`Launching ${browserType} | headless=${config.headless}`);

    switch (browserType) {
      case 'firefox':
        this.browser = await firefox.launch(launchOptions);
        break;
      case 'webkit':
        this.browser = await webkit.launch(launchOptions);
        break;
      case 'chromium':
      default:
        this.browser = await chromium.launch(launchOptions);
        break;
    }

    this.context = await this.browser.newContext({
      viewport: config.viewport,
      ignoreHTTPSErrors: true,
      recordVideo: config.video ? { dir: 'test-results/videos/' } : undefined,
      locale: 'en-US',
      timezoneId: 'Asia/Kolkata',
      baseURL: config.baseUrl
    });

    // Enable tracing
    if (config.trace) {
      await this.context.tracing.start({ screenshots: true, snapshots: true });
    }

    this.page = await this.context.newPage();
    this.page.setDefaultTimeout(config.timeout);
    this.page.setDefaultNavigationTimeout(config.navigationTimeout);

    // Console logging
    this.page.on('console', (msg: ConsoleMessage) => {
      if (msg.type() === 'error') {
        this.logger.warn(`Browser console error: ${msg.text()}`);
      }
    });

    this.page.on('pageerror', (error) => {
      this.logger.error(`Page error: ${error.message}`);
    });

    this.logger.info('Browser context initialized successfully');
  }

  async attachScreenshot(name: string): Promise<void> {
    if (this.page) {
      const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
      const screenshotName = `${name}-${timestamp}.png`;
      const buffer = await this.page.screenshot({ 
        fullPage: true,
        path: `screenshots/${screenshotName}`
      });
      // Attach to Cucumber report
      await this.attach(buffer, 'image/png');
      this.logger.info(`Screenshot captured: ${screenshotName}`);
    }
  }

  async closeBrowser() {
    try {
      if (config.trace && this.context) {
        const tracePath = `test-results/trace-${Date.now()}.zip`;
        await this.context.tracing.stop({ path: tracePath });
      }
      if (this.page) await this.page.close();
      if (this.context) await this.context.close();
      if (this.browser) await this.browser.close();
      this.logger.info('Browser closed successfully');
    } catch (error) {
      this.logger.error(`Error closing browser: ${error}`);
    }
  }

  getDuration(): number {
    return this.startTime ? Date.now() - this.startTime : 0;
  }

  // Helper to re-initialize logger with scenario-specific name (called from hooks)
  initScenarioLogger(scenarioName: string) {
    this.logger = new Logger(scenarioName);
    this.testName = scenarioName;
    this.startTime = Date.now();
  }
}

setWorldConstructor(OpenEMRWorld);
