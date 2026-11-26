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

  // Test Desktop
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  const errors = [];
  page.on('console', (msg) => {
    if (msg.type() === 'error') errors.push(msg.text());
  });
  page.on('pageerror', (err) => errors.push(err.message));

  await page.goto('http://localhost:4173', { waitUntil: 'networkidle' });
  await page.waitForTimeout(2000);

  // Take screenshot before roll
  await page.screenshot({ path: path.join(downloadsDir, 'board_static_desktop_init.png') });

  // Roll for 1st
  await page.click('#btn-roll');
  await page.waitForTimeout(2200);

  // Take screenshot after opening roll
  await page.screenshot({ path: path.join(downloadsDir, 'board_static_desktop_after_roll.png') });

  console.log('Desktop test completed with errors:', errors.length);
  await page.close();

  // Test Mobile Portrait
  const mobilePage = await browser.newPage({ viewport: { width: 390, height: 844 } });
  await mobilePage.goto('http://localhost:4173', { waitUntil: 'networkidle' });
  await mobilePage.waitForTimeout(2000);

  await mobilePage.screenshot({ path: path.join(downloadsDir, 'board_static_mobile_init.png') });
  await mobilePage.click('#btn-roll');
  await mobilePage.waitForTimeout(2200);

  await mobilePage.screenshot({ path: path.join(downloadsDir, 'board_static_mobile_after_roll.png') });
  console.log('Mobile test completed with errors:', errors.length);
  await mobilePage.close();

  await browser.close();
  server.kill();

  if (errors.length > 0) {
    console.error('Errors found:', errors);
    process.exit(1);
  }
  console.log('All board stability tests passed!');
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
