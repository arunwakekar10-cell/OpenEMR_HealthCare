// Global type augmentations for OpenEMR Automation

declare namespace NodeJS {
  interface ProcessEnv {
    BASE_URL: string;
    LOGIN_URL: string;
    DASHBOARD_URL: string;
    
    ADMIN_USERNAME: string;
    ADMIN_PASSWORD: string;
    PHYSICIAN_USERNAME: string;
    PHYSICIAN_PASSWORD: string;
    CLINICIAN_USERNAME: string;
    CLINICIAN_PASSWORD: string;
    ACCOUNTANT_USERNAME: string;
    ACCOUNTANT_PASSWORD: string;
    RECEPTIONIST_USERNAME: string;
    RECEPTIONIST_PASSWORD: string;
    
    BROWSER: 'chromium' | 'firefox' | 'webkit';
    HEADLESS: string;
    SLOW_MO: string;
    TIMEOUT: string;
    
    ALLURE_RESULTS_DIR: string;
    CI: string;
  }
}

export {};
