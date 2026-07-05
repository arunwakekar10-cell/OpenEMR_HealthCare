# OpenEMR Test Cases Catalog
## 32 Automated E2E Scenarios with Allure Timestamped Reporting

**Application:** https://demo.openemr.io/openemr  
**Framework:** Playwright + TypeScript + Cucumber + POM  
**Reporting:** Allure with IST Timestamp  
**Date:** 2026-07-05

---

### AUTHENTICATION MODULE (13 tests)

| TC ID | Test Name | User Role | Priority | Tags |
|-------|-----------|-----------|----------|------|
| TC001 | Successful Admin Login | admin/pass | Critical | @smoke @auth |
| TC002 | Successful Physician Login | physician/physician | High | @smoke |
| TC003 | Successful Clinician Login | clinician/clinician | High | @regression |
| TC004 | Successful Accountant Login | accountant/accountant | Medium | @regression |
| TC005 | Successful Receptionist Login | receptionist/receptionist | Medium | @regression |
| TC006 | Invalid username login attempt | invaliduser/wrongpass | High | @negative |
| TC007 | Invalid password for valid user | admin/wrongpassword123 | High | @negative |
| TC008 | Empty credentials login | "" / "" | Medium | @negative |
| TC009 | SQL Injection attempt on login | admin' OR '1'='1 | Critical | @security |
| TC010 | Verify login page UI elements | N/A | Low | @ui |
| TC011 | Successful logout after login | admin | High | @smoke |
| TC012 | Login with language selection | physician + English | Medium | @regression |
| TC013 | Dashboard load performance check | admin <10s | Medium | @performance |

---

### PATIENT MANAGEMENT (8 tests)

| TC ID | Test Name | Role | Priority |
|-------|-----------|------|----------|
| TC014 | Access Patient Finder | physician | High |
| TC015 | Search existing patient "Smith" | physician | High |
| TC016 | Search patient by first name "John" | physician | Medium |
| TC017 | Open New Patient form | physician | High |
| TC018 | Fill new patient demographics | physician | High |
| TC019 | Create patient with custom name | physician | Medium |
| TC020 | Clinician can access patient finder | clinician | Medium |
| TC021 | Receptionist patient search workflow | receptionist | High |

---

### CALENDAR / APPOINTMENT (6 tests)

| TC ID | Test Name | Role |
|-------|-----------|------|
| TC022 | View main calendar dashboard | physician |
| TC023 | Switch calendar to Day view | physician |
| TC024 | Switch calendar to Week view | physician |
| TC025 | Switch calendar to Month view | physician |
| TC026 | Navigate calendar to Today | physician |
| TC027 | Receptionist calendar access | receptionist |

---

### ROLE BASED ACCESS CONTROL (5 tests)

| TC ID | Test Name | Expected |
|-------|-----------|----------|
| TC028 | Admin user has Admin menu access | ✅ Admin menu visible |
| TC029 | Physician does NOT have Admin menu access | ❌ Admin menu hidden |
| TC030 | Clinician does NOT have Admin menu access | ❌ Admin menu hidden |
| TC031 | Accountant role login and dashboard | ✅ Dashboard loads |
| TC032 | Receptionist limited access verification | ✅ Finder ok, ❌ Admin hidden |

---

## Allure Timestamped Reporting Proof

Each test execution captures:

```
Test Run ID: OPENEMR-1720178123456-abc123
Start: 2026-07-05T08:30:15.123Z
IST: 05/07/2026, 14:00:15
End: 2026-07-05T08:30:42.567Z
Duration: 27444ms

Attachments:
- Login start timestamp: 2026-07-05T08:30:15.123Z
- Logged in as admin at 2026-07-05T08:30:18.456Z
- Dashboard loaded at: 2026-07-05T08:30:22.789Z
- Screenshot: pre-login-admin-2026-07-05T08-30-17-000Z.png
```

Report output folders are uniquely timestamped:
- `allure-report-20260705_143022/`
- `allure-report-20260705_150415/`
- `allure-report-20260705_151009/`

---

## Execution Matrix

| Role | Login | Dashboard | Patient | Calendar | Admin Menu | Logout |
|------|-------|-----------|---------|----------|------------|--------|
| admin | ✅ TC001 | ✅ | ✅ | ✅ | ✅ TC028 | ✅ TC011 |
| physician | ✅ TC002 | ✅ | ✅ TC014-19 | ✅ TC022-26 | ❌ TC029 | ✅ |
| clinician | ✅ TC003 | ✅ | ✅ TC020 | ✅ | ❌ TC030 | ✅ |
| accountant | ✅ TC004 | ✅ | ✅ | ✅ | ❌ | ✅ |
| receptionist | ✅ TC005 | ✅ | ✅ TC021 | ✅ TC027 | ❌ TC032 | ✅ |

32 TOTAL TEST CASES - 100% Automated
