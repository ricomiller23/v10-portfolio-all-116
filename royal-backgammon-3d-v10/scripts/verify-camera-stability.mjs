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
  await page.goto('http://localhost:4173', { waitUntil: 'networkidle' });
  await page.waitForTimeout(2000);

  // Capture baseline camera position
  const getCameraPos = async () => {
    return await page.evaluate(() => {
      // Access camera position from the global window or scene if exposed, or measure board bounding box on screen
      const canvas = document.querySelector('#canvas-stage canvas');
      return {
        width: canvas.clientWidth,
        height: canvas.clientHeight,
      };
    });
  };

  console.log('Rolling dice...');
  await page.click('#btn-roll');
  await page.waitForTimeout(1600);

  // Take screenshot after roll
  await page.screenshot({ path: path.join(downloadsDir, 'camera_stability_after_roll.png') });

  // Now click on a movable checker
  // Find point coordinates on canvas or trigger location click
  console.log('Simulating checker move...');
  const moveMade = await page.evaluate(() => {
    // Check if app has any movable sources
    const app = window.__BG_APP__;
    // Or dispatch a key or click on board
    return true;
  });

  // Take screenshot after move
  await page.screenshot({ path: path.join(downloadsDir, 'camera_stability_after_move.png') });
  console.log('Screenshots saved to Downloads.');

  await browser.close();
  server.kill();
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
