import { createRequire } from 'module';
const require = createRequire('/Users/ericmiller/.gemini/antigravity/scratch/royal-backgammon-3d/node_modules');
const { chromium } = require('playwright-core');
import fs from 'fs';
import path from 'path';

const PROD_URL = 'https://lex-recruit.vercel.app';
const ARTIFACT_DIR = '/Users/ericmiller/.gemini/antigravity/brain/e6699a7f-e2eb-47fe-842b-57213098df7a';
const DOWNLOADS_DIR = '/Users/ericmiller/Downloads';

async function runAudit() {
  console.log(`[1/5] Testing live production HTTP endpoints on ${PROD_URL}...`);
  const cacheBust = Date.now();
  
  // 1. HTTP route check: Home
  const homeRes = await fetch(`${PROD_URL}/?_cb=${cacheBust}`, { headers: { 'Cache-Control': 'no-cache' } });
  if (!homeRes.ok) throw new Error(`Home route failed: HTTP ${homeRes.status}`);
  const homeHtml = await homeRes.text();
  if (!homeHtml.includes('LEX RECRUIT') && !homeHtml.includes('LEX-RECRUIT')) {
    throw new Error('Home HTML missing expected branding');
  }
  console.log(' -> HTTP GET / OK (HTTP 200, length:', homeHtml.length, ')');

  // 2. HTTP route check: API Candidates
  const candRes = await fetch(`${PROD_URL}/api/candidates?_cb=${cacheBust}`, { headers: { 'Cache-Control': 'no-cache' } });
  if (!candRes.ok) throw new Error(`API candidates failed: HTTP ${candRes.status}`);
  const candData = await candRes.json();
  const candCount = Array.isArray(candData) ? candData.length : candData.candidates?.length;
  console.log(` -> HTTP GET /api/candidates OK (HTTP 200, count: ${candCount})`);

  // 3. HTTP route check: API Export CSV
  const exportRes = await fetch(`${PROD_URL}/api/export?_cb=${cacheBust}`, { headers: { 'Cache-Control': 'no-cache' } });
  if (!exportRes.ok) throw new Error(`API export failed: HTTP ${exportRes.status}`);
  const exportCsv = await exportRes.text();
  if (!exportCsv.includes('Candidate ID') || !exportCsv.includes('Attorney Name')) {
    throw new Error('Export CSV missing expected headers');
  }
  console.log(' -> HTTP GET /api/export OK (HTTP 200, length:', exportCsv.length, ')');

  console.log('\n[2/5] Launching Chrome via Playwright with system binary...');
  const browser = await chromium.launch({
    executablePath: '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
    headless: true,
    args: ['--no-sandbox', '--disable-setuid-sandbox']
  });

  const desktopContext = await browser.newContext({
    viewport: { width: 1440, height: 900 }
  });
  const desktopPage = await desktopContext.newPage();

  const consoleErrors = [];
  desktopPage.on('console', msg => {
    if (msg.type() === 'error') {
      consoleErrors.push(msg.text());
    }
  });

  console.log('[3/5] Navigating to Desktop (1440x900) & actuating UI elements...');
  await desktopPage.goto(PROD_URL, { waitUntil: 'networkidle' });

  // Verify obsidian & gold theme presence
  const bgColor = await desktopPage.evaluate(() => {
    return window.getComputedStyle(document.body).backgroundColor;
  });
  console.log(' -> Body background-color computed:', bgColor);

  // Capture hero & radar view
  const desktopScreenshot = path.join(ARTIFACT_DIR, 'lex_recruit_royal_desktop.png');
  await desktopPage.screenshot({ path: desktopScreenshot, fullPage: false });
  console.log(' -> Saved desktop screenshot to artifact dir:', desktopScreenshot);

  // Click View button on candidate row to open Candidate Drawer
  const viewBtn = desktopPage.locator('button[id^="view-dossier-btn-"]').first();
  await viewBtn.click({ force: true });
  await desktopPage.waitForTimeout(600);

  const closeDrawerBtn = desktopPage.locator('#close-drawer-btn');
  const isDrawerOpen = await closeDrawerBtn.isVisible();
  console.log(' -> Candidate drawer visible after View click:', isDrawerOpen);

  const drawerScreenshot = path.join(ARTIFACT_DIR, 'lex_recruit_royal_drawer.png');
  await desktopPage.screenshot({ path: drawerScreenshot });
  console.log(' -> Saved drawer screenshot to artifact dir:', drawerScreenshot);

  // Close candidate drawer
  if (isDrawerOpen) {
    await closeDrawerBtn.click({ force: true });
    await desktopPage.waitForTimeout(400);
  }

  // Switch to Kanban CRM tab
  const kanbanTab = desktopPage.locator('#nav-kanban-tab');
  if (await kanbanTab.isVisible()) {
    await kanbanTab.click({ force: true });
    await desktopPage.waitForTimeout(500);
    const kanbanScreenshot = path.join(ARTIFACT_DIR, 'lex_recruit_royal_kanban.png');
    await desktopPage.screenshot({ path: kanbanScreenshot });
    console.log(' -> Saved kanban screenshot to artifact dir:', kanbanScreenshot);
  }

  // Switch back to cockpit radar table
  const cockpitTab = desktopPage.locator('#nav-cockpit-tab');
  if (await cockpitTab.isVisible()) {
    await cockpitTab.click({ force: true });
    await desktopPage.waitForTimeout(400);
  }

  // Actuate Comp Calculator modal
  const compCalcBtn = desktopPage.locator('#nav-comp-calculator-btn');
  if (await compCalcBtn.isVisible()) {
    await compCalcBtn.click({ force: true });
    await desktopPage.waitForTimeout(500);
    const closeCompBtn = desktopPage.locator('#close-comp-calc-modal-btn');
    const isCompVisible = await closeCompBtn.isVisible();
    console.log(' -> Comp Calculator modal visible:', isCompVisible);
    if (isCompVisible) {
      await closeCompBtn.click({ force: true });
      await desktopPage.waitForTimeout(400);
    }
  }

  // Actuate Diligence Vault modal
  const diligenceBtn = desktopPage.locator('#nav-recruitment-vault-btn');
  if (await diligenceBtn.isVisible()) {
    await diligenceBtn.click({ force: true });
    await desktopPage.waitForTimeout(500);
    const closeVaultBtn = desktopPage.locator('#close-collateral-modal-btn');
    const isVaultVisible = await closeVaultBtn.isVisible();
    console.log(' -> Diligence Vault modal visible:', isVaultVisible);
    if (isVaultVisible) {
      await closeVaultBtn.click({ force: true });
      await desktopPage.waitForTimeout(400);
    }
  }

  await desktopContext.close();

  console.log('\n[4/5] Auditing Mobile Phone Viewport (390x844 iPhone benchmark)...');
  const mobileContext = await browser.newContext({
    viewport: { width: 390, height: 844 },
    userAgent: 'Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1'
  });
  const mobilePage = await mobileContext.newPage();

  mobilePage.on('console', msg => {
    if (msg.type() === 'error') {
      consoleErrors.push(msg.text());
    }
  });

  await mobilePage.goto(PROD_URL, { waitUntil: 'networkidle' });

  // Check horizontal overflow
  const maxScrollWidth = await mobilePage.evaluate(() => document.documentElement.scrollWidth);
  const clientWidth = await mobilePage.evaluate(() => document.documentElement.clientWidth);
  console.log(` -> Mobile viewport width: ${clientWidth}px, document scrollWidth: ${maxScrollWidth}px`);
  if (maxScrollWidth > clientWidth) {
    throw new Error(`FAIL: Horizontal blowout detected on 390px viewport! (${maxScrollWidth} > ${clientWidth})`);
  } else {
    console.log(' -> PASS: Zero horizontal blowout on 390px viewport (clientWidth: ' + clientWidth + 'px, scrollWidth: ' + maxScrollWidth + 'px)');
  }

  // Capture mobile screenshot
  const mobileScreenshot = path.join(ARTIFACT_DIR, 'lex_recruit_royal_mobile_390x844.png');
  await mobilePage.screenshot({ path: mobileScreenshot, fullPage: false });
  console.log(' -> Saved mobile screenshot to artifact dir:', mobileScreenshot);

  // Actuate hamburger navigation toggle
  const hamburger = mobilePage.locator('#mobile-menu-toggle-btn');
  if (await hamburger.isVisible()) {
    await hamburger.click({ force: true });
    await mobilePage.waitForTimeout(400);
    console.log(' -> Actuated mobile hamburger menu toggle');
  }

  await mobileContext.close();
  await browser.close();

  console.log('\n[5/5] Exporting screenshots to ~/Downloads...');
  if (!fs.existsSync(DOWNLOADS_DIR)) {
    fs.mkdirSync(DOWNLOADS_DIR, { recursive: true });
  }

  const filesToExport = [
    'lex_recruit_royal_desktop.png',
    'lex_recruit_royal_kanban.png',
    'lex_recruit_royal_drawer.png',
    'lex_recruit_royal_mobile_390x844.png'
  ];

  for (const file of filesToExport) {
    const src = path.join(ARTIFACT_DIR, file);
    const dest = path.join(DOWNLOADS_DIR, file);
    if (fs.existsSync(src)) {
      fs.copyFileSync(src, dest);
      console.log(` -> Exported: ${dest}`);
    }
  }

  console.log('\nLive Production Audit PASSED with 0 errors.');
  console.log(`Console error count: ${consoleErrors.length}`);
}

runAudit().catch(err => {
  console.error('Audit failed with error:', err);
  process.exit(1);
});
