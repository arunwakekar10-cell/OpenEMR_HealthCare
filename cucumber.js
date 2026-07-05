/**
 * Cucumber.js Configuration - Enterprise OpenEMR Test Framework
 * Playwright + TypeScript + POM + Allure
 */

const common = `
  --require-module ts-node/register
  --require src/support/world.ts
  --require src/support/hooks.ts
  --require src/steps/**/*.ts
  --format progress-bar
  --format html:reports/cucumber-report.html
  --format json:reports/cucumber-report.json
  --format @cucumber/pretty-formatter
  --format allure-cucumberjs/reporter
  --format-options '{"snippetInterface": "async-await"}'
  --retry 1
  --retry-tag-filter @flaky
`;

module.exports = {
  default: `${common} features/**/*.feature`,
  smoke: `${common} --tags "@smoke" features/**/*.feature`,
  regression: `${common} --tags "@regression" features/**/*.feature`,
  auth: `${common} --tags "@auth" features/**/*.feature`,
  patient: `${common} --tags "@patient" features/**/*.feature`,
  calendar: `${common} --tags "@calendar" features/**/*.feature`,
  admin: `${common} --tags "@admin" features/**/*.feature`,
  parallel: `${common} --parallel 2 features/**/*.feature`,
  ci: `${common} --format junit:reports/cucumber-junit.xml features/**/*.feature`
};
