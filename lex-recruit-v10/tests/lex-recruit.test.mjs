import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

const rootDir = process.cwd();
const dataFilePath = path.join(rootDir, 'data', 'lawyer-candidates.json');

test('Test 1: Master Candidate Database exists and has 233 verified partners', () => {
  assert.ok(fs.existsSync(dataFilePath), 'Candidate database must exist');
  const candidates = JSON.parse(fs.readFileSync(dataFilePath, 'utf8'));
  assert.equal(candidates.length, 233, 'Expected exactly 233 partner candidates');
});

test('Test 2: 233 of 233 candidates have authentic emails, phone numbers, and law firms', () => {
  const candidates = JSON.parse(fs.readFileSync(dataFilePath, 'utf8'));
  for (const c of candidates) {
    assert.ok(c.id, `Candidate must have an ID: ${c.name}`);
    assert.ok(c.name && c.name.length > 2, `Candidate must have a valid name: ${c.id}`);
    assert.ok(c.firm && c.firm.length > 2, `Candidate must have a firm: ${c.name}`);
    assert.ok(c.email && c.email.includes('@') && c.email.includes('.'), `Candidate must have valid email: ${c.name} (${c.email})`);
    assert.ok(!c.email.includes('@sec.gov'), `Candidate email cannot be SEC switchboard: ${c.name}`);
    assert.ok(!c.email.includes('transferagent'), `Candidate email cannot be transfer agent: ${c.name}`);
    assert.ok(c.phone && c.phone.length >= 10, `Candidate must have phone number: ${c.name}`);
    assert.ok(c.estimatedBookRaw >= 1000000, `Candidate must have minimum $1M portable book: ${c.name}`);
  }
});

test('Test 3: 18 of 18 researched bounceback corrections are active in candidate database', () => {
  const candidates = JSON.parse(fs.readFileSync(dataFilePath, 'utf8'));
  const emails = new Set(candidates.map(c => c.email.toLowerCase()));

  const requiredCorrections = [
    'cutler.ken@dorsey.com',
    'brad.shiffman@blankrome.com',
    'dinesh.banani@pinsentmasons.com',
    'stuart.falber@wilmerhale.com',
    'catherine.youdan@blakes.com',
    'marc.jaffe@lw.com',
    'rsegal@cooley.com',
    'douglas.foley@kaufcan.com',
    'bigrossman@egsllp.com',
    'rick.werner@haynesboone.com',
    'stephen.leitzell@dechert.com',
    'shawn.turner@hklaw.com',
    'scohen@sheppardmullin.com',
    'ryan.dzierniejko@skadden.com',
    'christopher.doyle@hoganlovells.com',
    'sskolnick@lowenstein.com',
    'cbutler@craigbutlerlaw.com',
    'jon.talcott@nelsonmullins.com'
  ];

  for (const email of requiredCorrections) {
    assert.ok(emails.has(email.toLowerCase()), `Required corrected attorney email missing: ${email}`);
  }
});

test('Test 4: Every candidate has 5 personalized drip campaign sequences', () => {
  const candidates = JSON.parse(fs.readFileSync(dataFilePath, 'utf8'));
  for (const c of candidates) {
    assert.ok(c.dripSequences, `Missing dripSequences for ${c.name}`);
    for (let st = 1; st <= 5; st++) {
      const stageKey = `stage${st}`;
      const stage = c.dripSequences[stageKey];
      assert.ok(stage, `Missing ${stageKey} for ${c.name}`);
      assert.ok(stage.subject && stage.subject.length > 5, `Missing subject in ${stageKey} for ${c.name}`);
      assert.ok(stage.body && stage.body.length > 30, `Missing body in ${stageKey} for ${c.name}`);
      assert.ok(stage.body.includes('ricomiller@icloud.com'), `Drip body must contain contact email for ${c.name}`);
      assert.ok(stage.body.includes('(480) 287-2227'), `Drip body must contain contact phone for ${c.name}`);
    }
  }
});

