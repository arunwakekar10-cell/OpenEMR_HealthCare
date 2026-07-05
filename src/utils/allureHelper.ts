/**
 * Allure Reporting Helper with Timestamping
 * Enterprise-level reporting utilities
 */

export class AllureHelper {
  
  /**
   * Generate timestamped report directory name
   */
  static getTimestampedReportDir(baseDir: string = 'allure-report'): string {
    const now = new Date();
    const timestamp = now.toISOString()
      .replace(/[:.]/g, '-')
      .replace('T', '_')
      .split('Z')[0]
      .substring(0, 19);
    
    return `${baseDir}-${timestamp}`;
  }

  /**
   * Get formatted timestamp for test metadata
   */
  static getTestTimestamp(): string {
    return new Date().toLocaleString('en-IN', {
      timeZone: 'Asia/Kolkata',
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: false
    }).replace(',', '');
  }

  /**
   * Generate unique test run ID
   */
  static getTestRunId(): string {
    const ts = Date.now();
    const random = Math.random().toString(36).substring(2, 8);
    return `OPENEMR-${ts}-${random}`;
  }

  /**
   * Environment info for Allure
   */
  static getEnvironmentInfo() {
    return {
      'Test Environment': process.env.BASE_URL || 'https://demo.openemr.io/openemr',
      'Browser': process.env.BROWSER || 'chromium',
      'Headless': process.env.HEADLESS || 'false',
      'Executed At': this.getTestTimestamp(),
      'Timezone': 'Asia/Kolkata (IST)',
      'Node Version': process.version,
      'Platform': process.platform,
      'Test Run ID': this.getTestRunId(),
      'Framework': 'Playwright + TypeScript + Cucumber + POM',
      'Application': 'OpenEMR 7.x Demo',
      'Base URL': process.env.BASE_URL,
      'Parallel Workers': process.env.PARALLEL_WORKERS || '2'
    };
  }

  /**
   * Write environment.properties for Allure
   */
  static async writeAllureEnvironment(): Promise<void> {
    const fs = require('fs');
    const path = require('path');
    
    const envInfo = this.getEnvironmentInfo();
    const envContent = Object.entries(envInfo)
      .map(([key, value]) => `${key}=${value}`)
      .join('\n');
    
    const allureResultsDir = process.env.ALLURE_RESULTS_DIR || 'allure-results';
    const envPath = path.join(process.cwd(), allureResultsDir, 'environment.properties');
    
    // Ensure directory exists
    const dir = path.dirname(envPath);
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }
    
    fs.writeFileSync(envPath, envContent);
    console.log(`✅ Allure environment.properties written with timestamp: ${this.getTestTimestamp()}`);
  }

  /**
   * Create executor.json for Allure TestOps / CI integration
   */
  static async writeExecutorInfo(): Promise<void> {
    const fs = require('fs');
    const path = require('path');
    
    const executor = {
      name: 'Local Execution',
      type: 'local',
      url: process.env.BASE_URL,
      buildOrder: Date.now(),
      buildName: `OpenEMR-Automation-${this.getTestTimestamp()}`,
      buildUrl: 'local-run',
      reportUrl: '',
      reportName: `Allure Report - ${this.getTestTimestamp()}`
    };

    const allureResultsDir = process.env.ALLURE_RESULTS_DIR || 'allure-results';
    const executorPath = path.join(process.cwd(), allureResultsDir, 'executor.json');
    
    const dir = path.dirname(executorPath);
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }

    fs.writeFileSync(executorPath, JSON.stringify(executor, null, 2));
  }
}

// Auto-execute on import if not in test worker?
if (require.main === module) {
  AllureHelper.writeAllureEnvironment();
  AllureHelper.writeExecutorInfo();
}
