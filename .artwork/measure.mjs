import { chromium } from 'playwright-core';
const b = await chromium.launch({executablePath: process.env.HOME+'/.cache/ms-playwright/chromium-1255/chrome-linux64/chrome', args:['--no-sandbox']});
const p = await b.newPage({ viewport: { width: 1024, height: 1024 } });
await p.goto('file://' + process.cwd() + '/poster.html');
await p.waitForTimeout(300);
const r = await p.evaluate(() => {
  const out = { over: [], h: {} };
  document.querySelectorAll('.aitem .h').forEach((el, i) => {
    if (el.scrollWidth > el.clientWidth + 0.5) out.over.push([i + 14, el.closest('.aitem').innerText.trim(), el.scrollWidth - el.clientWidth]);
  });
  document.querySelectorAll('.lower, .also-sec, .numbers, .smalls, .leads, footer, body').forEach(el => {
    const b = el.getBoundingClientRect();
    out.h[el.className || el.tagName] = [Math.round(b.top), Math.round(b.height)];
  });
  out.doc = [document.body.scrollHeight, document.body.clientHeight];
  return out;
});
console.log(JSON.stringify(r, null, 1));
await b.close();