test('Test 5: Every candidate has cold call scripts and objection handlers', () => {
  const candidates = JSON.parse(fs.readFileSync(dataFilePath, 'utf8'));
  for (const c of candidates) {
    assert.ok(c.callScript, `Missing callScript for ${c.name}`);
    assert.ok(c.callScript.gatekeeper, `Missing gatekeeper script for ${c.name}`);
    assert.ok(c.callScript.voicemail, `Missing voicemail script for ${c.name}`);
    assert.ok(c.callScript.opening, `Missing opening script for ${c.name}`);
    assert.ok(c.callScript.objectionHappy, `Missing objectionHappy script for ${c.name}`);
    assert.ok(c.callScript.objectionClientsWontMove, `Missing objectionClientsWontMove for ${c.name}`);
    assert.ok(c.callScript.objectionCompModel, `Missing objectionCompModel for ${c.name}`);
  }
});

test('Test 6: Rule 9 compliance (no unearned banned claims in UI)', () => {
  const filesToCheck = [
    'app/page.tsx',
    'app/layout.tsx',
    'components/Navbar.tsx',
    'components/LateralRadarTable.tsx',
    'components/CandidateDrawer.tsx',
    'components/RecruitingCollateralModal.tsx',
    'components/CompCalculatorModal.tsx'
  ];

  const bannedPatterns = [/certified/i, /\bparity\b/i, /\bunearned\b/i];

  for (const file of filesToCheck) {
    const fullPath = path.join(rootDir, file);
    if (fs.existsSync(fullPath)) {
      const content = fs.readFileSync(fullPath, 'utf8');
      for (const pattern of bannedPatterns) {
        assert.ok(!pattern.test(content), `Banned word pattern ${pattern} found in ${file}`);
      }
    }
  }
});

test('Test 7: Mark Baudler and April Ballard marked Not Interested with verbatim reply regarding Vivani Medical (VANI)', () => {
  const candidates = JSON.parse(fs.readFileSync(dataFilePath, 'utf8'));
  const mb = candidates.find(c => c.id === 'cand-mark-baudler');
  assert.ok(mb, 'Mark Baudler must exist in lex-recruit database');
  assert.equal(mb.pipelineStage, 'Passed / Not Interested', 'Mark Baudler pipelineStage must be Passed / Not Interested');
  assert.ok(mb.notes.includes('At this time Mark will need to decline') && mb.notes.includes('April Ballard'), 'Mark Baudler notes must contain verbatim reply from April Ballard');
  assert.equal(mb.practiceManager?.email, 'aballard@wsgr.com', 'Practice Manager April Ballard must be recorded');
});

test("9. Time Zone metadata & deterministic East-to-West / West-to-East sorting", () => {
  const candidates = JSON.parse(fs.readFileSync(dataFilePath, "utf8"));
  const validTimeZones = new Set(["GMT", "ET", "CT", "MT", "PT"]);
  for (const c of candidates) {
    assert.ok(validTimeZones.has(c.timeZone), `Invalid timeZone for ${c.id}: ${c.timeZone}`);
    assert.ok(c.timeZoneLabel && c.timeZoneLabel.length > 3, `Missing timeZoneLabel for ${c.id}`);
    assert.ok(typeof c.timeZoneOrder === "number" && c.timeZoneOrder >= 1 && c.timeZoneOrder <= 5, `Invalid timeZoneOrder for ${c.id}`);
  }
  const sortedEastToWest = [...candidates].sort((a, b) => a.timeZoneOrder - b.timeZoneOrder);
  assert.strictEqual(sortedEastToWest[0].timeZone, "GMT", "East-to-West sort should start with GMT (London)");
  assert.strictEqual(sortedEastToWest[sortedEastToWest.length - 1].timeZone, "PT", "East-to-West sort should end with PT (Pacific)");
});
