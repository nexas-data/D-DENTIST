// Capturi full-page la 4 lățimi + raport erori consolă. Utilizare: node scripts/screenshots.mjs <url> <dir>
import { createRequire } from 'node:module';
const { chromium } = createRequire(import.meta.url)('playwright');
const url = process.argv[2] ?? 'http://localhost:3000';
const dir = process.argv[3] ?? 'screenshots';
const widths = [1440, 1024, 768, 390];
const browser = await chromium.launch();
const errors = [];
for (const w of widths) {
  const page = await browser.newPage({ viewport: { width: w, height: 900 } });
  page.on('console', (m) => m.type() === 'error' && errors.push(`[${w}] ${m.text()}`));
  page.on('pageerror', (e) => errors.push(`[${w}] ${e.message}`));
  await page.goto(url, { waitUntil: 'networkidle' });
  // derulează ca să declanșeze animațiile whileInView
  const h = await page.evaluate(() => document.body.scrollHeight);
  for (let y = 0; y < h; y += 400) { await page.evaluate((y) => window.scrollTo(0, y), y); await page.waitForTimeout(120); }
  await page.waitForTimeout(1500);
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.waitForTimeout(800);
  const sw = await page.evaluate(() => document.documentElement.scrollWidth);
  if (sw > w) errors.push(`[${w}] overflow orizontal: scrollWidth=${sw}`);
  await page.screenshot({ path: `${dir}/full-${w}.png`, fullPage: true });
  await page.close();
}
await browser.close();
console.log(errors.length ? errors.join('\n') : 'Fără erori în consolă, fără overflow.');
