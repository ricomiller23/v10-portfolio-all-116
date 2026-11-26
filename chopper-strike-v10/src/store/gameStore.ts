import { create } from 'zustand';
import {
  Side,
  Piece,
  PathStep,
  GamePhase,
  PendingCombat,
  UnclaimedCombat,
  VictoryState,
  DiceRoll,
  CameraPreset,
  TerrainMap,
  MovingAnimation,
} from '../game/types';
import {
  createInitialPieces,
  autoDeployPieces,
  checkWinCondition,
  canPieceMove,
  getMovablePieces,
  getAvailableFreeJumps,
  findPathToDestination,
} from '../game/engine';
import {
  getActiveTerrainMap,
  setActiveTerrainMap,
  generateRandomTerrain,
} from '../game/terrain';
import { pickBestMoveForAI } from '../game/ai';
import { audio } from '../game/audio';

interface GameStore {
  phase: GamePhase;
  turn: Side;
  mode: 'pass_and_play' | 'vs_ai';
  aiDifficulty: 'recruit' | 'captain';
  pieces: Piece[];
  roll: DiceRoll | null;
  piecesMovedThisTurn: string[];
  activePieceId: string | null;
  currentPath: PathStep[];
  movingAnimation: MovingAnimation | null;
  pendingCombat: PendingCombat | null;
  unclaimedCombats: UnclaimedCombat[];
  victory: VictoryState | null;
  terrainMap: TerrainMap;

  // View & Accessibility
  cameraPreset: CameraPreset;
  peelSky: boolean;
  tacticalView: boolean;
  soundEnabled: boolean;
  reducedMotion: boolean;

  // Actions
  setMode: (mode: 'pass_and_play' | 'vs_ai') => void;
  setAiDifficulty: (diff: 'recruit' | 'captain') => void;
  setCameraPreset: (preset: CameraPreset) => void;
  togglePeelSky: () => void;
  toggleTacticalView: () => void;
  toggleSound: () => void;
  toggleReducedMotion: () => void;

  randomizeTerrain: () => void;
  randomizeDeployment: (side: Side) => void;
  confirmDeployment: (side: Side) => void;

  rollDice: () => void;
  selectPiece: (pieceId: string) => void;
  addPathStep: (step: PathStep) => void;
  selectDestinationCell: (cell: number) => boolean;
  undoPathStep: () => void;
  clearCurrentPath: () => void;

  startMoveAnimation: (pieceId: string, path: PathStep[]) => void;
  completeMoveAnimation: () => void;

  confirmMove: () => void;

  callHit: () => void;
  claimCombat: (combat: UnclaimedCombat) => void;
  dismissClaimWindow: () => void;
  skipHitWindow: () => void;

  performFreeJump: (targetLandingCell: number, midPieceId: string) => void;
  declineFreeJump: () => void;

  finishPieceAction: (currentPieces: Piece[], movedIds: string[]) => void;
  restartGame: () => void;
  runAiTurnIfNeeded: () => void;
}

