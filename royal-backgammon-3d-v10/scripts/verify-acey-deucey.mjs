import { spawn } from "child_process";
import path from "path";
import fs from "fs";
import { fileURLToPath } from "url";
import { chromium } from "playwright-core";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.join(__dirname, "..");
const downloadsDir = "/Users/ericmiller/Downloads";

async function main() {
  console.log("Starting preview server on port 4173...");
  const server = spawn("npx", ["vite", "preview", "--port", "4173", "--strictPort"], {
    cwd: rootDir,
    stdio: "pipe",
  });

  server.stdout.on("data", (d) => process.stdout.write(`[Server] ${d}`));
  server.stderr.on("data", (d) => process.stderr.write(`[Server ERR] ${d}`));

  await new Promise((r) => setTimeout(r, 1500));

  const browser = await chromium.launch({
    executablePath: "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
    headless: true,
    args: ["--use-gl=angle", "--use-angle=metal", "--enable-webgl", "--no-sandbox"],
  });

  const errors = [];

  // ==================== 1. DESKTOP VIEWPORT (1440x900) ====================
  console.log("\n--- Testing Desktop Viewport (1440x900) ---");
  const page = await browser.newPage({
    viewport: { width: 1440, height: 900 },
    deviceScaleFactor: 2,
  });

  page.on("console", (msg) => {
    if (msg.type() === "error") {
      console.error(`[Browser ERROR] ${msg.text()}`);
      errors.push(msg.text());
    }
  });
  page.on("pageerror", (err) => {
    console.error(`[Browser PageError] ${err.message}`);
    errors.push(err.message);
  });

  await page.goto("http://localhost:4173", { waitUntil: "networkidle" });
  await page.waitForTimeout(2000);

  // Assert Opening Modal is visible
  const isOpeningOpen = await page.$eval("#opening-dialog", (el) => el.open);
  console.log("Opening Modal is open upon table arrival:", isOpeningOpen);
  if (!isOpeningOpen) throw new Error("Expected #opening-dialog to be open on launch");

  // Assert default skill is Club Casual
  const defaultDiff = await page.$eval("#opening-difficulty", (el) => el.value);
  console.log("Default difficulty in opening dialog:", defaultDiff);
  if (defaultDiff !== "club") throw new Error(`Expected default difficulty "club", got "${defaultDiff}"`);

  // Assert Black role tag shows Club Casual AI
  const blackRoleText = await page.$eval("#label-b-role", (el) => el.textContent.trim());
  console.log("Black role label:", blackRoleText);
  if (!blackRoleText.includes("Club Casual AI")) {
    throw new Error(`Expected Black role label to contain "Club Casual AI", got "${blackRoleText}"`);
  }

  // Take screenshot of Opening Dialog
  const shotOpening = path.join(downloadsDir, "royal_backgammon_opening_dialog.png");
  await page.screenshot({ path: shotOpening });
  console.log("Saved Opening Dialog screenshot to:", shotOpening);

  // Click Acey-Deucey variant card
  console.log("Selecting Acey-Deucey variant card...");
  await page.click("#card-variant-acey");
  await page.waitForTimeout(300);

  const isAceyActive = await page.$eval("#card-variant-acey", (el) => el.classList.contains("active"));
  console.log("Acey-Deucey card active:", isAceyActive);
  if (!isAceyActive) throw new Error("Acey-Deucey card failed to become active on click");

  // Click Take Your Seat & Play
  console.log("Clicking Take Your Seat & Play button...");
  await page.click("#btn-start-opening-game");
  await page.waitForTimeout(500);

  const isOpeningClosed = await page.$eval("#opening-dialog", (el) => !el.open);
  console.log("Opening Modal closed after selection:", isOpeningClosed);

  // Assert Acey-Deucey telemetry
  const variantBadgeText = await page.$eval("#hud-variant-badge", (el) => el.textContent.trim());
  console.log("HUD Variant Badge:", variantBadgeText);
  if (variantBadgeText !== "Acey-Deucey") {
    throw new Error(`Expected HUD Variant Badge "Acey-Deucey", got "${variantBadgeText}"`);
  }

  const pipsW = await page.$eval("#pips-w", (el) => el.textContent.trim());
  const pipsB = await page.$eval("#pips-b", (el) => el.textContent.trim());
  console.log(`Acey-Deucey starting pips: White ${pipsW}, Black ${pipsB}`);
  if (pipsW !== "375" || pipsB !== "375") {
    throw new Error(`Expected 375 pips for both in Acey-Deucey, got W:${pipsW} B:${pipsB}`);
  }

  const isCubeDisabled = await page.$eval("#btn-double", (el) => el.disabled);
  const cubeValText = await page.$eval("#hud-cube-val", (el) => el.textContent.trim());
  console.log(`Cube disabled: ${isCubeDisabled}, Cube display: ${cubeValText}`);
  if (!isCubeDisabled || cubeValText !== "—") {
    throw new Error("Doubling Cube must be disabled and display '—' in Acey-Deucey");
  }

  // Take screenshot of Acey-Deucey board setup
  const shotAceyBoard = path.join(downloadsDir, "royal_backgammon_acey_deucey_board.png");
  await page.screenshot({ path: shotAceyBoard });
  console.log("Saved Acey-Deucey board screenshot to:", shotAceyBoard);

  // Test Opening Roll in Acey-Deucey
  console.log("Testing Opening Roll in Acey-Deucey...");
  await page.click("#btn-roll");
  await page.waitForTimeout(2500);

  const bannerText = await page.$eval("#status-banner", (el) => el.textContent.trim());
  console.log("Status banner after roll:", bannerText);

  // Open side drawer via ledger tab to access New Game
  console.log("Opening ledger tab...");
  await page.click("#ledger-tab");
  await page.waitForTimeout(400);

  console.log("Testing New Game button inside drawer...");
  await page.click("#btn-new-game");
  await page.waitForTimeout(500);

  const isModalOpenAgain = await page.$eval("#opening-dialog", (el) => el.open);
  console.log("Opening Dialog re-opened on New Game:", isModalOpenAgain);

  // Switch back to Classic Royal Backgammon
  console.log("Switching back to Classic Royal Backgammon...");
  await page.click("#card-variant-classic");
  await page.click("#btn-start-opening-game");
  await page.waitForTimeout(500);

  const classicPipsW = await page.$eval("#pips-w", (el) => el.textContent.trim());
  console.log("Classic White pips after reset:", classicPipsW);
  if (classicPipsW !== "167") {
    throw new Error(`Expected 167 pips for Classic setup, got ${classicPipsW}`);
  }

  await page.close();

  // ==================== 2. MOBILE VIEWPORT (390x844 iPhone) ====================
  console.log("\n--- Testing Mobile Viewport (390x844) ---");
  const mobilePage = await browser.newPage({
    viewport: { width: 390, height: 844 },
    deviceScaleFactor: 2,
    isMobile: true,
  });

  mobilePage.on("console", (msg) => {
    if (msg.type() === "error") errors.push(`[Mobile] ${msg.text()}`);
  });
  mobilePage.on("pageerror", (err) => errors.push(`[Mobile] ${err.message}`));

  await mobilePage.goto("http://localhost:4173", { waitUntil: "networkidle" });
  await mobilePage.waitForTimeout(2000);

  // Select Acey-Deucey on mobile
  await mobilePage.click("#card-variant-acey");
  await mobilePage.click("#btn-start-opening-game");
  await mobilePage.waitForTimeout(500);

  // Assert no horizontal overflow
  const scrollWidth = await mobilePage.evaluate(() => document.documentElement.scrollWidth);
  const clientWidth = await mobilePage.evaluate(() => document.documentElement.clientWidth);
  console.log(`Mobile width check: scrollWidth=${scrollWidth}, clientWidth=${clientWidth}`);
  if (scrollWidth > clientWidth) {
    throw new Error(`Horizontal blowout detected: scrollWidth (${scrollWidth}) > clientWidth (${clientWidth})`);
  }

  // Test mobile drawer toggle
  console.log("Testing mobile drawer toggle hamburger...");
  await mobilePage.click("#btn-mobile-drawer");
  await mobilePage.waitForTimeout(400);

  const isMobileDrawerOpen = await mobilePage.$eval("#side-drawer", (el) => el.classList.contains("open"));
  console.log("Mobile side drawer opened:", isMobileDrawerOpen);

  await mobilePage.click("#btn-close-ledger");
  await mobilePage.waitForTimeout(400);

  const isMobileDrawerClosed = await mobilePage.$eval("#side-drawer", (el) => !el.classList.contains("open"));
  console.log("Mobile side drawer closed:", isMobileDrawerClosed);

  // Take mobile screenshot
  const shotMobile = path.join(downloadsDir, "royal_backgammon_mobile_acey_deucey.png");
  await mobilePage.screenshot({ path: shotMobile });
  console.log("Saved mobile screenshot to:", shotMobile);

  await mobilePage.close();
  await browser.close();
  server.kill();

  console.log("\n=== AUTOMATED AUDIT RESULT ===");
  console.log(`Total browser errors: ${errors.length}`);
  if (errors.length > 0) {
    console.error("Captured errors:", errors);
    process.exit(1);
  }
  console.log("All automated browser checks passed cleanly!");
}

main().catch((err) => {
  console.error("Fatal audit execution error:", err);
  process.exit(1);
});
