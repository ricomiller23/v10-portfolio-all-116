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

  // 1. Verify initial opening roll UI
  const btnText = await page.$eval('#btn-roll', (el) => el.textContent.trim());
  const bannerText = await page.$eval('#status-banner', (el) => el.textContent.trim());
  const diceTrayText = await page.$eval('#dice-tray-hud', (el) => el.textContent.trim());

  console.log('Initial Button Text:', btnText);
  console.log('Initial Banner:', bannerText);
  console.log('Initial Dice Tray:', diceTrayText);

  // Take screenshot of opening roll state
  await page.screenshot({ path: path.join(downloadsDir, 'opening_roll_initial.png') });

  // 2. Click Roll for 1st
  console.log('Clicking Roll for 1st...');
  await page.click('#btn-roll');
  await page.waitForTimeout(2500); // Wait for roll animation and resolution

  const bannerAfterRoll = await page.$eval('#status-banner', (el) => el.textContent.trim());
  console.log('Banner After Opening Roll:', bannerAfterRoll);

  // Take screenshot after opening roll
  await page.screenshot({ path: path.join(downloadsDir, 'opening_roll_resolved.png') });

  console.log('Console errors:', errors.length);

  await browser.close();
  server.kill();

  if (errors.length > 0) {
    console.error('Errors found:', errors);
    process.exit(1);
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
