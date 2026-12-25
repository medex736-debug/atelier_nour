const { chromium } = require('playwright');
(async () => {
  const browser = await chromium.launch();
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const page = await ctx.newPage();
  for (const theme of ['light', 'dark']) {
    await page.addInitScript((t) => { try { localStorage.setItem('mupltec-theme', t); } catch (e) {} }, theme);
    await page.goto('http://localhost:4173/index.html', { waitUntil: 'networkidle' });
    await page.waitForTimeout(600);
    await page.screenshot({ path: `C:/Users/mohamed/AppData/Local/Temp/opencode/hero-${theme}.png` });
    await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight * 0.35));
    await page.waitForTimeout(400);
    await page.screenshot({ path: `C:/Users/mohamed/AppData/Local/Temp/opencode/mid-${theme}.png` });
  }
  await browser.close();
  console.log('done');
})().catch(e => { console.error(e); process.exit(1); });
