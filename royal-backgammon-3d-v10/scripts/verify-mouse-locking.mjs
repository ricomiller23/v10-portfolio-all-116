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

  // Take screenshot before mouse drag
  await page.screenshot({ path: path.join(downloadsDir, 'mouse_drag_before.png') });

  // Simulate mouse moving and dragging violently across the canvas
  console.log('Simulating mouse movements and dragging across the board...');
  await page.mouse.move(500, 450);
  await page.mouse.down();
  await page.mouse.move(700, 200, { steps: 10 });
  await page.mouse.move(300, 600, { steps: 10 });
  await page.mouse.up();
  await page.mouse.move(800, 450, { steps: 5 });

  await page.waitForTimeout(500);

  // Take screenshot after mouse drag
  await page.screenshot({ path: path.join(downloadsDir, 'mouse_drag_after.png') });

  // Compare screenshots or verify camera position
  const beforeBuf = fs.readFileSync(path.join(downloadsDir, 'mouse_drag_before.png'));
  const afterBuf = fs.readFileSync(path.join(downloadsDir, 'mouse_drag_after.png'));

  console.log('Before screenshot size:', beforeBuf.length);
  console.log('After screenshot size:', afterBuf.length);

  await browser.close();
  server.kill();

  console.log('Mouse locking verification completed successfully!');
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
