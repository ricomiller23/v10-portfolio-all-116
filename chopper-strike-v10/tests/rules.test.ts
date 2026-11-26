import { describe, it, expect } from 'vitest';
import {
  cellToCoord,
  coordToCell,
  getTerrainAtCell,
  isOrthogonalAdjacent,
  getJumpLandingCell,
} from '../src/game/terrain';
import {
  checkWinCondition,
  getAvailableFreeJumps,
  getNextLegalSteps,
  getValidMovesForPiece,
  canPieceMove,
  autoDeployPieces,
} from '../src/game/engine';
import { Piece } from '../src/game/types';

describe('Board Coordinate Math & Terrain', () => {
  it('correctly maps 1-indexed cells to row/col coordinates', () => {
    expect(cellToCoord(1)).toEqual({ row: 1, col: 1 });
    expect(cellToCoord(12)).toEqual({ row: 1, col: 12 });
    expect(cellToCoord(13)).toEqual({ row: 2, col: 1 });
    expect(cellToCoord(133)).toEqual({ row: 12, col: 1 });
    expect(cellToCoord(144)).toEqual({ row: 12, col: 12 });

    expect(coordToCell(1, 1)).toBe(1);
    expect(coordToCell(1, 12)).toBe(12);
    expect(coordToCell(12, 1)).toBe(133);
    expect(coordToCell(12, 12)).toBe(144);
  });

  it('correctly reads terrain matrix', () => {
    // Back rows are plain
    expect(getTerrainAtCell(1)).toBe('plain');
    expect(getTerrainAtCell(144)).toBe('plain');

    // Row 4 cols 3, 4 are hills
    const r4c3 = coordToCell(4, 3);
    const r4c4 = coordToCell(4, 4);
    expect(getTerrainAtCell(r4c3)).toBe('hill');
    expect(getTerrainAtCell(r4c4)).toBe('hill');

    // Row 7 cols 3..10 are lakes
    const r7c5 = coordToCell(7, 5);
    expect(getTerrainAtCell(r7c5)).toBe('lake');
  });

  it('validates orthogonal jumps and landing squares', () => {
    // From row 5 col 5 jumping row 6 col 5 -> lands row 7 col 5
    const start = coordToCell(5, 5);
    const mid = coordToCell(6, 5);
    const expectedLanding = coordToCell(7, 5);
    expect(getJumpLandingCell(start, mid)).toBe(expectedLanding);

    // Diagonal jump is rejected
    const diagonalMid = coordToCell(6, 6);
    expect(getJumpLandingCell(start, diagonalMid)).toBeNull();
  });
});

describe('Movement & Obstacles', () => {
  it('blocks jeeps from entering hills or lakes', () => {
    const hillCell = coordToCell(4, 3);
    const jeep: Piece = {
      id: 'tan-jeep-1',
      side: 'tan',
      type: 'jeep',
      cell: coordToCell(3, 3), // directly below hill
      destroyed: false,
    };

    const nextSteps = getNextLegalSteps(jeep, [], [jeep], 1);
    const destinationCells = nextSteps.map((s) => s.cell);
    expect(destinationCells).not.toContain(hillCell);
  });

  it('allows choppers to fly over hills and lakes', () => {
    const hillCell = coordToCell(4, 3);
    const chopper: Piece = {
      id: 'tan-chopper-1',
      side: 'tan',
      type: 'chopper',
      cell: coordToCell(3, 3),
      destroyed: false,
    };

    const nextSteps = getNextLegalSteps(chopper, [], [chopper], 1);
    const destinationCells = nextSteps.map((s) => s.cell);
    expect(destinationCells).toContain(hillCell);
  });
});

