import type { CheckerLocation, PlayerColor } from "./boardCoords.ts";

export type GameVariant = "classic" | "acey_deucey";
export type AIDifficulty = "club" | "master" | "grandmaster";
export type GameMode = "ai" | "pass";

export interface PointStack {
  color: PlayerColor | null;
  count: number;
}

export interface SingleStepMove {
  from: CheckerLocation;
  to: CheckerLocation;
  dieUsed: number;
  isHit: boolean;
}

export interface DestinationOption {
  to: CheckerLocation;
  steps: SingleStepMove[];
  diceUsed: number[];
  includesHit: boolean;
}

export interface TurnHistoryEntry {
  turnNumber: number;
  player: PlayerColor;
  dice: [number, number];
  notation: string;
}

export interface BackgammonState {
  variant: GameVariant;
  // 1-indexed array of length 25 (index 0 unused, indices 1..24 are standard points from White view)
  points: PointStack[];
  bar: { W: number; B: number };
  hitOnBar: { W: number; B: number };
  borneOff: { W: number; B: number };
  turn: PlayerColor;
  phase: "awaiting_roll" | "moving" | "choose_double" | "double_offered" | "game_over";
  dice: [number, number] | null;
  remainingDice: number[];
  turnStartSnapshot: {
    points: PointStack[];
    bar: { W: number; B: number };
    hitOnBar: { W: number; B: number };
    borneOff: { W: number; B: number };
    remainingDice: number[];
  } | null;
  currentTurnSteps: SingleStepMove[];
  cubeValue: number;
  cubeOwner: PlayerColor | null; // null = centered
  doubleOfferedBy: PlayerColor | null;
  scores: { W: number; B: number };
  matchTarget: number;
  winner: PlayerColor | null;
  winType: "Single" | "Gammon" | "Backgammon" | "Drop" | null;
  winPointsAwarded: number;
  turnNumber: number;
  history: TurnHistoryEntry[];
  isOpeningRoll?: boolean;
  isAceyDeuceyRoll?: boolean;
  hasChosenDouble?: boolean;
  extraRollEarned?: boolean;
}

export function clonePoints(pts: PointStack[]): PointStack[] {
  return pts.map((p) => ({ color: p.color, count: p.count }));
}

export function createInitialBoardPoints(variant: GameVariant = "classic"): PointStack[] {
  const pts: PointStack[] = Array.from({ length: 25 }, () => ({ color: null, count: 0 }));
  if (variant === "acey_deucey") {
    // In Acey-Deucey all checkers begin off the board (on the bar reserve)
    return pts;
  }
  // Standard Tournament Backgammon Setup:
  // White (W) moves 24 -> 1 (Home board 1..6)
  pts[24] = { color: "W", count: 2 };
  pts[13] = { color: "W", count: 5 };
  pts[8] = { color: "W", count: 3 };
  pts[6] = { color: "W", count: 5 };

  // Black (B) moves 1 -> 24 (Home board 19..24)
  pts[1] = { color: "B", count: 2 };
  pts[12] = { color: "B", count: 5 };
  pts[17] = { color: "B", count: 3 };
  pts[19] = { color: "B", count: 5 };

  return pts;
}

export function createNewGameState(
  existingScores = { W: 0, B: 0 },
  matchTarget = 5,
  variant: GameVariant = "classic"
): BackgammonState {
  const isAcey = variant === "acey_deucey";
  return {
    variant,
    points: createInitialBoardPoints(variant),
    bar: isAcey ? { W: 15, B: 15 } : { W: 0, B: 0 },
    hitOnBar: { W: 0, B: 0 },
    borneOff: { W: 0, B: 0 },
    turn: "W",
    phase: "awaiting_roll",
    dice: null,
    remainingDice: [],
    turnStartSnapshot: null,
    currentTurnSteps: [],
    cubeValue: 1,
    cubeOwner: null,
    doubleOfferedBy: null,
    scores: { ...existingScores },
    matchTarget,
    winner: null,
    winType: null,
    winPointsAwarded: 0,
    turnNumber: 1,
    history: [],
    isOpeningRoll: true,
    isAceyDeuceyRoll: false,
    hasChosenDouble: false,
    extraRollEarned: false,
  };
}

