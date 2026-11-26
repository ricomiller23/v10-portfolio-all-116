const { chromium } = require('playwright');
const path = require('path');
const fs = require('fs');

async function run() {
  console.log('Starting Antikythera Mk II automated browser audit & screenshot suite...');
  const browser = await chromium.launch({
    executablePath: '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
    args: ['--enable-webgl', '--use-gl=angle', '--ignore-gpu-blocklist', '--no-sandbox']
  });

  const context = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const page = await context.newPage();
  const errors = [];

  page.on('console', msg => {
    if (msg.type() === 'error') {
      console.log('CONSOLE ERROR:', msg.text());
      errors.push(msg.text());
    }
  });

  page.on('pageerror', err => {
    console.log('PAGE ERROR:', err.message);
    errors.push(err.message);
  });

  console.log('Navigating to http://localhost:5174/...');
  const resp = await page.goto('http://localhost:5174/', { waitUntil: 'networkidle' });
  console.log('Status:', resp.status());

  await page.waitForSelector('#canvas-container canvas', { timeout: 10000 });
  const canvasBox = await page.locator('#canvas-container canvas').boundingBox();
  console.log('Canvas bounding box:', canvasBox);
  if (!canvasBox || canvasBox.width < 500) {
    throw new Error('Canvas width is too small!');
  }

  const screenshotDir = '/Users/ericmiller/.gemini/antigravity/scratch/antikythera-mk2/docs/screenshots';
  fs.mkdirSync(screenshotDir, { recursive: true });

  // 1. Front View Screenshot
  console.log('Capturing Front View...');
  await page.click('#btn-hud-front');
  await page.waitForTimeout(1000);
  await page.screenshot({ path: path.join(screenshotDir, 'front_view.png') });

  // 2. Back View Screenshot
  console.log('Capturing Back View...');
  await page.click('#btn-hud-back');
  await page.waitForTimeout(1000);
  await page.screenshot({ path: path.join(screenshotDir, 'back_view.png') });

  // 3. Clepsydra View Screenshot
  console.log('Capturing Clepsydra View...');
  await page.click('#btn-hud-clepsydra');
  await page.waitForTimeout(1000);
  await page.screenshot({ path: path.join(screenshotDir, 'clepsydra_view.png') });

  // 4. Anaphoric Sky View Screenshot
  console.log('Capturing Anaphoric Sky View...');
  await page.click('#btn-hud-sky');
  await page.waitForTimeout(1000);
  await page.screenshot({ path: path.join(screenshotDir, 'anaphoric_sky_view.png') });

  // 5. Pin Drum View Screenshot
  console.log('Capturing Pin Drum View...');
  await page.click('#btn-hud-drum');
  await page.waitForTimeout(1000);
  await page.screenshot({ path: path.join(screenshotDir, 'pin_drum_view.png') });

  // 6. Ghost Overlay View Screenshot
  console.log('Capturing Ghost Overlay View...');
  await page.click('#btn-hud-ghost');
  await page.waitForTimeout(1000);
  await page.screenshot({ path: path.join(screenshotDir, 'ghost_overlay_view.png') });

  // 7. Foundry Tab & Synthesis Test
  console.log('Testing Gear-Train Foundry Synthesis...');
  await page.click('button[data-tab="foundry"]');
  await page.waitForTimeout(500);
  await page.click('#btn-foundry-solve');
  await page.waitForTimeout(800);
  await page.screenshot({ path: path.join(screenshotDir, 'foundry_view.png') });

  // 8. Mobile 390x844 Responsive Benchmark
  console.log('Testing Mobile 390x844 responsive layout...');
  await page.setViewportSize({ width: 390, height: 844 });
  await page.waitForTimeout(1000);
  await page.screenshot({ path: path.join(screenshotDir, 'mobile_390x844.png') });
  await page.setViewportSize({ width: 1440, height: 900 });

  // 9. Test Crank Forward & Reverse
  console.log('Testing Crank Transport...');
  const date1 = await page.innerText('#date-display');
  await page.click('#btn-play');
  await page.waitForTimeout(2000);
  const date2 = await page.innerText('#date-display');
  console.log(`Crank play advanced: ${date1} -> ${date2}`);
  if (date1 === date2) throw new Error('Crank play did not advance date');
  await page.click('#btn-play'); // Pause

  await page.click('#btn-reverse');
  await page.click('#btn-play');
  await page.waitForTimeout(2000);
  const date3 = await page.innerText('#date-display');
  console.log(`Crank reverse: ${date2} -> ${date3}`);
  await page.click('#btn-play'); // Pause

  // 10. Test Clepsydra Drive Mode & Tiers
  console.log('Testing Clepsydra Drive Mode...');
  await page.selectOption('#drive-select', 'clepsydra');
  await page.waitForTimeout(300);
  await page.selectOption('#tier-select', 'TIER_2_MEDIEVAL');
  await page.waitForTimeout(300);
  await page.selectOption('#tier-select', 'TIER_3_IDEAL');
  await page.waitForTimeout(300);
  await page.selectOption('#tier-select', 'TIER_1_HELLENISTIC');
  await page.waitForTimeout(300);

  // 11. Copy all screenshots to ~/Downloads
  const downloadDir = '/Users/ericmiller/Downloads';
  const files = fs.readdirSync(screenshotDir);
  for (const f of files) {
    if (f.endsWith('.png')) {
      fs.copyFileSync(path.join(screenshotDir, f), path.join(downloadDir, `Antikythera_Mk2_${f}`));
      console.log(`Exported ${f} to ~/Downloads/Antikythera_Mk2_${f}`);
    }
  }

  await browser.close();

  if (errors.length > 0) {
    console.error('Audit errors:', errors);
    process.exit(1);
  }
  console.log('Antikythera Mk II browser verification PASSED with 0 errors!');
}

run().catch(err => {
  console.error('Audit failed:', err);
  process.exit(1);
});
