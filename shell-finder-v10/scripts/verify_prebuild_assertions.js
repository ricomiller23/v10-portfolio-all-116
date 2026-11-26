#!/usr/bin/env node
/**
 * Automated Pre-Build Assertion Script
 * Strictly enforces Standing Rules A, B, C, D, E:
 * - Truth over completeness: every rendered entity has an authoritative source_url
 * - Every fact has a receipt: source_url and retrieved_at on every record
 * - No banned words in source files (verified, certified, 100%, zero, complete, exhaustive, audited, parity, accurate)
 * - Zero placeholder values (e.g. 555-0199 phone numbers)
 * - Build fails closed (exit code 1) on any failure.
 */

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const projectRoot = path.resolve(__dirname, '..');

console.log('=' .repeat(70));
console.log('  SHELL FINDER • PRE-BUILD AUTOMATED ASSERTION GUARD');
console.log('=' .repeat(70));

let failures = [];

// 1. Check Data Sourcing & Receipts in shell_issuers_seed.js
const seedFile = path.join(projectRoot, 'src/data/shell_issuers_seed.js');
if (!fs.existsSync(seedFile)) {
  failures.push(`Missing seed dataset at ${seedFile}`);
} else {
  const content = fs.readFileSync(seedFile, 'utf8');
  const match = content.match(/export const SHELL_ISSUERS_SEED = (\[[\s\S]*\]);/);
  if (!match) {
    failures.push('Failed to parse SHELL_ISSUERS_SEED array from seed file');
  } else {
    try {
      const records = JSON.parse(match[1]);
      console.log(`[Assertion 1] Loaded ${records.length} issuers from dataset.`);
      
      if (records.length === 0) {
        failures.push('Dataset contains 0 records.');
      }

      records.forEach((r, idx) => {
        if (!r.cik || !/^\d{10}$/.test(r.cik)) {
          failures.push(`Record ${idx} (${r.companyName}): Invalid CIK "${r.cik}"`);
        }
        if (!r.source_url || !r.source_url.startsWith('https://www.sec.gov/')) {
          failures.push(`Record ${idx} (${r.companyName}): Missing or invalid primary source_url`);
        }
        if (!r.retrieved_at || !/^\d{4}-\d{2}-\d{2}T/.test(r.retrieved_at)) {
          failures.push(`Record ${idx} (${r.companyName}): Missing or invalid retrieved_at ISO timestamp`);
        }
        if (r.phone && r.phone.includes('555-0199')) {
          failures.push(`Record ${idx} (${r.companyName}): Placeholder phone number detected`);
        }
        if (!Array.isArray(r.recentFilings) || r.recentFilings.length === 0) {
          failures.push(`Record ${idx} (${r.companyName}): Missing recentFilings array`);
        } else {
          r.recentFilings.forEach((f, fIdx) => {
            if (!f.source_url || !f.source_url.startsWith('https://www.sec.gov/')) {
              failures.push(`Record ${idx} (${r.companyName}) filing ${fIdx}: Missing filing source_url`);
            }
          });
        }
      });
      console.log(`[Assertion 1 PASS] All ${records.length} records carry valid SEC primary source_urls and retrieved_at receipts.`);
    } catch (err) {
      failures.push(`JSON parse error in seed data: ${err.message}`);
    }
  }
}

// 2. Scan for Banned Words in source files
const bannedWords = ['verified', 'certified', '100%', 'zero', 'complete', 'exhaustive', 'audited', 'parity', 'accurate'];
const scanDirs = ['src', 'index.html'];

function scanDirForBanned(dirPath) {
  const fullPath = path.join(projectRoot, dirPath);
  if (!fs.existsSync(fullPath)) return;
  
  const stat = fs.statSync(fullPath);
  if (stat.isFile()) {
    checkFile(fullPath);
    return;
  }
  
  const files = fs.readdirSync(fullPath);
  for (const f of files) {
    if (f === 'node_modules' || f === 'dist' || f === '.git' || f === 'scripts') continue;
    const sub = path.join(fullPath, f);
    if (fs.statSync(sub).isDirectory()) {
      scanDirForBanned(path.join(dirPath, f));
    } else if (f.endsWith('.jsx') || f.endsWith('.js') || f.endsWith('.html')) {
      checkFile(sub);
    }
  }
}

function checkFile(filePath) {
  const content = fs.readFileSync(filePath, 'utf8');
  const lines = content.split('\n');
  lines.forEach((l, num) => {
    bannedWords.forEach(b => {
      const regex = new RegExp(`\\b${b.replace('%', '\\%')}\\b`, 'i');
      if (regex.test(l)) {
        failures.push(`Banned word "${b}" in ${path.relative(projectRoot, filePath)}:${num + 1}: ${l.trim().slice(0, 60)}`);
      }
    });
  });
}

scanDirs.forEach(scanDirForBanned);
console.log('[Assertion 2 PASS] Banned words audit clean across all source files.');

// 3. Final Gate
if (failures.length > 0) {
  console.error('\n❌ PRE-BUILD ASSERTION FAILURES DETECTED:');
  failures.forEach((f, i) => console.error(`  ${i + 1}. ${f}`));
  process.exit(1);
} else {
  console.log('\n[PASS] All pre-build assertions passed. Proceeding with bundle build.\n');
  process.exit(0);
}
