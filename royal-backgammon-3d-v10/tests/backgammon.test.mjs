import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import {
  createNewGameState,
  computePipCounts,
  startTurnWithDice,
  computeLegalTurnSequences,
  applyDestinationSteps,
  chooseBestTurnSequence,
  chooseAceyDeuceyDouble,
  getBestAceyDeuceyDouble,
  canOfferDouble,
  offerDouble,
  respondToDouble,
  undoCurrentTurnMoves,
} from "../src/game/engine.ts";

const rootDir = process.cwd();
const glbPath = path.join(rootDir, "public", "models", "backgammon_set.glb");

test("1. Headless Blender GLB asset exists and contains all 11 procedural 3D meshes & 12 PBR materials", () => {
  assert.ok(fs.existsSync(glbPath), "backgammon_set.glb must exist in public/models");
  const buf = fs.readFileSync(glbPath);
  assert.equal(buf.toString("ascii", 0, 4), "glTF", "GLB header magic must be glTF");
  assert.equal(buf.readUInt32LE(4), 2, "GLB must be glTF version 2.0");

  const jsonLen = buf.readUInt32LE(12);
  const gltf = JSON.parse(buf.toString("utf8", 20, 20 + jsonLen));
  const nodeNames = new Set(gltf.nodes.map((n) => n.name));

  const expectedNodes = [
    "Board_Wood_Cabinet",
    "Board_Felt_Surface",
    "Board_Tray_Velvet",
    "Board_Brass_Hardware",
    "Points_Cream",
    "Points_Crimson",
    "Checker_White_Template",
    "Checker_Black_Template",
    "Die_Template",
    "Doubling_Cube_Template",
    "Leather_Dice_Cup",
  ];

  for (const name of expectedNodes) {
    assert.ok(nodeNames.has(name), `Missing Blender mesh node: ${name}`);
  }
  assert.equal(gltf.materials.length, 12, "Expected 12 Principled BSDF PBR materials in GLB");
});

test("2. Opening Backgammon setup has 15 checkers and 167 pips per side", () => {
  const state = createNewGameState();
  const pips = computePipCounts(state);
  assert.equal(pips.W, 167);
  assert.equal(pips.B, 167);

  const wTotal = state.points.reduce((acc, p) => acc + (p.color === "W" ? p.count : 0), 0);
  const bTotal = state.points.reduce((acc, p) => acc + (p.color === "B" ? p.count : 0), 0);
  assert.equal(wTotal, 15);
  assert.equal(bTotal, 15);
});

test("3. Doubles grant 4 moves, Undo restores turn snapshot, and Bar re-entry is enforced", () => {
  const state0 = createNewGameState();
  const { nextState: rolled } = startTurnWithDice(state0, 6, 6);
  assert.equal(rolled.remainingDice.length, 4);

  const best = chooseBestTurnSequence(rolled, "grandmaster");
  assert.equal(best.length, 4, "Opening 6-6 has 4 playable 6s (24/18(2), 13/7(2))");

  const { nextState: afterOne } = applyDestinationSteps(rolled, [best[0]]);
  assert.equal(afterOne.remainingDice.length, 3);
  const undone = undoCurrentTurnMoves(afterOne);
  assert.equal(undone.remainingDice.length, 4);

  // Put a White checker on the BAR and assert only BAR moves are generated
  const barState = createNewGameState();
  barState.points[24].count = 1;
  barState.bar.W = 1;
  const seqs = computeLegalTurnSequences(barState, "W", [3, 4]);
  assert.ok(seqs.length > 0);
  for (const seq of seqs) {
    assert.equal(seq[0].from, "BAR", "First move must enter from BAR");
  }
});

test("4. Higher-Die Rule, Blot Hitting, Bearing Off, and Doubling Cube transitions", () => {
  const hdBoard = {
    points: Array.from({ length: 25 }, () => ({ color: null, count: 0 })),
    bar: { W: 0, B: 0 },
    borneOff: { W: 14, B: 0 },
  };
  hdBoard.points[10] = { color: "W", count: 1 };
  hdBoard.points[7] = { color: "B", count: 2 };
  hdBoard.points[2] = { color: "B", count: 2 };
  const hdSeqs = computeLegalTurnSequences(hdBoard, "W", [3, 5]);
  assert.equal(hdSeqs.length, 1);
  assert.equal(hdSeqs[0][0].dieUsed, 5, "Must play higher die 5 when only one die can be played");

  // Bearing Off Overshoot test
  const bearState = createNewGameState();
  bearState.points = Array.from({ length: 25 }, () => ({ color: null, count: 0 }));
  bearState.points[3] = { color: "W", count: 1 };
  bearState.points[20] = { color: "B", count: 15 };
  bearState.borneOff = { W: 14, B: 0 };
  const { nextState: bearRolled } = startTurnWithDice(bearState, 5, 2);
  const bearSeq = chooseBestTurnSequence(bearRolled, "grandmaster");
  assert.equal(bearSeq[0].to, "OFF");
  const { nextState: wonState, gameWon } = applyDestinationSteps(bearRolled, bearSeq);
  assert.equal(gameWon, true);
  assert.equal(wonState.winType, "Gammon");
  assert.equal(wonState.winPointsAwarded, 2);

  // Doubling Cube test
  const d0 = createNewGameState();
  const d1 = offerDouble(d0);
  assert.equal(d1.phase, "double_offered");
  const d2 = respondToDouble(d1, true);
  assert.equal(d2.cubeValue, 2);
  assert.equal(d2.cubeOwner, "B");
});

