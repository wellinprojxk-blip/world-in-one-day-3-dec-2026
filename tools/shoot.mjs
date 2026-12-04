import { chromium } from 'playwright-core';
import { existsSync } from 'node:fs';
import path from 'node:path';

const candidates = [
  process.env.CHROME_PATH,
  `${process.env.HOME}/.cache/ms-playwright/chromium-1255/chrome-linux64/chrome`,
  '/usr/bin/chromium',
  '/usr/bin/chromium-browser',
  '/usr/bin/google-chrome',
].filter(Boolean);
const executablePath = candidates.find((p) => existsSync(p));
if (!executablePath) {
  console.error('No Chromium found. Set CHROME_PATH.');
  process.exit(1);
}

const browser = await chromium.launch({
  executablePath,
  args: ['--no-sandbox', '--disable-dev-shm-usage', '--font-render-hinting=none'],
});
const page = await browser.newPage({
  viewport: { width: 1024, height: 1024 },
  deviceScaleFactor: 1,
});
await page.goto('file://' + path.resolve('poster.html'), { waitUntil: 'load' });
await page.evaluate(() => document.fonts.ready);
await page.waitForTimeout(200);
await page.screenshot({
  path: 'entry.jpg',
  type: 'jpeg',
  quality: 85,
  clip: { x: 0, y: 0, width: 1024, height: 1024 },
});
await browser.close();
console.log('wrote entry.jpg');
