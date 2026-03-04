// Playwright config for antonia-mvp visual smoke tests
// "By the book" baseline screenshots: committed, with manual approval on changes.

/** @type {import('@playwright/test').PlaywrightTestConfig} */
const config = {
  testDir: './tests',
  timeout: 60_000,
  expect: {
    timeout: 15_000,
    toHaveScreenshot: {
      // allow minor AA/font diffs across machines
      maxDiffPixelRatio: 0.01,
    },
  },
  use: {
    viewport: { width: 1280, height: 720 },
    screenshot: 'only-on-failure',
    trace: 'retain-on-failure',
  },
  // Store baselines inside repo
  snapshotDir: './tests/__screenshots__',
  reporter: [['list']],
};

module.exports = config;
