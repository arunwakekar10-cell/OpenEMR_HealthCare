# 🏥 OpenEMR Enterprise Automation Framework

**Playwright + TypeScript + Cucumber (BDD) + POM + Allure Reporting with Timestamp**

Enterprise-grade end-to-end test automation framework for [OpenEMR Demo](https://demo.openemr.io/openemr) - The most popular open-source Electronic Health Record and Medical Practice Management solution.

![Framework](https://img.shields.io/badge/Framework-Playwright-25c2a0)
![Language](https://img.shields.io/badge/Language-TypeScript-3178c6)
![BDD](https://img.shields.io/badge/BDD-Cucumber-23d96c)
![POM](https://img.shields.io/badge/Pattern-POM-orange)
![Reporting](https://img.shields.io/badge/Reporting-Allure%20%2B%20Timestamp-ff6b6b)

---

## 📊 Test Coverage

**✅ 32+ Automated Test Scenarios Across 5 User Roles**

| Module | Scenarios | Tags |
|--------|-----------|------|
| **Authentication** | 13 | @auth, @smoke |
| **Patient Management** | 8 | @patient |
| **Calendar / Appointments** | 6 | @calendar |
| **Role-Based Access Control** | 5 | @admin, @rbac |
| **TOTAL** | **32** | |

### 👥 Supported User Roles (from demo credentials)

| Username | Password | Description |
|----------|----------|-------------|
| `admin` | `pass` | Administrator - Full system access |
| `physician` | `physician` | Physician - more access than clinician |
| `clinician` | `clinician` | Clinician - less access than physician |
| `accountant` | `accountant` | Accountant - Billing access |
| `receptionist` | `receptionist` | Front desk receptionist |

> **Note**: Demo data resets daily at **8:00 AM UTC** / **1:30 PM IST**

---

## 🏗️ Framework Architecture

```
openemr-automation/
├── features/                    # Cucumber BDD Feature Files (Gherkin)
│   ├── auth/
│   │   └── login.feature        # 13 login scenarios (TC001-TC013)
│   ├── patient/
│   │   └── patient_management.feature  # 8 patient scenarios (TC014-TC021)
│   ├── calendar/
│   │   └── appointment.feature  # 6 calendar scenarios (TC022-TC027)
│   └── admin/
│       └── role_based_access.feature   # 5 RBAC scenarios (TC028-TC032)
│
├── src/
│   ├── pages/                   # Page Object Model (POM)
│   │   ├── BasePage.ts          # Enterprise base class
│   │   ├── LoginPage.ts         # Login POM
│   │   ├── DashboardPage.ts     # Post-login dashboard
│   │   ├── PatientFinderPage.ts
│   │   ├── PatientDemographicsPage.ts
│   │   └── CalendarPage.ts
│   │
│   ├── steps/                   # Cucumber Step Definitions
│   │   ├── login.steps.ts
│   │   ├── dashboard.steps.ts
│   │   ├── patient.steps.ts
│   │   └── calendar.steps.ts
│   │
│   ├── support/
│   │   ├── world.ts             # Custom Cucumber World + Playwright
│   │   ├── hooks.ts             # Before/After hooks with timestamp
│   │   └── config.ts            # Centralized config + .env loader
│   │
│   └── utils/
│       ├── logger.ts            # Winston enterprise logger
│       ├── envLoader.ts         # .env validation
│       └── allureHelper.ts      # Timestamped Allure reporting
│
├── scripts/
│   └── generate-allure-report.js # Timestamped report generator
│
├── playwright.config.ts         # ✅ REQUIRED - Playwright config
├── cucumber.js                  # Cucumber runner config
├── tsconfig.json
├── .env                         # ✅ ALL credentials & URLs here
└── package.json
```

### 🔑 Design Patterns Implemented

- **Page Object Model (POM)** - Clean separation
- **BDD with Cucumber** - Business readable Gherkin
- **Singleton Config** - Centralized .env management
- **Factory Pattern** - Browser/context creation
- **Fluent Interface** - Chainable page methods
- **Strategy Pattern** - Multi-browser support
- **Timestamped Reporting** - Every run is uniquely tracked

---

## 🚀 Quick Start

### Prerequisites
- Node.js ≥18.0.0
- npm ≥9

### 1. Install
```bash
git clone <repo>
cd openemr-automation
npm install
npx playwright install
```

### 2. Configure Environment
```bash
cp .env.example .env
# Edit .env - all URLs and credentials are already pre-filled for demo
```

**`.env` highlights:**
```env
BASE_URL=https://demo.openemr.io/openemr
LOGIN_URL=https://demo.openemr.io/openemr/interface/login/login.php?site=default

ADMIN_USERNAME=admin
ADMIN_PASSWORD=pass
PHYSICIAN_USERNAME=physician
PHYSICIAN_PASSWORD=physician
# ... all 5 roles included

BROWSER=chromium
HEADLESS=false
SLOW_MO=150
TIMEZONE=Asia/Kolkata
```

### 3. Run Tests
```bash
# All tests
npm test

# Smoke suite (13 critical tests)
npm run test:smoke

# By module
npm run test:auth
npm run test:patient
npm run test:calendar
npm run test:admin

# Parallel execution
npm run test:parallel

# Headless CI mode
npm run test:headless

# Specific tags
npx cucumber-js --tags "@TC001 or @TC002"
npx cucumber-js --tags "@rbac"
```

### 4. Timestamped Allure Reporting
```bash
# Generate timestamped report (RECOMMENDED)
npm run report:generate
# Output: allure-report-YYYYMMDD_HHMMSS/

# Auto generate + open
npm run report

# Serve live
npm run report:serve

# Classic (non-timestamped)
npm run report:generate:timestamp
```

**Allure Features:**
- ✅ **Timestamp in every test attachment** - IST timezone
- ✅ **Unique Test Run ID**: `OPENEMR-<timestamp>-<random>`
- ✅ **Environment.properties auto-generated**
- ✅ **Executor.json with build timestamp**
- ✅ **Screenshot on failure with timestamp**
- ✅ **Historical trend support**
- ✅ **Video + Trace on failure**

Example output folder:
```
allure-report-20260705_143022/
allure-report-20260705_150415/
allure-report-latest.txt
```

---

## 📝 Test Scenarios (32 Total)

### 🔐 Authentication (features/auth/login.feature)
| ID | Scenario | Tags |
|----|----------|------|
| TC001 | Successful Admin Login | @smoke @critical |
| TC002 | Successful Physician Login | @smoke |
| TC003 | Successful Clinician Login | @regression |
| TC004 | Successful Accountant Login | @regression |
| TC005 | Successful Receptionist Login | @regression |
| TC006 | Invalid username login attempt | @negative |
| TC007 | Invalid password for valid user | @negative |
| TC008 | Empty credentials login | @negative |
| TC009 | SQL Injection attempt on login | @security |
| TC010 | Verify login page UI elements | @ui |
| TC011 | Successful logout after login | @smoke |
| TC012 | Login with language selection | @regression |
| TC013 | Dashboard load performance check | @performance |

### 👤 Patient Management (features/patient/patient_management.feature)
| ID | Scenario |
|----|----------|
| TC014 | Access Patient Finder |
| TC015 | Search existing patient |
| TC016 | Search patient by first name |
| TC017 | Open New Patient form |
| TC018 | Fill new patient demographics |
| TC019 | Create patient with custom name |
| TC020 | Clinician can access patient finder |
| TC021 | Receptionist patient search workflow |

### 📅 Calendar (features/calendar/appointment.feature)
| ID | Scenario |
|----|----------|
| TC022 | View main calendar dashboard |
| TC023 | Switch calendar to Day view |
| TC024 | Switch calendar to Week view |
| TC025 | Switch calendar to Month view |
| TC026 | Navigate calendar to Today |
| TC027 | Receptionist calendar access |

### 🔒 RBAC (features/admin/role_based_access.feature)
| ID | Scenario |
|----|----------|
| TC028 | Admin user has Admin menu access |
| TC029 | Physician does NOT have Admin menu access |
| TC030 | Clinician does NOT have Admin menu access |
| TC031 | Accountant role login and dashboard |
| TC032 | Receptionist limited access verification |

---

## ⚙️ Configuration Files

### ✅ `playwright.config.ts` - INCLUDED (as requested)
Full enterprise config with:
- Multi-browser projects (Chromium, Firefox, WebKit, Edge, Mobile)
- Video/screenshot/trace on failure
- 1920x1080 viewport, Asia/Kolkata timezone
- Allure + HTML + JSON + JUnit reporters
- 30s action timeout, 60s navigation timeout

### ✅ `.env` - ALL Credentials & URLs Externalized (as requested)
- `BASE_URL`, `LOGIN_URL`, `DASHBOARD_URL`
- All 5 user credentials
- Browser, timeouts, reporting paths
- Test data constants
- **Never commit .env to git** - use .env.example

---

## 📊 Allure Timestamped Reporting Deep Dive

Every test run generates:

1. **Test Run ID**: `OPENEMR-1720178123456-abc123`
2. **IST Timestamp**: `05/07/2026, 14:30:22`
3. **Attachments include timestamp**:
   ```
   Logged in as admin at 2026-07-05T09:00:22.123Z
   Dashboard loaded at: 2026-07-05T09:00:25.456Z
   ```
4. **Screenshots**: `FAILURE-Login_Test-2026-07-05T09-00-30-123Z.png`
5. **Report folder**: `allure-report-20260705_143022/`

**View environment info in Allure:**
- Test Environment URL
- Browser / Headless mode
- Executed At (IST)
- Test Run ID
- Node / Platform
- Framework stack

---

## 🧪 Writing New Tests

**1. Create Feature** (`features/new/my.feature`):
```gherkin
@smoke
Feature: My Feature
  Scenario: My test
    Given I am logged in as "admin"
    When I do something
    Then I see result
```

**2. Steps auto-wire** via existing step definitions, or add in `src/steps/`

**3. Use POM**:
```typescript
const page = new MyPage(this.page!);
await page.doAction();
```

**4. Add timestamped allure attachments**:
```typescript
await this.attach(`Action at ${new Date().toISOString()}`, 'text/plain');
```

---

## 🛠️ NPM Scripts Reference

| Command | Description |
|---------|-------------|
| `npm test` | Run all Cucumber tests |
| `npm run test:smoke` | @smoke tagged tests |
| `npm run test:auth` | Auth module only |
| `npm run test:patient` | Patient module |
| `npm run test:calendar` | Calendar module |
| `npm run test:parallel` | 2 workers parallel |
| `npm run test:headless` | CI headless mode |
| `npm run report` | Generate **timestamped** Allure + open |
| `npm run report:generate` | Generate timestamped report only |
| `npm run report:serve` | Live Allure serve |
| `npm run clean` | Clean reports/screenshots/logs |
| `npm run codegen` | Playwright codegen vs OpenEMR |
| `npm run debug` | PWDEBUG=1 mode |

---

## 📁 Key Files Delivered

- ✅ `playwright.config.ts` - Enterprise Playwright config
- ✅ `.env` / `.env.example` - All URLs & 5 user credentials externalized
- ✅ `cucumber.js` - Cucumber + Allure reporter config
- ✅ POM Pages: `LoginPage`, `DashboardPage`, `PatientFinderPage`, `CalendarPage`, `PatientDemographicsPage`, `BasePage`
- ✅ Step Definitions: 4 step files, 40+ step definitions
- ✅ Features: 4 feature files, **32 scenarios**, BDD Gherkin
- ✅ Allure Timestamp Helper: `src/utils/allureHelper.ts`
- ✅ Timestamped report generator: `scripts/generate-allure-report.js`
- ✅ Winston Logger with scenario-scoped files
- ✅ TypeScript strict mode, path aliases

---

## 🌏 Environment Info

- **Application**: OpenEMR 7.x Demo
- **URL**: https://demo.openemr.io/openemr
- **Reset**: Daily 8:00 AM UTC / 1:30 PM IST
- **Framework Timezone**: Asia/Kolkata
- **Language**: English (Standard)
- **Browsers**: Chromium, Firefox, WebKit, Edge

---

## 📸 Artifacts Per Run

```
screenshots/
  FAILED-StepName-2026-07-05T09-00-00-000Z.png
  pre-login-admin-2026-07-05T...

logs/
  automation.log
  error.log
  scenario-2026-07-05.log

allure-results/
  *.json
  environment.properties   # ← with timestamp
  executor.json            # ← with timestamp

reports/
  cucumber-report.html
  cucumber-report.json
  junit-results.xml

test-results/
  trace-*.zip
  videos/
```

---

## 🤝 CI/CD Integration

GitHub Actions / Jenkins example:
```yaml
- run: npm ci
- run: npx playwright install --with-deps
- run: npm run test:ci
- run: npm run report:generate
- uses: actions/upload-artifact@v4
  with:
    name: allure-report-${{ github.run_id }}
    path: allure-report-*/
```

---

## 📌 Notes

- OpenEMR uses **heavy iframe architecture** - POM handles frame fallback automatically
- Demo credentials are public - **never use in production**
- Data resets daily - tests are idempotent / safe-read
- Patient create tests validate form fill only (no persistent save pollution)
- All locators use multi-fallback strategy for stability
- Timestamps in IST (Asia/Kolkata) as requested

---

## 📞 Support

- OpenEMR Demo: https://demo.openemr.io/openemr
- Playwright Docs: https://playwright.dev
- Cucumber Docs: https://cucumber.io/docs
- Allure Report: https://docs.qameta.io/allure/

---

**Built with ❤️ for Enterprise QA | Playwright + TypeScript + Cucumber + POM + Allure Timestamped**

*Test Run ID Generated Per Execution | IST Timezone | 32+ Scenarios | 5 User Roles*
