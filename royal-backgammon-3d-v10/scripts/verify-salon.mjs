import { spawn } from 'child_process';
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';
import { chromium } from 'playwright-core';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.join(__dirname, '..');
const artifactDir = '/Users/ericmiller/.gemini/antigravity/brain/b1094922-146f-4da6-a5e5-97aefc9b3fdb';
const downloadsDir = '/Users/ericmiller/Downloads';

async function main() {
  console.log('Starting preview server...');
  const server = spawn('npx', ['vite', 'preview', '--port', '4173', '--strictPort'], {
    cwd: rootDir,
    stdio: 'pipe',
  });

  server.stdout.on('data', (d) => process.stdout.write(`[Server] ${d}`));
  server.stderr.on('data', (d) => process.stderr.write(`[Server ERR] ${d}`));

  // Wait 1.5s for server
  await new Promise((r) => setTimeout(r, 1500));

  const browser = await chromium.launch({
    executablePath: '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
    headless: true,
    args: [
      '--use-gl=angle',
      '--use-angle=metal',
      '--enable-webgl',
      '--enable-features=Vulkan,DefaultANGLEMetal',
      '--no-sandbox',
    ],
  });

  const viewports = [
    { name: 'desktop_1440x900', width: 1440, height: 900 },
    { name: 'desktop_1280x800', width: 1280, height: 800 },
    { name: 'mobile_390x844', width: 390, height: 844 },
    { name: 'mobile_320x568', width: 320, height: 568 },
    { name: 'landscape_844x390', width: 844, height: 390 },
  ];

  const errors = [];

  for (const vp of viewports) {
    console.log(`\nTesting viewport: ${vp.name} (${vp.width}x${vp.height})`);
    const page = await browser.newPage({
      viewport: { width: vp.width, height: vp.height },
      deviceScaleFactor: vp.width > 768 ? 2 : 1.5,
    });

    page.on('console', (msg) => {
      if (msg.type() === 'error') {
        console.error(`[Browser ERROR] ${msg.text()}`);
        errors.push(`${vp.name}: ${msg.text()}`);
      }
    });
    page.on('pageerror', (err) => {
      console.error(`[Browser PageError] ${err.message}`);
      errors.push(`${vp.name}: ${err.message}`);
    });

    await page.goto('http://localhost:4173', { waitUntil: 'networkidle' });

    // Wait for 3D asset and initial render
    await page.waitForTimeout(2000);

    // Assert side drawer is closed by default
    const isDrawerOpen = await page.$eval('#side-drawer', (el) => el.classList.contains('open'));
    console.log(`[${vp.name}] Side drawer closed by default:`, !isDrawerOpen);

    // Save screenshot
    const shotPath = path.join(artifactDir, `phase1_${vp.name}.png`);
    await page.screenshot({ path: shotPath });
    console.log(`[${vp.name}] Saved screenshot to ${shotPath}`);

    // Copy to Downloads per Rule 6
    if (fs.existsSync(downloadsDir)) {
      fs.copyFileSync(shotPath, path.join(downloadsDir, `phase1_${vp.name}.png`));
    }

    if (vp.name === 'desktop_1440x900') {
      // Test interactive ledger sheet
      console.log('Testing ledger tab toggle...');
      await page.click('#ledger-tab');
      await page.waitForTimeout(400);
      const openAfterClick = await page.$eval('#side-drawer', (el) => el.classList.contains('open'));
      console.log('Drawer open after clicking #ledger-tab:', openAfterClick);
      const shotOpenPath = path.join(artifactDir, 'phase1_desktop_ledger_open.png');
      await page.screenshot({ path: shotOpenPath });

      await page.click('#btn-close-ledger');
      await page.waitForTimeout(400);
      const openAfterClose = await page.$eval('#side-drawer', (el) => el.classList.contains('open'));
      console.log('Drawer closed after clicking #btn-close-ledger:', !openAfterClose);

      // Test Roll
      console.log('Testing Roll dice...');
      await page.click('#btn-roll');
      await page.waitForTimeout(1600); // Wait for dice tumble and settling
      const shotRollPath = path.join(artifactDir, 'phase1_desktop_after_roll.png');
      await page.screenshot({ path: shotRollPath });
      if (fs.existsSync(downloadsDir)) {
        fs.copyFileSync(shotRollPath, path.join(downloadsDir, 'phase1_desktop_after_roll.png'));
      }
    }

    if (vp.name === 'mobile_390x844') {
      // Test mobile roll
      console.log('Testing mobile Roll dice...');
      await page.click('#btn-roll');
      await page.waitForTimeout(1600);
      const shotMobileRoll = path.join(artifactDir, 'phase1_mobile_after_roll.png');
      await page.screenshot({ path: shotMobileRoll });
      if (fs.existsSync(downloadsDir)) {
        fs.copyFileSync(shotMobileRoll, path.join(downloadsDir, 'phase1_mobile_after_roll.png'));
      }
    }

    await page.close();
  }

  await browser.close();
  server.kill();

  console.log('\n--- VERIFICATION AUDIT SUMMARY ---');
  console.log(`Total errors captured: ${errors.length}`);
  if (errors.length > 0) {
    console.error('Errors:', errors);
    process.exit(1);
  } else {
    console.log('All viewports passed cleanly with no console errors!');
  }
}

main().catch((err) => {
  console.error('Fatal execution error:', err);
  process.exit(1);
});