export function getOpponent(player: PlayerColor): PlayerColor {
  return player === "W" ? "B" : "W";
}

export function computePipCounts(state: Pick<BackgammonState, "points" | "bar">): { W: number; B: number } {
  let wPips = state.bar.W * 25;
  let bPips = state.bar.B * 25;
  for (let p = 1; p <= 24; p++) {
    const st = state.points[p];
    if (st.count > 0 && st.color === "W") {
      wPips += st.count * p;
    } else if (st.count > 0 && st.color === "B") {
      bPips += st.count * (25 - p);
    }
  }
  return { W: wPips, B: bPips };
}

export function canPlayerBearOff(
  points: PointStack[],
  bar: { W: number; B: number },
  player: PlayerColor
): boolean {
  if (bar[player] > 0) return false;
  if (player === "W") {
    // White home board is 1..6; no White checkers allowed on 7..24
    for (let p = 7; p <= 24; p++) {
      if (points[p].color === "W" && points[p].count > 0) return false;
    }
    return true;
  } else {
    // Black home board is 19..24; no Black checkers allowed on 1..18
    for (let p = 1; p <= 18; p++) {
      if (points[p].color === "B" && points[p].count > 0) return false;
    }
    return true;
  }
}

interface LightweightBoard {
  variant?: GameVariant;
  points: PointStack[];
  bar: { W: number; B: number };
  hitOnBar?: { W: number; B: number };
  borneOff: { W: number; B: number };
}

function cloneBoard(b: LightweightBoard): LightweightBoard {
  return {
    variant: b.variant,
    points: clonePoints(b.points),
    bar: { W: b.bar.W, B: b.bar.B },
    hitOnBar: b.hitOnBar ? { W: b.hitOnBar.W, B: b.hitOnBar.B } : { W: 0, B: 0 },
    borneOff: { W: b.borneOff.W, B: b.borneOff.B },
  };
}

/**
 * Generates all primitive 1-die legal moves for player using a single die on board.
 */
export function getPrimitiveMovesForDie(
  board: LightweightBoard,
  player: PlayerColor,
  die: number
): SingleStepMove[] {
  const opp = getOpponent(player);
  const moves: SingleStepMove[] = [];
  const isAcey = board.variant === "acey_deucey";

  // In classic backgammon, ANY checker on the bar must enter before moving board checkers.
  // In Acey-Deucey:
  // - Checkers sent to the bar by being HIT (hitOnBar > 0) MUST enter first before other moves.
  // - Unentered reserve checkers on the bar can be entered on any turn as an option.
  const mustEnterBar = isAcey ? (board.hitOnBar ? board.hitOnBar[player] > 0 : false) : board.bar[player] > 0;

  if (mustEnterBar) {
    const entryPoint = player === "W" ? 25 - die : die;
    const dest = board.points[entryPoint];
    if (!dest.color || dest.color === player || dest.count <= 1) {
      moves.push({
        from: "BAR",
        to: entryPoint,
        dieUsed: die,
        isHit: dest.color === opp && dest.count === 1,
      });
    }
    return moves;
  }

  // If Acey-Deucey and player has unentered reserve checkers on the bar, entering is an available legal move
  if (isAcey && board.bar[player] > 0) {
    const entryPoint = player === "W" ? 25 - die : die;
    const dest = board.points[entryPoint];
    if (!dest.color || dest.color === player || dest.count <= 1) {
      moves.push({
        from: "BAR",
        to: entryPoint,
        dieUsed: die,
        isHit: dest.color === opp && dest.count === 1,
      });
    }
  }

  const bearingOffAllowed = canPlayerBearOff(board.points, board.bar, player);

  for (let p = 1; p <= 24; p++) {
    if (board.points[p].color !== player || board.points[p].count === 0) continue;

    const target = player === "W" ? p - die : p + die;

    if (target >= 1 && target <= 24) {
      const dest = board.points[target];
      if (!dest.color || dest.color === player || dest.count <= 1) {
        moves.push({
          from: p,
          to: target,
          dieUsed: die,
          isHit: dest.color === opp && dest.count === 1,
        });
      }
    } else if (bearingOffAllowed) {
      // Exact bear-off: target === 0 (White) or target === 25 (Black)
      if ((player === "W" && target === 0) || (player === "B" && target === 25)) {
        moves.push({
          from: p,
          to: "OFF",
          dieUsed: die,
          isHit: false,
        });
      } else if ((player === "W" && target < 0) || (player === "B" && target > 25)) {
        // Overshoot bear-off only legal if NO friendly checkers exist on higher-pip home points
        let hasHigherChecker = false;
        if (player === "W") {
          for (let hp = p + 1; hp <= 6; hp++) {
            if (board.points[hp].color === "W" && board.points[hp].count > 0) {
              hasHigherChecker = true;
              break;
            }
          }
        } else {
          for (let hp = 19; hp < p; hp++) {
            if (board.points[hp].color === "B" && board.points[hp].count > 0) {
              hasHigherChecker = true;
              break;
            }
          }
        }
        if (!hasHigherChecker) {
          moves.push({
            from: p,
            to: "OFF",
            dieUsed: die,
            isHit: false,
          });
        }
      }
    }
  }

  return moves;
}

