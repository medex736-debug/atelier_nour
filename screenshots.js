const { chromium } = require('playwright');
const fs = require('fs');

async function takeScreenshots() {
  if (!fs.existsSync('screenshots')) {
    fs.mkdirSync('screenshots');
  }
  
  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage();
  
  // Desktop 1440px
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('http://127.0.0.1:8080/', { waitUntil: 'networkidle', timeout: 30000 });
  await page.waitForTimeout(1000);
  await page.screenshot({ path: 'screenshots/desktop-1440.png', fullPage: true });
  console.log('Desktop screenshot taken');
  
  // Mobile 390px
  await page.setViewportSize({ width: 390, height: 844 });
  await page.waitForTimeout(500);
  await page.screenshot({ path: 'screenshots/mobile-390.png', fullPage: true });
  console.log('Mobile screenshot taken');
  
  await browser.close();
}

takeScreenshots().catch(console.error);