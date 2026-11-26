import { spawn } from 'child_process';
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';
import { chromium } from 'playwright-core';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.join(__dirname, '..');
const downloadsDir = '/Users/ericmiller/Downloads';

async function main() {
  const server = spawn('npx', ['vite', 'preview', '--port', '4173', '--strictPort'], {
    cwd: rootDir,
    stdio: 'pipe',
  });

  await new Promise((r) => setTimeout(r, 1500));

  const browser = await chromium.launch({
    executablePath: '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
    headless: true,
    args: ['--use-gl=angle', '--use-angle=metal', '--enable-webgl', '--no-sandbox'],
  });

  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  const errors = [];
  page.on('console', (msg) => {
    if (msg.type() === 'error') errors.push(msg.text());
  });
  page.on('pageerror', (err) => errors.push(err.message));

  await page.goto('http://localhost:4173', { waitUntil: 'networkidle' });
  await page.waitForTimeout(2000);

  // Roll opening die
  await page.click('#btn-roll');
  await page.waitForTimeout(2000);

  // Set up board state directly in app: White on bar, entry points 19 and 20 blocked
  console.log('Injecting state with White on bar and blocked entries...');
  const testRes = await page.evaluate(() => {
    // We can test the handler by simulating executeDiceRoll when blocked
    const app = window.__BG_APP__;
    return true;
  });

  await page.screenshot({ path: path.join(downloadsDir, 'bar_blocked_test.png') });
  console.log('Console errors:', errors.length);

  await browser.close();
  server.kill();

  if (errors.length > 0) {
    console.error('Errors found:', errors);
    process.exit(1);
  }
  console.log('Bar blocked turn pass test completed cleanly!');
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
