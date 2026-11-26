import {
  Side,
  PieceType,
  Layer,
  Piece,
  PathStep,
  VictoryState,
} from './types';
import {
  coordToCell,
  getTerrainAtCell,
  getOrthogonalNeighbors,
  getJumpLandingCell,
} from './terrain';

export function getPieceById(pieces: Piece[], id: string): Piece | undefined {
  return pieces.find((p) => p.id === id && !p.destroyed);
}

export function getPieceAtCell(
  pieces: Piece[],
  cell: number,
  layer: Layer
): Piece | undefined {
  const targetType: PieceType = layer === 'sky' ? 'chopper' : 'jeep';
  return pieces.find((p) => !p.destroyed && p.cell === cell && p.type === targetType);
}

export function getActivePieces(pieces: Piece[], side: Side): Piece[] {
  return pieces.filter((p) => !p.destroyed && p.side === side);
}

export function getActivePiecesByType(
  pieces: Piece[],
  side: Side,
  type: PieceType
): Piece[] {
  return pieces.filter((p) => !p.destroyed && p.side === side && p.type === type);
}

/**
 * Checks win condition:
 * Win by destroying all enemy choppers OR all enemy jeeps
 */
export function checkWinCondition(pieces: Piece[]): VictoryState | null {
  const tanChoppers = getActivePiecesByType(pieces, 'tan', 'chopper');
  const tanJeeps = getActivePiecesByType(pieces, 'tan', 'jeep');
  const oliveChoppers = getActivePiecesByType(pieces, 'olive', 'chopper');
  const oliveJeeps = getActivePiecesByType(pieces, 'olive', 'jeep');

  if (oliveChoppers.length === 0) {
    return { winner: 'tan', reason: 'air_superiority' };
  }
  if (oliveJeeps.length === 0) {
    return { winner: 'tan', reason: 'ground_superiority' };
  }
  if (tanChoppers.length === 0) {
    return { winner: 'olive', reason: 'air_superiority' };
  }
  if (tanJeeps.length === 0) {
    return { winner: 'olive', reason: 'ground_superiority' };
  }

  return null;
}

/**
 * Returns available free jumps for a chopper after finishing its move:
 * Adjacent to an enemy chopper with an empty square beyond.
 */
export function getAvailableFreeJumps(
  chopper: Piece,
  pieces: Piece[]
): { midPiece: Piece; landingCell: number }[] {
  if (chopper.type !== 'chopper' || chopper.destroyed) return [];

  const neighbors = getOrthogonalNeighbors(chopper.cell);
  const freeJumps: { midPiece: Piece; landingCell: number }[] = [];

  for (const midCell of neighbors) {
    const occupant = getPieceAtCell(pieces, midCell, 'sky');
    if (occupant && occupant.side !== chopper.side) {
      const landingCell = getJumpLandingCell(chopper.cell, midCell);
      if (landingCell !== null) {
        const landingOccupant = getPieceAtCell(pieces, landingCell, 'sky');
        if (!landingOccupant) {
          freeJumps.push({ midPiece: occupant, landingCell });
        }
      }
    }
  }

  return freeJumps;
}

/**
 * Returns the legal next steps from current position given a path so far.
 * Used for both interactive step-by-step path building and DFS search.
 */
export function getNextLegalSteps(
  piece: Piece,
  currentPath: PathStep[],
  pieces: Piece[],
  remainingBudget: number
): PathStep[] {
  if (remainingBudget <= 0 || piece.destroyed) return [];

  const currentCell =
    currentPath.length > 0 ? currentPath[currentPath.length - 1].cell : piece.cell;

  const visitedCells = new Set<number>();
  visitedCells.add(piece.cell);
  for (const step of currentPath) {
    visitedCells.add(step.cell);
  }

  // Also collect any enemy choppers jumped during this path so they are treated as removed
  const jumpedEnemyIds = new Set<string>();
  for (const step of currentPath) {
    if (step.isJump && step.jumpedPieceId) {
      jumpedEnemyIds.add(step.jumpedPieceId);
    }
  }

  const activePiecesVirtual = pieces.filter((p) => !jumpedEnemyIds.has(p.id));
  const neighbors = getOrthogonalNeighbors(currentCell);
  const nextSteps: PathStep[] = [];

  if (piece.type === 'jeep') {
    // Jeeps move on ground layer
    // Cannot enter hills or lakes
    // Normal step costs 1 space
    // Cannot visit already visited cell in path
    if (remainingBudget < 1) return [];

    for (const nextCell of neighbors) {
      if (visitedCells.has(nextCell)) continue;

      const terrain = getTerrainAtCell(nextCell);
      if (terrain === 'hill' || terrain === 'lake') continue;

      const groundOccupant = getPieceAtCell(activePiecesVirtual, nextCell, 'ground');
      if (groundOccupant) {
        // Can only land on enemy jeep if this is the final step of the exact move
        if (groundOccupant.side !== piece.side && remainingBudget === 1) {
          nextSteps.push({ cell: nextCell, cost: 1 });
        }
        // Friendly jeep or mid-path enemy jeep blocks transit
        continue;
      }

      // Empty ground cell
      nextSteps.push({ cell: nextCell, cost: 1 });
    }
  } else {
    // Choppers move on sky layer
    // Ignore terrain (hills and lakes can be crossed)
    // 1. Normal orthogonal step to empty sky cell: cost 1
    if (remainingBudget >= 1) {
      for (const nextCell of neighbors) {
        if (visitedCells.has(nextCell)) continue;

        const skyOccupant = getPieceAtCell(activePiecesVirtual, nextCell, 'sky');
        if (!skyOccupant) {
          nextSteps.push({ cell: nextCell, cost: 1 });
        }
      }
    }

    // 2. Jumps over choppers:
    for (const midCell of neighbors) {
      const midOccupant = getPieceAtCell(activePiecesVirtual, midCell, 'sky');
      if (!midOccupant) continue;

      const landingCell = getJumpLandingCell(currentCell, midCell);
      if (landingCell === null) continue;
      if (visitedCells.has(landingCell)) continue;

      const landingOccupant = getPieceAtCell(activePiecesVirtual, landingCell, 'sky');
      if (landingOccupant) continue; // landing cell must be empty

      if (midOccupant.side !== piece.side) {
        // Enemy jump: costs 1 space (the jumped square is free)
        if (remainingBudget >= 1) {
          nextSteps.push({
            cell: landingCell,
            cost: 1,
            isJump: true,
            jumpedPieceId: midOccupant.id,
          });
        }
      } else {
        // Friendly jump: costs 2 spaces
        if (remainingBudget >= 2) {
          nextSteps.push({
            cell: landingCell,
            cost: 2,
            isJump: true,
            jumpedPieceId: midOccupant.id,
          });
        }
      }
    }
  }

  return nextSteps;
}

