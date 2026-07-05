import { Before, After, BeforeAll, AfterAll, BeforeStep, AfterStep, Status, setDefaultTimeout } from '@cucumber/cucumber';
import { OpenEMRWorld } from './world';
import { config } from './config';
import * as fs from 'fs';
import * as path from 'path';
import { AllureHelper } from '../utils/allureHelper';

// Set default step timeout to 60 seconds
setDefaultTimeout(60 * 1000);

BeforeAll(async function () {
  const testRunId = AllureHelper.getTestRunId();
  const timestamp = AllureHelper.getTestTimestamp();
  
  console.log('\n' + '='.repeat(70));
  console.log('🏥 OpenEMR Automation Framework Starting');
  console.log('='.repeat(70));
  console.log(`🆔 Test Run ID: ${testRunId}`);
  console.log(`⏰ Timestamp: ${timestamp} IST`);
  console.log(`🌐 Base URL: ${config.baseUrl}`);
  console.log(`🌍 Browser: ${config.browser} | Headless: ${config.headless}`);
  console.log(`📱 Viewport: ${config.viewport.width}x${config.viewport.height}`);
  console.log(`⏱️  Timeout: ${config.timeout}ms`);
  console.log('='.repeat(70) + '\n');

  // Ensure report directories exist with timestamp
  const timestampDir = new Date().toISOString().replace(/[:.]/g, '-').split('T')[0];
  const dirs = [
    'reports', 
    'screenshots', 
    'test-results', 
    'allure-results', 
    'logs',
    `reports/${timestampDir}`,
    `screenshots/${timestampDir}`
  ];
  dirs.forEach(dir => {
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }
  });

  // Initialize Allure environment with timestamp
  await AllureHelper.writeAllureEnvironment();
  await AllureHelper.writeExecutorInfo();
  
  console.log(`📊 Allure Results Dir: ./allure-results`);
  console.log(`📈 Timestamped Report will be: ${AllureHelper.getTimestampedReportDir()}`);
  console.log('');
});

Before(async function (this: OpenEMRWorld, { pickle }) {
  // Re-initialize logger with scenario-specific name (Cucumber 11+ compatible)
  if (typeof (this as any).initScenarioLogger === 'function') {
    (this as any).initScenarioLogger(pickle.name);
  } else {
    this.testName = pickle.name;
    this.startTime = Date.now();
  }
  
  this.logger.scenarioStart(pickle.name, pickle.tags.map(t => t.name).join(', '));
  
  await this.initBrowser();
  
  // Add timestamp to allure if available
  const timestamp = new Date().toISOString();
  console.log(`\n▶️  START [${timestamp}] - ${pickle.name}`);
});

BeforeStep(async function (this: OpenEMRWorld, { pickleStep }) {
  this.logger.step(`➡️  ${pickleStep.text}`);
});

AfterStep(async function (this: OpenEMRWorld, { result, pickleStep }) {
  if (result.status === Status.FAILED) {
    this.logger.error(`❌ Step FAILED: ${pickleStep.text}`);
    if (this.page) {
      await this.attachScreenshot(`FAILED-${pickleStep.text.replace(/\s+/g, '_').substring(0, 50)}`);
    }
  }
});

After(async function (this: OpenEMRWorld, { result, pickle }) {
  const duration = this.getDuration();
  const status = result?.status || 'UNKNOWN';
  
  const statusIcon = status === Status.PASSED ? '✅' : status === Status.FAILED ? '❌' : '⚠️';
  console.log(`${statusIcon} ${status} [${duration}ms] - ${pickle.name}\n`);

  if (result?.status === Status.FAILED) {
    this.logger.error(`Scenario FAILED after ${duration}ms`);
    // Capture failure screenshot
    if (this.page) {
      try {
        await this.attachScreenshot(`FAILURE-${pickle.name.replace(/\s+/g, '_')}`);
        
        // Capture page URL and HTML for debugging
        const url = this.page.url();
        this.logger.error(`Failure URL: ${url}`);
        await this.attach(`Failed at URL: ${url}`, 'text/plain');
        
        if (result.message) {
          await this.attach(result.message, 'text/plain');
        }
      } catch (e) {
        console.error('Screenshot capture failed:', e);
      }
    }
  } else {
    this.logger.scenarioEnd(pickle.name, status, duration);
  }

  // Always close browser
  await this.closeBrowser();
});

AfterAll(async function () {
  const timestamp = AllureHelper.getTestTimestamp();
  const reportDir = AllureHelper.getTimestampedReportDir();
  
  console.log('\n' + '='.repeat(70));
  console.log('📊 Test Execution Summary');
  console.log('='.repeat(70));
  console.log(`⏰ Completed At: ${timestamp} IST`);
  console.log(`📁 Allure Results: ./allure-results`);
  console.log(`📄 Cucumber JSON: ./reports/cucumber-report.json`);
  console.log(`🖼️  Screenshots: ./screenshots/`);
  console.log(`📝 Logs: ./logs/automation.log`);
  console.log('');
  console.log('🚀 Generate Timestamped Allure Report:');
  console.log(`  npm run report:generate`);
  console.log(`  # Output: ${reportDir}`);
  console.log('');
  console.log('🌐 Open Report:');
  console.log(`  npm run report:open`);
  console.log(`  # or`);
  console.log(`  npx allure serve allure-results`);
  console.log('='.repeat(70) + '\n');

  // Write final environment update
  await AllureHelper.writeAllureEnvironment();
});