export function applyStepToLightweightBoard(
  board: LightweightBoard,
  player: PlayerColor,
  step: SingleStepMove
): LightweightBoard {
  const next = cloneBoard(board);
  const opp = getOpponent(player);

  if (step.from === "BAR") {
    next.bar[player] -= 1;
    if (next.hitOnBar && next.hitOnBar[player] > 0) {
      next.hitOnBar[player] -= 1;
    }
  } else if (typeof step.from === "number") {
    next.points[step.from].count -= 1;
    if (next.points[step.from].count === 0) {
      next.points[step.from].color = null;
    }
  }

  if (step.to === "OFF") {
    next.borneOff[player] += 1;
  } else if (typeof step.to === "number") {
    const dest = next.points[step.to];
    if (dest.color === opp && dest.count === 1) {
      // Hit opponent blot!
      dest.color = player;
      dest.count = 1;
      next.bar[opp] += 1;
      if (!next.hitOnBar) next.hitOnBar = { W: 0, B: 0 };
      next.hitOnBar[opp] += 1;
    } else {
      dest.color = player;
      dest.count += 1;
    }
  }

  return next;
}

/**
 * Computes all tournament-legal full-turn move sequences from board & remainingDice.
 */
export function computeLegalTurnSequences(
  board: LightweightBoard,
  player: PlayerColor,
  remainingDice: number[]
): SingleStepMove[][] {
  if (remainingDice.length === 0) return [];

  const allSequences: { path: SingleStepMove[]; won: boolean }[] = [];

  function dfs(curBoard: LightweightBoard, diceLeft: number[], path: SingleStepMove[]) {
    if (curBoard.borneOff[player] >= 15) {
      allSequences.push({ path, won: true });
      return;
    }
    if (diceLeft.length === 0) {
      allSequences.push({ path, won: false });
      return;
    }

    const uniqueDice = Array.from(new Set(diceLeft));
    let anyMoveFound = false;

    for (const d of uniqueDice) {
      const primMoves = getPrimitiveMovesForDie(curBoard, player, d);
      if (primMoves.length > 0) {
        anyMoveFound = true;
        const idx = diceLeft.indexOf(d);
        const nextDice = [...diceLeft.slice(0, idx), ...diceLeft.slice(idx + 1)];
        for (const m of primMoves) {
          const nextBoard = applyStepToLightweightBoard(curBoard, player, m);
          dfs(nextBoard, nextDice, [...path, m]);
        }
      }
    }

    if (!anyMoveFound) {
      allSequences.push({ path, won: false });
    }
  }

  dfs(board, remainingDice, []);

  const maxLen = allSequences.reduce((mx, item) => Math.max(mx, item.path.length), 0);
  if (maxLen === 0) return [];

  let filtered = allSequences
    .filter((item) => item.won || item.path.length === maxLen)
    .map((item) => item.path);

  // Higher-Die Rule: when 2 distinct dice remain and max playable length === 1,
  // if the higher die appears in at least one 1-step sequence, only sequences using that higher die are legal.
  if (maxLen === 1 && remainingDice.length === 2 && remainingDice[0] !== remainingDice[1]) {
    const hiDie = Math.max(remainingDice[0], remainingDice[1]);
    const withHi = filtered.filter((seq) => seq[0].dieUsed === hiDie);
    if (withHi.length > 0) {
      filtered = withHi;
    }
  }

  return filtered;
}