describe('Chopper Jump Mechanics', () => {
  it('enemy jump costs 1 step and captures enemy', () => {
    const startCell = coordToCell(5, 5);
    const enemyCell = coordToCell(5, 6);
    const landingCell = coordToCell(5, 7);

    const playerChopper: Piece = {
      id: 'tan-c-1',
      side: 'tan',
      type: 'chopper',
      cell: startCell,
      destroyed: false,
    };
    const enemyChopper: Piece = {
      id: 'olive-c-1',
      side: 'olive',
      type: 'chopper',
      cell: enemyCell,
      destroyed: false,
    };

    const nextSteps = getNextLegalSteps(
      playerChopper,
      [],
      [playerChopper, enemyChopper],
      6
    );

    const jumpStep = nextSteps.find((s) => s.cell === landingCell);
    expect(jumpStep).toBeDefined();
    expect(jumpStep?.cost).toBe(1); // captured square does not count towards movement
    expect(jumpStep?.isJump).toBe(true);
    expect(jumpStep?.jumpedPieceId).toBe('olive-c-1');
  });

  it('friendly jump costs 2 steps and does not capture friendly', () => {
    const startCell = coordToCell(5, 5);
    const friendlyCell = coordToCell(5, 6);
    const landingCell = coordToCell(5, 7);

    const playerChopper: Piece = {
      id: 'tan-c-1',
      side: 'tan',
      type: 'chopper',
      cell: startCell,
      destroyed: false,
    };
    const friendlyChopper: Piece = {
      id: 'tan-c-2',
      side: 'tan',
      type: 'chopper',
      cell: friendlyCell,
      destroyed: false,
    };

    const nextSteps = getNextLegalSteps(
      playerChopper,
      [],
      [playerChopper, friendlyChopper],
      6
    );

    const jumpStep = nextSteps.find((s) => s.cell === landingCell);
    expect(jumpStep).toBeDefined();
    expect(jumpStep?.cost).toBe(2);
    expect(jumpStep?.isJump).toBe(true);
  });

  it('offers free post-move jump when adjacent to enemy chopper with empty landing square', () => {
    const chopper: Piece = {
      id: 'tan-c-1',
      side: 'tan',
      type: 'chopper',
      cell: coordToCell(5, 5),
      destroyed: false,
    };
    const enemyChopper: Piece = {
      id: 'olive-c-1',
      side: 'olive',
      type: 'chopper',
      cell: coordToCell(5, 6),
      destroyed: false,
    };

    const freeJumps = getAvailableFreeJumps(chopper, [chopper, enemyChopper]);
    expect(freeJumps.length).toBe(1);
    expect(freeJumps[0].midPiece.id).toBe('olive-c-1');
    expect(freeJumps[0].landingCell).toBe(coordToCell(5, 7));
  });
});

describe('Win Conditions', () => {
  it('declares air superiority when all enemy choppers are destroyed', () => {
    const pieces: Piece[] = [
      { id: 't-c', side: 'tan', type: 'chopper', cell: 1, destroyed: false },
      { id: 't-j', side: 'tan', type: 'jeep', cell: 2, destroyed: false },
      { id: 'o-c', side: 'olive', type: 'chopper', cell: 144, destroyed: true }, // all olive choppers down
      { id: 'o-j', side: 'olive', type: 'jeep', cell: 143, destroyed: false },
    ];

    const victory = checkWinCondition(pieces);
    expect(victory).toEqual({
      winner: 'tan',
      reason: 'air_superiority',
    });
  });

  it('declares ground superiority when all enemy jeeps are destroyed', () => {
    const pieces: Piece[] = [
      { id: 't-c', side: 'tan', type: 'chopper', cell: 1, destroyed: false },
      { id: 't-j', side: 'tan', type: 'jeep', cell: 2, destroyed: false },
      { id: 'o-c', side: 'olive', type: 'chopper', cell: 144, destroyed: false },
      { id: 'o-j', side: 'olive', type: 'jeep', cell: 143, destroyed: true }, // all olive jeeps down
    ];

    const victory = checkWinCondition(pieces);
    expect(victory).toEqual({
      winner: 'tan',
      reason: 'ground_superiority',
    });
  });
});
