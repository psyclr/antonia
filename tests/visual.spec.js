const { test, expect } = require('@playwright/test');
const path = require('path');

const PAGES = [
  'index.html',
  'services.html',
  'pricing.html',
  'contacts.html',
];

function fileUrl(p) {
  // file:///C:/...
  const abs = path.resolve(__dirname, '..', 'docs', p);
  return 'file:///' + abs.replace(/\\/g, '/');
}

test.describe('antonia-mvp visual smoke', () => {
  for (const page of PAGES) {
    test(page, async ({ page: pw }) => {
      await pw.goto(fileUrl(page), { waitUntil: 'domcontentloaded' });
      // deterministic: avoid hover states
      await pw.mouse.move(0, 0);
      await expect(pw).toHaveScreenshot(`${page}.png`, { fullPage: true });
    });
  }
});