/**
 * Returns every movable source location in current state (BAR or point 1..24).
 */
export function getMovableSources(state: BackgammonState): CheckerLocation[] {
  if (state.phase !== "moving" || state.remainingDice.length === 0) return [];
  const sequences = computeLegalTurnSequences(
    {
      variant: state.variant,
      points: state.points,
      bar: state.bar,
      hitOnBar: state.hitOnBar,
      borneOff: state.borneOff,
    },
    state.turn,
    state.remainingDice
  );
  const sources = new Set<CheckerLocation>();
  for (const seq of sequences) {
    if (seq.length > 0) {
      sources.add(seq[0].from);
    }
  }
  return Array.from(sources);
}

/**
 * Returns both 1-die destinations and multi-die destinations from fromLoc.
 */
export function getDestinationsForSource(
  state: BackgammonState,
  fromLoc: CheckerLocation
): DestinationOption[] {
  if (state.phase !== "moving" || state.remainingDice.length === 0) return [];
  const sequences = computeLegalTurnSequences(
    {
      variant: state.variant,
      points: state.points,
      bar: state.bar,
      hitOnBar: state.hitOnBar,
      borneOff: state.borneOff,
    },
    state.turn,
    state.remainingDice
  );
  const map = new Map<CheckerLocation, DestinationOption>();

  for (const seq of sequences) {
    if (seq.length === 0 || seq[0].from !== fromLoc) continue;

    const chain: SingleStepMove[] = [];
    let expectedFrom: CheckerLocation = fromLoc;
    for (const step of seq) {
      if (step.from === expectedFrom) {
        chain.push(step);
        const dest = step.to;
        const existing = map.get(dest);
        if (!existing || chain.length < existing.steps.length) {
          map.set(dest, {
            to: dest,
            steps: [...chain],
            diceUsed: chain.map((s) => s.dieUsed),
            includesHit: chain.some((s) => s.isHit),
          });
        }
        if (dest === "OFF") break;
        expectedFrom = dest;
      } else {
        break;
      }
    }
  }

  return Array.from(map.values());
}

export function formatMoveNotation(steps: SingleStepMove[]): string {
  if (steps.length === 0) return "No legal moves";
  return steps
    .map((s) => {
      const f = s.from === "BAR" ? "Bar" : String(s.from);
      const t = s.to === "OFF" ? "Off" : String(s.to);
      return `${f}/${t}${s.isHit ? "*" : ""}`;
    })
    .join(", ");
}

