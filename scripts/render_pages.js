const { chromium } = require('playwright');
const path = require('path');

const pages = ['index.html','services.html','pricing.html','contacts.html'];

function fileUrl(p){
  const abs = path.resolve(__dirname,'..','docs',p);
  return 'file:///' + abs.replace(/\\/g,'/');
}

(async () => {
  const outDir = 'C:/Users/Alex/.openclaw/workspace/antonia-audit/new-site';
  const fs = require('fs');
  fs.mkdirSync(outDir, { recursive: true });

  const browser = await chromium.launch({ headless: true });
  const context = await browser.newContext({ viewport: { width: 1280, height: 720 } });
  const page = await context.newPage();

  for (const p of pages) {
    const url = fileUrl(p);
    const out = `${outDir}/${p.replace('.html','')}.png`;
    await page.goto(url, { waitUntil: 'domcontentloaded' });
    await page.waitForTimeout(200);
    await page.screenshot({ path: out, fullPage: true });
    console.log('OK', p, out);
  }

  await browser.close();
})();
