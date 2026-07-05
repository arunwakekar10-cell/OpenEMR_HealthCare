import * as dotenv from 'dotenv';
import * as path from 'path';
import * as fs from 'fs';

/**
 * Enterprise Environment Loader with validation
 */
export class EnvLoader {
  static load(envPath?: string): void {
    const resolvedPath = envPath || path.resolve(process.cwd(), '.env');
    
    if (!fs.existsSync(resolvedPath)) {
      console.warn(`⚠️  .env file not found at ${resolvedPath}, using defaults and process.env`);
      console.warn(`   Copy .env.example to .env to configure`);
      return;
    }

    const result = dotenv.config({ path: resolvedPath });
    
    if (result.error) {
      throw new Error(`Failed to load .env: ${result.error.message}`);
    }

    console.log(`✅ Environment loaded from ${resolvedPath}`);
    EnvLoader.validate();
  }

  static validate(): void {
    const required = [
      'BASE_URL',
      'ADMIN_USERNAME',
      'ADMIN_PASSWORD'
    ];

    const missing = required.filter(key => !process.env[key]);
    
    if (missing.length > 0) {
      throw new Error(
        `Missing required environment variables: ${missing.join(', ')}\n` +
        `Please check your .env file. See .env.example for reference.`
      );
    }
  }

  static get(key: string, defaultValue?: string): string {
    const value = process.env[key] || defaultValue;
    if (value === undefined) {
      throw new Error(`Environment variable ${key} is not defined`);
    }
    return value;
  }

  static getBoolean(key: string, defaultValue: boolean = false): boolean {
    const val = process.env[key];
    if (val === undefined) return defaultValue;
    return val.toLowerCase() === 'true';
  }

  static getNumber(key: string, defaultValue: number): number {
    const val = process.env[key];
    if (!val) return defaultValue;
    const num = parseInt(val, 10);
    return isNaN(num) ? defaultValue : num;
  }

  static printSafeConfig(): void {
    console.log('\n=== OpenEMR Test Configuration ===');
    console.log(`BASE_URL: ${process.env.BASE_URL}`);
    console.log(`BROWSER: ${process.env.BROWSER}`);
    console.log(`HEADLESS: ${process.env.HEADLESS}`);
    console.log('Users configured:');
    console.log(`  - admin: ${process.env.ADMIN_USERNAME}/***`);
    console.log(`  - physician: ${process.env.PHYSICIAN_USERNAME}/***`);
    console.log(`  - clinician: ${process.env.CLINICIAN_USERNAME}/***`);
    console.log(`  - accountant: ${process.env.ACCOUNTANT_USERNAME}/***`);
    console.log(`  - receptionist: ${process.env.RECEPTIONIST_USERNAME}/***`);
    console.log('===================================\n');
  }
}

// Auto-load on import
EnvLoader.load();