export function startTurnWithDice(
  state: BackgammonState,
  d1: number,
  d2: number
): { nextState: BackgammonState; hasLegalMoves: boolean } {
  const isAceyDeuceyRoll =
    state.variant === "acey_deucey" &&
    ((d1 === 1 && d2 === 2) || (d1 === 2 && d2 === 1));

  const remainingDice = d1 === d2 ? [d1, d1, d1, d1] : [d1, d2];
  const next: BackgammonState = {
    ...state,
    points: clonePoints(state.points),
    bar: { ...state.bar },
    hitOnBar: { ...(state.hitOnBar || { W: 0, B: 0 }) },
    borneOff: { ...state.borneOff },
    dice: [d1, d2],
    remainingDice: [...remainingDice],
    phase: "moving",
    isOpeningRoll: false,
    isAceyDeuceyRoll,
    hasChosenDouble: false,
    extraRollEarned: false,
    currentTurnSteps: [],
    turnStartSnapshot: {
      points: clonePoints(state.points),
      bar: { ...state.bar },
      hitOnBar: { ...(state.hitOnBar || { W: 0, B: 0 }) },
      borneOff: { ...state.borneOff },
      remainingDice: [...remainingDice],
    },
  };

  const legalSeqs = computeLegalTurnSequences(
    {
      variant: next.variant,
      points: next.points,
      bar: next.bar,
      hitOnBar: next.hitOnBar,
      borneOff: next.borneOff,
    },
    next.turn,
    next.remainingDice
  );
  return {
    nextState: next,
    hasLegalMoves: legalSeqs.length > 0 && legalSeqs[0].length > 0,
  };
}

export function chooseAceyDeuceyDouble(
  state: BackgammonState,
  chosenValue: number
): { nextState: BackgammonState; hasLegalMoves: boolean } {
  const fourDice = [chosenValue, chosenValue, chosenValue, chosenValue];
  const next: BackgammonState = {
    ...state,
    dice: [chosenValue, chosenValue],
    remainingDice: [...fourDice],
    phase: "moving",
    hasChosenDouble: true,
    currentTurnSteps: [],
    turnStartSnapshot: {
      points: clonePoints(state.points),
      bar: { ...state.bar },
      hitOnBar: { ...(state.hitOnBar || { W: 0, B: 0 }) },
      borneOff: { ...state.borneOff },
      remainingDice: [...fourDice],
    },
  };
  const legalSeqs = computeLegalTurnSequences(
    {
      variant: next.variant,
      points: next.points,
      bar: next.bar,
      hitOnBar: next.hitOnBar,
      borneOff: next.borneOff,
    },
    next.turn,
    next.remainingDice
  );
  return {
    nextState: next,
    hasLegalMoves: legalSeqs.length > 0 && legalSeqs[0].length > 0,
  };
}

export function getBestAceyDeuceyDouble(
  state: BackgammonState,
  difficulty: AIDifficulty = "club"
): number {
  let bestVal = 6;
  let bestScore = -Infinity;
  for (let val = 6; val >= 1; val--) {
    const sim = chooseAceyDeuceyDouble(state, val);
    if (!sim.hasLegalMoves) continue;
    const bestSeq = chooseBestTurnSequence(sim.nextState, difficulty);
    let cur: LightweightBoard = {
      variant: state.variant,
      points: clonePoints(state.points),
      bar: { ...state.bar },
      hitOnBar: { ...(state.hitOnBar || { W: 0, B: 0 }) },
      borneOff: { ...state.borneOff },
    };
    for (const step of bestSeq) {
      cur = applyStepToLightweightBoard(cur, state.turn, step);
    }
    const score = evaluateBoardForPlayer(cur, state.turn, difficulty) + bestSeq.length * 6;
    if (score > bestScore) {
      bestScore = score;
      bestVal = val;
    }
  }
  return bestVal;
}