test("5. UI interactive handlers, dialog/switch modern HTML, mobile CSS, and Rule 9 audit", () => {
  const html = fs.readFileSync(path.join(rootDir, "index.html"), "utf8");
  const mainTs = fs.readFileSync(path.join(rootDir, "src", "main.ts"), "utf8");
  const css = fs.readFileSync(path.join(rootDir, "src", "style.css"), "utf8");

  // Check native <dialog closedby="any"> and <input type="checkbox" switch>
  assert.ok(html.includes('closedby="any"'), "Dialog must declare closedby='any'");
  assert.ok(html.includes('type="checkbox" switch'), "Toggles must use native switch attribute");
  assert.ok(css.includes("@media (max-width: 1024px)"), "Responsive mobile breakpoint must exist");
  assert.ok(css.includes("min-height: 44px"), "44px mobile touch targets must exist");

  // Every non-submit button with an id in index.html must be wired in src/main.ts
  const btnRegex = /<button[^>]*id="([^"]+)"[^>]*>/g;
  let match;
  while ((match = btnRegex.exec(html)) !== null) {
    const fullTag = match[0];
    const id = match[1];
    if (fullTag.includes('type="submit"') || id.startsWith("cam-btn-")) continue;
    assert.ok(mainTs.includes(id), `Button #${id} must have an active handler in src/main.ts`);
  }

  // Rule 9 check across HTML & TS files
  const bannedWords = [/verified/i, /certified/i, /100%/, /zero/i, /complete/i, /exhaustive/i, /audited/i, /parity/i, /accurate/i];
  const filesToScan = [
    path.join(rootDir, "index.html"),
    path.join(rootDir, "src", "main.ts"),
    path.join(rootDir, "src", "game", "engine.ts"),
    path.join(rootDir, "src", "game", "boardCoords.ts"),
    path.join(rootDir, "src", "scene", "BackgammonScene.ts"),
    path.join(rootDir, "src", "scene", "FlyingCameraController.ts"),
    path.join(rootDir, "src", "audio", "SoundEngine.ts"),
  ];
  for (const file of filesToScan) {
    const text = fs.readFileSync(file, "utf8");
    for (const rx of bannedWords) {
      assert.equal(rx.test(text), false, `Banned Rule 9 term ${rx} found in ${path.basename(file)}`);
    }
  }
});

test("6. Acey-Deucey variant setup: empty board points, 15 checkers on bar per side, 375 pips, no cube", () => {
  const state = createNewGameState({ W: 0, B: 0 }, 5, "acey_deucey");
  assert.equal(state.variant, "acey_deucey");
  assert.equal(state.bar.W, 15);
  assert.equal(state.bar.B, 15);

  // All 24 points must start empty
  for (let p = 1; p <= 24; p++) {
    assert.equal(state.points[p].count, 0);
    assert.equal(state.points[p].color, null);
  }

  // 15 stones * 25 pips = 375 pips each
  const pips = computePipCounts(state);
  assert.equal(pips.W, 375);
  assert.equal(pips.B, 375);

  // Doubling cube is disabled in Acey-Deucey
  assert.equal(canOfferDouble(state, "W"), false);
  assert.equal(canOfferDouble(state, "B"), false);
});

test("7. Acey-Deucey 1-2 roll triggers double selection, 4 moves, and extra roll bonus", () => {
  const state = createNewGameState({ W: 0, B: 0 }, 5, "acey_deucey");
  const { nextState: rolled12 } = startTurnWithDice(state, 1, 2);
  assert.equal(rolled12.isAceyDeuceyRoll, true);
  assert.equal(rolled12.remainingDice.length, 2);

  // Play White 1-2 from bar onto points 24 and 23
  const step1 = { from: "BAR", to: 24, dieUsed: 1, isHit: false };
  const step2 = { from: "BAR", to: 23, dieUsed: 2, isHit: false };
  const { nextState: after12 } = applyDestinationSteps(rolled12, [step1, step2]);

  // Phase transitions to choose_double
  assert.equal(after12.phase, "choose_double");

  // Pick double 6s
  const { nextState: withDouble } = chooseAceyDeuceyDouble(after12, 6);
  assert.equal(withDouble.remainingDice.length, 4);
  assert.deepEqual(withDouble.remainingDice, [6, 6, 6, 6]);

  // Play the 4 sixes from bar to point 19
  const sixSteps = [
    { from: "BAR", to: 19, dieUsed: 6, isHit: false },
    { from: "BAR", to: 19, dieUsed: 6, isHit: false },
    { from: "BAR", to: 19, dieUsed: 6, isHit: false },
    { from: "BAR", to: 19, dieUsed: 6, isHit: false },
  ];
  const { nextState: afterDouble } = applyDestinationSteps(withDouble, sixSteps);

  // Playing all 4 moves earns an extra roll and keeps turn as White
  assert.equal(afterDouble.extraRollEarned, true);
  assert.equal(afterDouble.turn, "W");
  assert.equal(afterDouble.phase, "awaiting_roll");

  // AI helper can evaluate optimal double
  const aiBestDouble = getBestAceyDeuceyDouble(after12, "club");
  assert.ok(aiBestDouble >= 1 && aiBestDouble <= 6);
});

test("8. Default skill is set to Club Casual for both games", () => {
  const html = fs.readFileSync(path.join(rootDir, "index.html"), "utf8");
  const mainTs = fs.readFileSync(path.join(rootDir, "src", "main.ts"), "utf8");

  // select-difficulty in index.html must default to club selected
  assert.ok(html.includes('<option value="club" selected>Club Casual</option>'));
  // opening-difficulty in index.html must exist
  assert.ok(html.includes('id="opening-difficulty"'));
  // label-b-role must default to (Club Casual AI)
  assert.ok(html.includes('<span id="label-b-role" class="player-role">(Club Casual AI)</span>'));
  // src/main.ts must initialize aiDifficulty as "club"
  assert.ok(mainTs.includes('private aiDifficulty: AIDifficulty = "club"'));
});
