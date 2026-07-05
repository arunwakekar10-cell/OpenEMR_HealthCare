#!/usr/bin/env node
/**
 * Allure Report Generator with Timestamp
 * OpenEMR Automation Framework
 */

const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');

function getTimestamp() {
  const now = new Date();
  const pad = (n) => n.toString().padStart(2, '0');
  return `${now.getFullYear()}${pad(now.getMonth()+1)}${pad(now.getDate())}_${pad(now.getHours())}${pad(now.getMinutes())}${pad(now.getSeconds())}`;
}

function getISTTimestamp() {
  return new Date().toLocaleString('en-IN', {
    timeZone: 'Asia/Kolkata',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false
  }).replace(/[/, :]/g, '-');
}

const timestamp = getTimestamp();
const istTimestamp = getISTTimestamp();
const reportDir = `allure-report-${timestamp}`;
const historyDir = 'allure-report/history';

console.log('\n' + '='.repeat(70));
console.log('📊 Allure Report Generation - OpenEMR Automation');
console.log('='.repeat(70));
console.log(`⏰ IST Time: ${new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' })}`);
console.log(`📁 Results: ./allure-results`);
console.log(`📈 Output: ./${reportDir}`);
console.log('='.repeat(70) + '\n');

try {
  // Ensure allure-results exists
  if (!fs.existsSync('allure-results')) {
    console.error('❌ allure-results directory not found! Run tests first.');
    process.exit(1);
  }

  // Copy history for trends if exists
  if (fs.existsSync(historyDir)) {
    const targetHistory = path.join('allure-results', 'history');
    if (!fs.existsSync(targetHistory)) {
      fs.mkdirSync(targetHistory, { recursive: true });
    }
    fs.cpSync(historyDir, targetHistory, { recursive: true });
    console.log('✅ Test history copied for trend analysis');
  }

  // Generate report
  console.log('🔄 Generating Allure report...');
  execSync(`npx allure generate allure-results --clean -o ${reportDir}`, { stdio: 'inherit' });

  // Copy history to new report for next run
  if (fs.existsSync(path.join(reportDir, 'history'))) {
    if (!fs.existsSync('allure-report')) {
      fs.mkdirSync('allure-report', { recursive: true });
    }
    fs.cpSync(path.join(reportDir, 'history'), 'allure-report/history', { recursive: true, force: true });
  }

  // Create latest symlink / copy
  if (fs.existsSync('allure-report-latest')) {
    fs.rmSync('allure-report-latest', { recursive: true, force: true });
  }
  // Windows doesn't support symlink easily, so copy index
  fs.writeFileSync(
    'allure-report-latest.txt',
    `Latest Report: ${reportDir}\nGenerated: ${new Date().toISOString()}\nIST: ${new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' })}\n`
  );

  console.log('\n' + '✅'.repeat(35));
  console.log(`✅ SUCCESS! Timestamped Allure Report Generated`);
  console.log('✅'.repeat(35));
  console.log(`\n📂 Report Folder: ${reportDir}`);
  console.log(`🌐 Open with: npx allure open ${reportDir}`);
  console.log(`\n📊 Quick Stats:`);
  
  // Count result files
  const resultFiles = fs.readdirSync('allure-results').filter(f => f.endsWith('.json'));
  console.log(`   - Result files: ${resultFiles.length}`);
  
  console.log('\n' + '='.repeat(70) + '\n');

} catch (error) {
  console.error('\n❌ Allure report generation failed:', error.message);
  console.error('\n💡 Make sure Allure is installed: npm install -g allure-commandline --save-dev');
  process.exit(1);
}