export function applyDestinationSteps(
  state: BackgammonState,
  steps: SingleStepMove[]
): { nextState: BackgammonState; turnFinished: boolean; gameWon: boolean } {
  let board: LightweightBoard = {
    variant: state.variant,
    points: clonePoints(state.points),
    bar: { ...state.bar },
    hitOnBar: { ...(state.hitOnBar || { W: 0, B: 0 }) },
    borneOff: { ...state.borneOff },
  };
  const rem = [...state.remainingDice];
  const allSteps = [...state.currentTurnSteps];

  for (const step of steps) {
    board = applyStepToLightweightBoard(board, state.turn, step);
    const dieIdx = rem.indexOf(step.dieUsed);
    if (dieIdx !== -1) rem.splice(dieIdx, 1);
    allSteps.push(step);
  }

  const next: BackgammonState = {
    ...state,
    points: board.points,
    bar: board.bar,
    hitOnBar: board.hitOnBar || { W: 0, B: 0 },
    borneOff: board.borneOff,
    remainingDice: rem,
    currentTurnSteps: allSteps,
  };

  // Check victory
  if (next.borneOff[state.turn] >= 15) {
    const opp = getOpponent(state.turn);
    let winType: "Single" | "Gammon" | "Backgammon" = "Single";
    let mult = 1;
    if (next.borneOff[opp] === 0) {
      const oppInWinnerHome =
        state.turn === "W"
          ? [1, 2, 3, 4, 5, 6].some((p) => next.points[p].color === opp && next.points[p].count > 0)
          : [19, 20, 21, 22, 23, 24].some((p) => next.points[p].color === opp && next.points[p].count > 0);
      if (next.bar[opp] > 0 || oppInWinnerHome) {
        winType = "Backgammon";
        mult = 3;
      } else {
        winType = "Gammon";
        mult = 2;
      }
    }
    const ptsAwarded = mult * next.cubeValue;
    next.scores = {
      ...next.scores,
      [state.turn]: next.scores[state.turn] + ptsAwarded,
    };
    next.winner = state.turn;
    next.winType = winType;
    next.winPointsAwarded = ptsAwarded;
    next.phase = "game_over";
    next.history = [
      {
        turnNumber: next.turnNumber,
        player: state.turn,
        dice: next.dice || [1, 1],
        notation: `${formatMoveNotation(allSteps)} (${winType} +${ptsAwarded})`,
      },
      ...next.history,
    ].slice(0, 40);

    return { nextState: next, turnFinished: true, gameWon: true };
  }

  // Check if any more legal moves remain
  const moreSeqs = computeLegalTurnSequences(
    {
      variant: next.variant,
      points: next.points,
      bar: next.bar,
      hitOnBar: next.hitOnBar,
      borneOff: next.borneOff,
    },
    state.turn,
    next.remainingDice
  );
  const hasMoreMoves = moreSeqs.length > 0 && moreSeqs[0].length > 0;

  if (!hasMoreMoves) {
    // Check Acey-Deucey 1-2 roll double choice
    if (
      next.variant === "acey_deucey" &&
      next.isAceyDeuceyRoll &&
      !next.hasChosenDouble &&
      next.currentTurnSteps.length === 2
    ) {
      return {
        nextState: {
          ...next,
          phase: "choose_double",
        },
        turnFinished: false,
        gameWon: false,
      };
    }

    // Check Acey-Deucey extra roll:
    // If all 4 moves of chosen double played OR all 4 moves of regular double played
    const earnedExtraRoll =
      next.variant === "acey_deucey" &&
      ((next.hasChosenDouble && next.currentTurnSteps.length === 4) ||
        (!next.isAceyDeuceyRoll && next.dice && next.dice[0] === next.dice[1] && next.currentTurnSteps.length === 4));

    if (earnedExtraRoll) {
      const entry: TurnHistoryEntry = {
        turnNumber: next.turnNumber,
        player: next.turn,
        dice: next.dice || [1, 1],
        notation: `${formatMoveNotation(next.currentTurnSteps)} (Extra Roll)`,
      };
      return {
        nextState: {
          ...next,
          phase: "awaiting_roll",
          dice: null,
          remainingDice: [],
          turnStartSnapshot: null,
          currentTurnSteps: [],
          isAceyDeuceyRoll: false,
          hasChosenDouble: false,
          extraRollEarned: true,
          turnNumber: next.turnNumber + 1,
          history: [entry, ...next.history].slice(0, 40),
        },
        turnFinished: true,
        gameWon: false,
      };
    }

    return {
      nextState: finalizeEndOfTurn(next),
      turnFinished: true,
      gameWon: false,
    };
  }

  return { nextState: next, turnFinished: false, gameWon: false };
}

