const { chromium } = require('playwright');

(async () => {
  const out = 'C:/Users/Alex/.openclaw/workspace/antonia-audit/logo-b2b-v3.png';
  const url = 'file:///C:/Users/Alex/.openclaw/workspace/projects/antonia-mvp/docs/assets/logo-b2b-v3.svg';

  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage({ viewport: { width: 1000, height: 300 } });
  await page.goto(url, { waitUntil: 'domcontentloaded' });
  await page.waitForTimeout(200);
  const el = await page.$('svg');
  await el.screenshot({ path: out });
  await browser.close();
  console.log('ok', out);
})();