/**
 * Finds all valid paths of EXACT length d6 for a given piece using DFS.
 */
export function getValidMovesForPiece(
  piece: Piece,
  pieces: Piece[],
  targetCost: number
): PathStep[][] {
  const validPaths: PathStep[][] = [];

  function search(path: PathStep[], costRemaining: number) {
    if (costRemaining === 0) {
      validPaths.push([...path]);
      return;
    }

    const nextSteps = getNextLegalSteps(piece, path, pieces, costRemaining);
    for (const step of nextSteps) {
      path.push(step);
      search(path, costRemaining - step.cost);
      path.pop();
    }
  }

  search([], targetCost);
  return validPaths;
}

/**
 * Checks if a piece has at least one valid path of exact targetCost.
 */
export function canPieceMove(
  piece: Piece,
  pieces: Piece[],
  targetCost: number
): boolean {
  if (piece.destroyed) return false;

  let found = false;

  function search(path: PathStep[], costRemaining: number): boolean {
    if (costRemaining === 0) {
      found = true;
      return true;
    }

    const nextSteps = getNextLegalSteps(piece, path, pieces, costRemaining);
    for (const step of nextSteps) {
      path.push(step);
      if (search(path, costRemaining - step.cost)) {
        return true;
      }
      path.pop();
    }
    return false;
  }

  search([], targetCost);
  return found;
}

/**
 * Returns all pieces for a side that can make a move of exact targetCost.
 */
export function getMovablePieces(
  pieces: Piece[],
  side: Side,
  targetCost: number,
  alreadyMovedIds: string[]
): Piece[] {
  const active = getActivePieces(pieces, side).filter(
    (p) => !alreadyMovedIds.includes(p.id)
  );
  return active.filter((p) => canPieceMove(p, pieces, targetCost));
}

/**
 * Initial 6 choppers and 6 jeeps deployment generator
 */
export function autoDeployPieces(side: Side, randomize: boolean = false): Piece[] {
  const startRow = side === 'tan' ? 1 : 12;
  const baseColIndices = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12];

  let chopperCols = [1, 3, 5, 8, 10, 12];
  let jeepCols = [2, 4, 6, 7, 9, 11];

  if (randomize) {
    const shuffled = [...baseColIndices].sort(() => Math.random() - 0.5);
    chopperCols = shuffled.slice(0, 6);
    const shuffledJeeps = [...baseColIndices].sort(() => Math.random() - 0.5);
    jeepCols = shuffledJeeps.slice(0, 6);
  }

  const pieces: Piece[] = [];

  chopperCols.forEach((col, idx) => {
    pieces.push({
      id: `${side}-chopper-${idx + 1}`,
      side,
      type: 'chopper',
      cell: coordToCell(startRow, col),
      destroyed: false,
    });
  });

  jeepCols.forEach((col, idx) => {
    pieces.push({
      id: `${side}-jeep-${idx + 1}`,
      side,
      type: 'jeep',
      cell: coordToCell(startRow, col),
      destroyed: false,
    });
  });

  return pieces;
}

export function createInitialPieces(): Piece[] {
  const tan = autoDeployPieces('tan', false);
  const olive = autoDeployPieces('olive', false);
  return [...tan, ...olive];
}

/**
 * Returns all unique destination cells reachable by a piece with exact targetCost
 */
export function getReachableDestinations(
  piece: Piece,
  pieces: Piece[],
  targetCost: number
): Set<number> {
  const paths = getValidMovesForPiece(piece, pieces, targetCost);
  const destinations = new Set<number>();
  for (const p of paths) {
    if (p.length > 0) {
      destinations.add(p[p.length - 1].cell);
    }
  }
  return destinations;
}

/**
 * Finds a valid path of exact targetCost ending at destinationCell
 */
export function findPathToDestination(
  piece: Piece,
  pieces: Piece[],
  destinationCell: number,
  targetCost: number
): PathStep[] | null {
  const paths = getValidMovesForPiece(piece, pieces, targetCost);
  const match = paths.find((p) => p.length > 0 && p[p.length - 1].cell === destinationCell);
  return match || null;
}