export function finalizeEndOfTurn(state: BackgammonState): BackgammonState {
  const entry: TurnHistoryEntry = {
    turnNumber: state.turnNumber,
    player: state.turn,
    dice: state.dice || [1, 1],
    notation: formatMoveNotation(state.currentTurnSteps),
  };
  return {
    ...state,
    turn: getOpponent(state.turn),
    phase: "awaiting_roll",
    dice: null,
    remainingDice: [],
    turnStartSnapshot: null,
    currentTurnSteps: [],
    isAceyDeuceyRoll: false,
    hasChosenDouble: false,
    extraRollEarned: false,
    turnNumber: state.turnNumber + 1,
    history: [entry, ...state.history].slice(0, 40),
  };
}

export function undoCurrentTurnMoves(state: BackgammonState): BackgammonState {
  if (state.phase !== "moving" || !state.turnStartSnapshot || state.currentTurnSteps.length === 0) {
    return state;
  }
  return {
    ...state,
    points: clonePoints(state.turnStartSnapshot.points),
    bar: { ...state.turnStartSnapshot.bar },
    hitOnBar: { ...(state.turnStartSnapshot.hitOnBar || { W: 0, B: 0 }) },
    borneOff: { ...state.turnStartSnapshot.borneOff },
    remainingDice: [...state.turnStartSnapshot.remainingDice],
    currentTurnSteps: [],
  };
}

// ==================== DOUBLING CUBE ====================

export function canOfferDouble(state: BackgammonState, player: PlayerColor): boolean {
  if (state.variant === "acey_deucey") return false;
  if (state.phase !== "awaiting_roll" || state.turn !== player) return false;
  if (state.cubeValue >= 64) return false;
  if (state.cubeOwner !== null && state.cubeOwner !== player) return false;
  return true;
}

export function offerDouble(state: BackgammonState): BackgammonState {
  if (!canOfferDouble(state, state.turn)) return state;
  return {
    ...state,
    phase: "double_offered",
    doubleOfferedBy: state.turn,
  };
}

export function respondToDouble(state: BackgammonState, accept: boolean): BackgammonState {
  if (state.phase !== "double_offered" || !state.doubleOfferedBy) return state;
  const offerer = state.doubleOfferedBy;
  const responder = getOpponent(offerer);

  if (accept) {
    return {
      ...state,
      cubeValue: state.cubeValue * 2,
      cubeOwner: responder,
      doubleOfferedBy: null,
      phase: "awaiting_roll",
    };
  }

  // Dropped double: offerer wins current cube stake immediately
  const awarded = state.cubeValue;
  const nextScores = {
    ...state.scores,
    [offerer]: state.scores[offerer] + awarded,
  };
  return {
    ...state,
    scores: nextScores,
    winner: offerer,
    winType: "Drop",
    winPointsAwarded: awarded,
    phase: "game_over",
    history: [
      {
        turnNumber: state.turnNumber,
        player: responder,
        dice: state.dice || [1, 1],
        notation: `Pass Double (+${awarded} pt to ${offerer})`,
      },
      ...state.history,
    ].slice(0, 40),
  };
}

// ==================== AI POSITION EVALUATION ====================

