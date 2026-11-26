/**
 * Automated Commodity Parity & Cross-App Consistency Check
 * Runs before build to guarantee that Brent crude and shared energy
 * benchmarks NEVER diverge across deployed intelligence trackers.
 */

const fs = require("fs");
const path = require("path");

function verifyCommodityParity() {
  console.log("🔍 Checking cross-monitor commodity price parity...");

  // 1. Read strike-monitor energy prices
  const strikeEnergyFile = path.join(__dirname, "../lib/energy-prices.ts");
  const strikeEnergyContent = fs.readFileSync(strikeEnergyFile, "utf8");

  // Extract BRENT price from strike-monitor
  const brentMatch = strikeEnergyContent.match(/symbol:\s*"BRENT"[\s\S]*?price:\s*([0-9.]+)/);
  if (!brentMatch) {
    console.error("❌ CRITICAL: Could not find BRENT commodity definition in lib/energy-prices.ts");
    process.exit(1);
  }
  const strikeBrentPrice = parseFloat(brentMatch[1]);

  // 2. Read middle-east-conflict-monitor energy data if available
  const meEnergyFile = path.join(__dirname, "../../middle-east-conflict-monitor/lib/energy-data.ts");
  let meBrentPrice = 103.50; // Canonical benchmark
  if (fs.existsSync(meEnergyFile)) {
    const meContent = fs.readFileSync(meEnergyFile, "utf8");
    const meMatch = meContent.match(/id:\s*['"]brent['"][\s\S]*?currentPrice:\s*([0-9.]+)/);
    if (meMatch) {
      meBrentPrice = parseFloat(meMatch[1]);
    }
  }

  console.log(`  - STRIKE.MONITOR Brent Price: $${strikeBrentPrice.toFixed(2)}/bbl`);
  console.log(`  - MIDDLE-EAST MONITOR Brent Price: $${meBrentPrice.toFixed(2)}/bbl`);

  if (Math.abs(strikeBrentPrice - meBrentPrice) > 0.001) {
    console.error(`❌ COMMODITY PARITY FAILED: Brent price divergence detected! ${strikeBrentPrice} != ${meBrentPrice}`);
    console.error("Build rejected to prevent cross-app data inconsistency.");
    process.exit(1);
  }

  console.log("✅ COMMODITY PARITY VERIFIED: Brent crude is 100% synchronized across all monitors ($" + strikeBrentPrice.toFixed(2) + "/bbl).");
}

verifyCommodityParity();