export const useGameStore = create<GameStore>((set, get) => ({
  phase: 'roll', // Deployed & ready to roll immediately!
  turn: 'tan',
  mode: 'vs_ai',
  aiDifficulty: 'captain',
  pieces: createInitialPieces(),
  roll: null,
  piecesMovedThisTurn: [],
  activePieceId: null,
  currentPath: [],
  movingAnimation: null,
  pendingCombat: null,
  unclaimedCombats: [],
  victory: null,
  terrainMap: getActiveTerrainMap(),

  cameraPreset: 'briefing',
  peelSky: false,
  tacticalView: false,
  soundEnabled: true,
  reducedMotion: false,

  setMode: (mode) => set({ mode }),
  setAiDifficulty: (aiDifficulty) => set({ aiDifficulty }),
  setCameraPreset: (preset) => {
    set({
      cameraPreset: preset,
      tacticalView: preset === 'satellite',
    });
  },
  togglePeelSky: () => set((state) => ({ peelSky: !state.peelSky })),
  toggleTacticalView: () => {
    const isNowTac = !get().tacticalView;
    set({
      tacticalView: isNowTac,
      cameraPreset: isNowTac ? 'satellite' : 'briefing',
    });
  },
  toggleSound: () => {
    const nextVal = !get().soundEnabled;
    audio.setMuted(!nextVal);
    set({ soundEnabled: nextVal });
  },
  toggleReducedMotion: () => set((state) => ({ reducedMotion: !state.reducedMotion })),

  randomizeTerrain: () => {
    const newMap = generateRandomTerrain();
    setActiveTerrainMap(newMap);
    set({ terrainMap: newMap });
  },

  randomizeDeployment: (side) => {
    const { pieces } = get();
    const otherPieces = pieces.filter((p) => p.side !== side);
    const newPieces = autoDeployPieces(side, true);
    set({ pieces: [...otherPieces, ...newPieces] });
  },

  confirmDeployment: (side) => {
    const { mode } = get();
    if (side === 'tan') {
      if (mode === 'vs_ai') {
        const olivePieces = autoDeployPieces('olive', false);
        const tanPieces = get().pieces.filter((p) => p.side === 'tan');
        set({
          pieces: [...tanPieces, ...olivePieces],
          phase: 'roll',
          turn: 'tan',
        });
      } else {
        set({ phase: 'setup_olive' });
      }
    } else {
      set({ phase: 'roll', turn: 'tan' });
    }
  },

  rollDice: () => {
    const { turn, unclaimedCombats } = get();
    const relevantClaim = unclaimedCombats.find((c) => c.victimSide !== turn);
    if (relevantClaim) {
      set({ phase: 'claim_window' });
      return;
    }

    audio.playDiceRoll();
    const d3 = Math.floor(Math.random() * 3) + 1; // 1 to 3
    const d6 = Math.floor(Math.random() * 6) + 1; // 1 to 6
    const roll = { d3, d6 };

    const movable = getMovablePieces(get().pieces, turn, d6, []);
    if (movable.length === 0) {
      const nextTurn: Side = turn === 'tan' ? 'olive' : 'tan';
      set({
        roll,
        turn: nextTurn,
        phase: 'roll',
        piecesMovedThisTurn: [],
        activePieceId: null,
        currentPath: [],
      });
      setTimeout(() => get().runAiTurnIfNeeded(), 400);
      return;
    }

    set({
      roll,
      phase: 'moving',
      piecesMovedThisTurn: [],
      activePieceId: movable[0]?.id ?? null,
      currentPath: [],
    });

    if (get().turn === 'olive' && get().mode === 'vs_ai') {
      setTimeout(() => get().runAiTurnIfNeeded(), 500);
    }
  },

  selectPiece: (pieceId) => {
    const { phase, turn, pieces, roll, piecesMovedThisTurn, activePieceId } = get();

    // If game is in roll phase or setup, auto-roll or auto-confirm to remove friction!
    if (phase === 'roll') {
      get().rollDice();
      const currentRoll = get().roll;
      const piece = get().pieces.find((p) => p.id === pieceId);
      if (piece && piece.side === turn && currentRoll && canPieceMove(piece, get().pieces, currentRoll.d6)) {
        set({ activePieceId: pieceId, currentPath: [] });
      }
      return;
    }

    if (phase === 'setup_tan' || phase === 'setup_olive') {
      get().confirmDeployment(phase === 'setup_tan' ? 'tan' : 'olive');
      get().rollDice();
      const currentRoll = get().roll;
      const piece = get().pieces.find((p) => p.id === pieceId);
      if (piece && piece.side === turn && currentRoll && canPieceMove(piece, get().pieces, currentRoll.d6)) {
        set({ activePieceId: pieceId, currentPath: [] });
      }
      return;
    }

    if (phase !== 'moving' || !roll) return;
    if (piecesMovedThisTurn.includes(pieceId)) return;

    const piece = pieces.find((p) => p.id === pieceId);
    if (!piece || piece.side !== turn || piece.destroyed) return;

    if (!canPieceMove(piece, pieces, roll.d6)) {
      return; // Unit cannot make exact d6 move
    }

    if (activePieceId === pieceId) {
      // Toggle selection off if already selected
      set({ activePieceId: null, currentPath: [] });
      return;
    }

    audio.playMoveStep();
    set({ activePieceId: pieceId, currentPath: [] });
  },

  addPathStep: (step) => {
    const { activePieceId, pieces, roll, currentPath } = get();
    if (!activePieceId || !roll) return;
    const piece = pieces.find((p) => p.id === activePieceId);
    if (!piece) return;

    const currentCost = currentPath.reduce((acc, s) => acc + s.cost, 0);
    const remaining = roll.d6 - currentCost;
    if (remaining < step.cost) return;

    audio.playMoveStep();
    const newPath = [...currentPath, step];
    set({ currentPath: newPath });

    // If newPath reaches exact roll.d6, trigger smooth movement animation automatically!
    const newCost = newPath.reduce((acc, s) => acc + s.cost, 0);
    if (newCost === roll.d6) {
      get().startMoveAnimation(activePieceId, newPath);
    }
  },

  selectDestinationCell: (cell: number) => {
    const { activePieceId, pieces, roll } = get();
    if (!activePieceId || !roll) return false;

    const piece = pieces.find((p) => p.id === activePieceId);
    if (!piece) return false;

    // Check if this cell is a reachable destination for exact d6
    const path = findPathToDestination(piece, pieces, cell, roll.d6);
    if (path && path.length > 0) {
      // Start realistic movement animation directly!
      get().startMoveAnimation(piece.id, path);
      return true;
    }
    return false;
  },

  undoPathStep: () => {
    const { currentPath } = get();
    if (currentPath.length === 0) return;
    set({ currentPath: currentPath.slice(0, -1) });
  },

  clearCurrentPath: () => {
    set({ currentPath: [] });
  },

  startMoveAnimation: (pieceId, path) => {
    const { pieces } = get();
    const piece = pieces.find((p) => p.id === pieceId);
    if (!piece || path.length === 0) return;

    const durationPerStep = piece.type === 'chopper' ? 360 : 380;
    const totalDurationMs = Math.max(700, path.length * durationPerStep);

    if (piece.type === 'chopper') {
      audio.playChopperFly();
    } else {
      audio.playJeepDrive();
    }

    set({
      currentPath: path,
      movingAnimation: {
        pieceId,
        pieceType: piece.type,
        pieceSide: piece.side,
        startCell: piece.cell,
        targetCell: path[path.length - 1].cell,
        path,
        startTime: Date.now(),
        totalDurationMs,
      },
    });

    // Safety timeout in case tab loses focus or frame is throttled
    setTimeout(() => {
      const currentAnim = get().movingAnimation;
      if (currentAnim && currentAnim.pieceId === pieceId) {
        get().completeMoveAnimation();
      }
    }, totalDurationMs + 120);
  },

  completeMoveAnimation: () => {
    const {
      movingAnimation,
      pieces,
      turn,
      piecesMovedThisTurn,
      mode,
    } = get();

    if (!movingAnimation) return;

    const { pieceId, path, targetCell } = movingAnimation;
    const piece = pieces.find((p) => p.id === pieceId);
    if (!piece) {
      set({ movingAnimation: null });
      return;
    }

    const updatedPieces = [...pieces];

    // 1. Remove enemies jumped over in flight
    for (const step of path) {
      if (step.isJump && step.jumpedPieceId) {
        const jumpedIdx = updatedPieces.findIndex((p) => p.id === step.jumpedPieceId);
        if (jumpedIdx !== -1) {
          updatedPieces[jumpedIdx] = { ...updatedPieces[jumpedIdx], destroyed: true };
          audio.playExplosion();
        }
      }
    }

    // 2. Move active piece to target cell
    const moverIdx = updatedPieces.findIndex((p) => p.id === pieceId);
    if (moverIdx !== -1) {
      updatedPieces[moverIdx] = { ...updatedPieces[moverIdx], cell: targetCell };
    }

    // 3. Check jeep vs jeep direct landing capture
    if (piece.type === 'jeep') {
      const enemyJeepIdx = updatedPieces.findIndex(
        (p) =>
          !p.destroyed &&
          p.id !== pieceId &&
          p.type === 'jeep' &&
          p.side !== turn &&
          p.cell === targetCell
      );
      if (enemyJeepIdx !== -1) {
        updatedPieces[enemyJeepIdx] = {
          ...updatedPieces[enemyJeepIdx],
          destroyed: true,
        };
        audio.playExplosion();
      }
    }

    audio.playTouchdown();

    // 4. Check win condition
    const victory = checkWinCondition(updatedPieces);
    if (victory) {
      set({
        pieces: updatedPieces,
        victory,
        phase: 'game_over',
        movingAnimation: null,
        currentPath: [],
      });
      return;
    }

    // 5. Check cross-layer Bomb / AA triggers
    let triggeredCombat: PendingCombat | null = null;
    if (piece.type === 'chopper') {
      const enemyJeep = updatedPieces.find(
        (p) =>
          !p.destroyed &&
          p.side !== turn &&
          p.type === 'jeep' &&
          p.cell === targetCell
      );
      if (enemyJeep) {
        triggeredCombat = {
          type: 'bomb',
          attackerId: piece.id,
          defenderId: enemyJeep.id,
          targetCell: targetCell,
          deadlineMs: Date.now() + 1500,
        };
      }
    } else {
      const enemyChopper = updatedPieces.find(
        (p) =>
          !p.destroyed &&
          p.side !== turn &&
          p.type === 'chopper' &&
          p.cell === targetCell
      );
      if (enemyChopper) {
        triggeredCombat = {
          type: 'aa',
          attackerId: piece.id,
          defenderId: enemyChopper.id,
          targetCell: targetCell,
          deadlineMs: Date.now() + 1500,
        };
      }
    }

    const freeJumps =
      piece.type === 'chopper'
        ? getAvailableFreeJumps({ ...piece, cell: targetCell }, updatedPieces)
        : [];

    const newMoved = [...piecesMovedThisTurn, pieceId];

    if (triggeredCombat) {
      set({
        pieces: updatedPieces,
        piecesMovedThisTurn: newMoved,
        pendingCombat: triggeredCombat,
        phase: 'combat_hit',
        movingAnimation: null,
        currentPath: [],
      });

      if (turn === 'olive' && mode === 'vs_ai') {
        setTimeout(() => get().callHit(), 300);
      } else {
        setTimeout(() => {
          if (get().phase === 'combat_hit') {
            get().skipHitWindow();
          }
        }, 1500);
      }
      return;
    }

    if (freeJumps.length > 0) {
      set({
        pieces: updatedPieces,
        piecesMovedThisTurn: newMoved,
        phase: 'post_jump',
        movingAnimation: null,
        currentPath: [],
      });
      if (turn === 'olive' && mode === 'vs_ai') {
        setTimeout(() => {
          get().performFreeJump(freeJumps[0].landingCell, freeJumps[0].midPiece.id);
        }, 400);
      }
      return;
    }

    set({ movingAnimation: null, currentPath: [] });
    get().finishPieceAction(updatedPieces, newMoved);
  },

  confirmMove: () => {
    const { activePieceId, currentPath, roll } = get();
    if (!activePieceId || !roll) return;

    const totalCost = currentPath.reduce((acc, s) => acc + s.cost, 0);
    if (totalCost !== roll.d6) return;

    get().startMoveAnimation(activePieceId, currentPath);
  },

  callHit: () => {
    const { pendingCombat, pieces } = get();
    if (!pendingCombat) return;

    audio.playHitStamp();
    const updated = pieces.map((p) =>
      p.id === pendingCombat.defenderId ? { ...p, destroyed: true } : p
    );

    const victory = checkWinCondition(updated);
    if (victory) {
      set({ pieces: updated, victory, phase: 'game_over', pendingCombat: null });
      return;
    }

    set({ pendingCombat: null });
    get().finishPieceAction(updated, get().piecesMovedThisTurn);
  },

  skipHitWindow: () => {
    const { pendingCombat, pieces, turn } = get();
    if (!pendingCombat) return;

    const victim = pieces.find((p) => p.id === pendingCombat.defenderId);
    const unclaimed: UnclaimedCombat = {
      type: pendingCombat.type,
      victimSide: victim?.side ?? (turn === 'tan' ? 'olive' : 'tan'),
      chopperId:
        pendingCombat.type === 'bomb'
          ? pendingCombat.attackerId
          : pendingCombat.defenderId,
      jeepId:
        pendingCombat.type === 'bomb'
          ? pendingCombat.defenderId
          : pendingCombat.attackerId,
      cell: pendingCombat.targetCell,
    };

    set((state) => ({
      pendingCombat: null,
      unclaimedCombats: [...state.unclaimedCombats, unclaimed],
    }));

    get().finishPieceAction(pieces, get().piecesMovedThisTurn);
  },

  claimCombat: (combat) => {
    const { pieces, unclaimedCombats } = get();
    audio.playHitStamp();

    const targetId =
      combat.type === 'bomb' ? combat.chopperId : combat.jeepId;

    const updated = pieces.map((p) =>
      p.id === targetId ? { ...p, destroyed: true } : p
    );

    const remainingUnclaimed = unclaimedCombats.filter((c) => c !== combat);
    const victory = checkWinCondition(updated);

    if (victory) {
      set({
        pieces: updated,
        unclaimedCombats: remainingUnclaimed,
        victory,
        phase: 'game_over',
      });
      return;
    }

    set({
      pieces: updated,
      unclaimedCombats: remainingUnclaimed,
      phase: 'roll',
    });
  },

  dismissClaimWindow: () => {
    set({ phase: 'roll' });
  },

  performFreeJump: (targetLandingCell, midPieceId) => {
    const { activePieceId, pieces } = get();
    if (!activePieceId) return;

    audio.playExplosion();
    const updated = pieces.map((p) => {
      if (p.id === activePieceId) {
        return { ...p, cell: targetLandingCell };
      }
      if (p.id === midPieceId) {
        return { ...p, destroyed: true };
      }
      return p;
    });

    const victory = checkWinCondition(updated);
    if (victory) {
      set({ pieces: updated, victory, phase: 'game_over' });
      return;
    }

    const mover = updated.find((p) => p.id === activePieceId);
    const nextJumps = mover ? getAvailableFreeJumps(mover, updated) : [];

    if (nextJumps.length > 0) {
      set({ pieces: updated, phase: 'post_jump' });
      if (get().turn === 'olive' && get().mode === 'vs_ai') {
        setTimeout(() => {
          get().performFreeJump(nextJumps[0].landingCell, nextJumps[0].midPiece.id);
        }, 400);
      }
      return;
    }

    get().finishPieceAction(updated, get().piecesMovedThisTurn);
  },

  declineFreeJump: () => {
    get().finishPieceAction(get().pieces, get().piecesMovedThisTurn);
  },

  finishPieceAction: (currentPieces: Piece[], movedIds: string[]) => {
    const { roll, turn, mode } = get();
    if (!roll) return;

    const remainingMovable = getMovablePieces(
      currentPieces,
      turn,
      roll.d6,
      movedIds
    );

    if (movedIds.length < roll.d3 && remainingMovable.length > 0) {
      set({
        phase: 'moving',
        activePieceId: remainingMovable[0]?.id ?? null,
        currentPath: [],
        pieces: currentPieces,
        piecesMovedThisTurn: movedIds,
      });

      if (turn === 'olive' && mode === 'vs_ai') {
        setTimeout(() => get().runAiTurnIfNeeded(), 500);
      }
    } else {
      const nextTurn: Side = turn === 'tan' ? 'olive' : 'tan';
      set({
        turn: nextTurn,
        phase: 'roll',
        roll: null,
        piecesMovedThisTurn: [],
        activePieceId: null,
        currentPath: [],
        pieces: currentPieces,
      });

      if (nextTurn === 'olive' && mode === 'vs_ai') {
        setTimeout(() => get().rollDice(), 600);
      }
    }
  },

  runAiTurnIfNeeded: () => {
    const { turn, mode, phase, roll, pieces, piecesMovedThisTurn, aiDifficulty } =
      get();
    if (mode !== 'vs_ai' || turn !== 'olive') return;

    if (phase === 'roll') {
      get().rollDice();
      return;
    }

    if (phase === 'moving' && roll) {
      const bestMove = pickBestMoveForAI(
        pieces,
        'olive',
        roll.d6,
        piecesMovedThisTurn,
        aiDifficulty
      );

      if (!bestMove) {
        get().finishPieceAction(pieces, [...piecesMovedThisTurn, 'skip']);
        return;
      }

      set({ activePieceId: bestMove.piece.id, currentPath: bestMove.path });
      // Trigger realistic animation for AI move so player can watch it travel!
      setTimeout(() => {
        get().startMoveAnimation(bestMove.piece.id, bestMove.path);
      }, 400);
    }
  },

  restartGame: () => {
    const newMap = generateRandomTerrain();
    setActiveTerrainMap(newMap);

    set({
      phase: 'roll',
      turn: 'tan',
      pieces: createInitialPieces(),
      roll: null,
      piecesMovedThisTurn: [],
      activePieceId: null,
      currentPath: [],
      movingAnimation: null,
      pendingCombat: null,
      unclaimedCombats: [],
      victory: null,
      terrainMap: newMap,
    });
  },
}));