export function evaluateBoardForPlayer(
  board: LightweightBoard,
  player: PlayerColor,
  difficulty: AIDifficulty = "club"
): number {
  const opp = getOpponent(player);
  let score = 0;

  // 1. Borne-off stones and opponent bar advantage
  score += board.borneOff[player] * 48;
  score -= board.borneOff[opp] * 48;
  score += board.bar[opp] * 42;
  score -= board.bar[player] * 46;

  // 2. Pip count race advantage
  const pips = computePipCounts(board);
  score += (pips[opp] - pips[player]) * 0.85;

  if (difficulty === "club") {
    // Club level uses basic pip + blot count + hit bonus
    for (let p = 1; p <= 24; p++) {
      const st = board.points[p];
      if (st.color === player) {
        if (st.count === 1) score -= 14;
        else if (st.count >= 2) score += 7;
      }
    }
    return score;
  }

  // Master and Grandmaster positional evaluation:
  let consecutiveMade = 0;
  let homeBoardMadePoints = 0;

  for (let i = 1; i <= 24; i++) {
    const ptIdx = player === "W" ? i : 25 - i;
    const st = board.points[ptIdx];

    if (st.color === player && st.count >= 2) {
      consecutiveMade += 1;
      score += consecutiveMade * 6.5;

      if (i === 5) score += 20;
      else if (i === 7) score += 15;
      else if (i === 4) score += 14;
      else if (i === 6) score += 12;
      else if (i === 20 || i === 21) score += 16;

      if (i <= 6) {
        homeBoardMadePoints += 1;
      }

      if (st.count > 4 && i > 2) {
        score -= (st.count - 4) * 5.5;
      }
    } else {
      consecutiveMade = 0;
    }

    // Blot vulnerability analysis
    if (st.color === player && st.count === 1) {
      let blotPenalty = i <= 6 ? 22 : i <= 12 ? 18 : 11;
      if (difficulty === "grandmaster") {
        let directAttackers = 0;
        if (board.bar[opp] > 0 && i >= 19) {
          directAttackers += 2;
        }
        for (let dist = 1; dist <= 6; dist++) {
          const oppPt = player === "W" ? ptIdx - dist : ptIdx + dist;
          if (oppPt >= 1 && oppPt <= 24 && board.points[oppPt].color === opp && board.points[oppPt].count > 0) {
            directAttackers += 1;
          }
        }
        blotPenalty += directAttackers * 11.5;
      }
      score -= blotPenalty;
    }
  }

  if (board.bar[opp] > 0) {
    score += homeBoardMadePoints * homeBoardMadePoints * 3.5;
  } else {
    score += homeBoardMadePoints * 6;
  }

  return score;
}

export function chooseBestTurnSequence(
  state: BackgammonState,
  difficulty: AIDifficulty = "club"
): SingleStepMove[] {
  const sequences = computeLegalTurnSequences(
    {
      variant: state.variant,
      points: state.points,
      bar: state.bar,
      hitOnBar: state.hitOnBar,
      borneOff: state.borneOff,
    },
    state.turn,
    state.remainingDice
  );
  if (sequences.length === 0) return [];

  let bestSeq = sequences[0];
  let bestScore = -Infinity;

  for (const seq of sequences) {
    let cur: LightweightBoard = {
      variant: state.variant,
      points: clonePoints(state.points),
      bar: { ...state.bar },
      hitOnBar: { ...(state.hitOnBar || { W: 0, B: 0 }) },
      borneOff: { ...state.borneOff },
    };
    for (const step of seq) {
      cur = applyStepToLightweightBoard(cur, state.turn, step);
    }
    const val = evaluateBoardForPlayer(cur, state.turn, difficulty);
    const winFastBonus = cur.borneOff[state.turn] >= 15 ? 10000 - seq.length : 0;
    const hitBonus = seq.filter((s) => s.isHit).length * 0.25;
    if (val + hitBonus + winFastBonus > bestScore) {
      bestScore = val + hitBonus + winFastBonus;
      bestSeq = seq;
    }
  }

  return bestSeq;
}

export function shouldAIAcceptDouble(state: BackgammonState, aiColor: PlayerColor): boolean {
  if (state.variant === "acey_deucey") return false;
  const evalScore = evaluateBoardForPlayer(state, aiColor, "club");
  return evalScore > -75;
}

export function shouldAIOfferDouble(state: BackgammonState, aiColor: PlayerColor): boolean {
  if (!canOfferDouble(state, aiColor)) return false;
  const evalScore = evaluateBoardForPlayer(state, aiColor, "club");
  return evalScore > 58 && state.turnNumber >= 4;
}
