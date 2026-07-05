import * as dotenv from 'dotenv';
import * as path from 'path';

// Load .env from project root
dotenv.config({ path: path.resolve(process.cwd(), '.env') });

export interface TestConfig {
  baseUrl: string;
  loginUrl: string;
  dashboardUrl: string;
  browser: 'chromium' | 'firefox' | 'webkit';
  headless: boolean;
  slowMo: number;
  timeout: number;
  navigationTimeout: number;
  viewport: { width: number; height: number };
  video: boolean;
  screenshot: boolean;
  trace: boolean;
  users: {
    admin: Credentials;
    physician: Credentials;
    clinician: Credentials;
    accountant: Credentials;
    receptionist: Credentials;
  };
}

export interface Credentials {
  username: string;
  password: string;
  description: string;
}

export const config: TestConfig = {
  baseUrl: process.env.BASE_URL || 'https://demo.openemr.io/openemr',
  loginUrl: process.env.LOGIN_URL || 'https://demo.openemr.io/openemr/interface/login/login.php?site=default',
  dashboardUrl: process.env.DASHBOARD_URL || 'https://demo.openemr.io/openemr/interface/main/tabs/main.php',
  
  browser: (process.env.BROWSER as any) || 'chromium',
  headless: process.env.HEADLESS === 'true',
  slowMo: parseInt(process.env.SLOW_MO || '100', 10),
  timeout: parseInt(process.env.TIMEOUT || '30000', 10),
  navigationTimeout: parseInt(process.env.NAVIGATION_TIMEOUT || '60000', 10),
  
  viewport: {
    width: parseInt(process.env.VIEWPORT_WIDTH || '1920', 10),
    height: parseInt(process.env.VIEWPORT_HEIGHT || '1080', 10)
  },
  
  video: process.env.VIDEO_ON_FAILURE === 'true',
  screenshot: process.env.SCREENSHOT_ON_FAILURE === 'true',
  trace: process.env.TRACE_ON_RETRY === 'true',

  users: {
    admin: {
      username: process.env.ADMIN_USERNAME || 'admin',
      password: process.env.ADMIN_PASSWORD || 'pass',
      description: 'Administrator'
    },
    physician: {
      username: process.env.PHYSICIAN_USERNAME || 'physician',
      password: process.env.PHYSICIAN_PASSWORD || 'physician',
      description: 'Physician (more access than clinician)'
    },
    clinician: {
      username: process.env.CLINICIAN_USERNAME || 'clinician',
      password: process.env.CLINICIAN_PASSWORD || 'clinician',
      description: 'Clinician (less access than physician)'
    },
    accountant: {
      username: process.env.ACCOUNTANT_USERNAME || 'accountant',
      password: process.env.ACCOUNTANT_PASSWORD || 'accountant',
      description: 'Accountant'
    },
    receptionist: {
      username: process.env.RECEPTIONIST_USERNAME || 'receptionist',
      password: process.env.RECEPTIONIST_PASSWORD || 'receptionist',
      description: 'Front desk receptionist'
    }
  }
};

export function getUserCredentials(role: keyof TestConfig['users']): Credentials {
  const user = config.users[role];
  if (!user) {
    throw new Error(`Unknown user role: ${role}`);
  }
  return user;
}

export const testData = {
  patient: {
    firstName: process.env.TEST_PATIENT_FIRST_NAME || 'Automation',
    lastName: process.env.TEST_PATIENT_LAST_NAME || 'TestUser',
    dob: '1990-05-15',
    gender: 'Male',
    phone: '9876543210'
  },
  facility: process.env.DEFAULT_FACILITY || 'Your Clinic Name Here'
};
