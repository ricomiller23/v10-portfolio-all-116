import {
  Side,
  Piece,
  PathStep,
} from './types';
import {
  getActivePieces,
  getActivePiecesByType,
  getValidMovesForPiece,
  getAvailableFreeJumps,
} from './engine';
import { cellToCoord } from './terrain';

interface ScoredMove {
  piece: Piece;
  path: PathStep[];
  score: number;
}

export function evaluatePath(
  piece: Piece,
  path: PathStep[],
  pieces: Piece[],
  opponent: Side
): number {
  if (path.length === 0) return -999;

  let score = 0;
  const destinationCell = path[path.length - 1].cell;
  const destCoord = cellToCoord(destinationCell);

  // Center proximity bonus (center is row 6.5, col 6.5)
  const distToCenter =
    Math.abs(destCoord.row - 6.5) + Math.abs(destCoord.col - 6.5);
  score += (12 - distToCenter) * 2;

  // Jump captures during the path
  for (const step of path) {
    if (step.isJump && step.jumpedPieceId) {
      score += 150; // Jumping enemy chopper is huge
    }
  }

  // Combat at destination
  if (piece.type === 'chopper') {
    // Check if ending above an enemy jeep (Bombing)
    const enemyJeepBelow = pieces.find(
      (p) =>
        !p.destroyed &&
        p.side === opponent &&
        p.type === 'jeep' &&
        p.cell === destinationCell
    );
    if (enemyJeepBelow) {
      score += 120;
    }
  } else if (piece.type === 'jeep') {
    // Check if landing on an enemy jeep
    const enemyJeepAtDest = pieces.find(
      (p) =>
        !p.destroyed &&
        p.side === opponent &&
        p.type === 'jeep' &&
        p.cell === destinationCell
    );
    if (enemyJeepAtDest) {
      score += 130;
    }

    // Check if ending directly below an enemy chopper (AA)
    const enemyChopperAbove = pieces.find(
      (p) =>
        !p.destroyed &&
        p.side === opponent &&
        p.type === 'chopper' &&
        p.cell === destinationCell
    );
    if (enemyChopperAbove) {
      score += 125;
    }
  }

  // Check potential post-move free jump
  if (piece.type === 'chopper') {
    const tempPiece: Piece = { ...piece, cell: destinationCell };
    const freeJumps = getAvailableFreeJumps(tempPiece, pieces);
    if (freeJumps.length > 0) {
      score += 100 * freeJumps.length;
    }
  }

  // Penalty if our weaker force is low
  const myChoppers = getActivePiecesByType(pieces, piece.side, 'chopper');
  const myJeeps = getActivePiecesByType(pieces, piece.side, 'jeep');
  if (myChoppers.length <= 2 && piece.type === 'chopper') {
    score -= 15; // protect remaining choppers
  }
  if (myJeeps.length <= 2 && piece.type === 'jeep') {
    score -= 15; // protect remaining jeeps
  }

  return score;
}

export function pickBestMoveForAI(
  pieces: Piece[],
  side: Side,
  d6: number,
  alreadyMovedIds: string[],
  difficulty: 'recruit' | 'captain' = 'captain'
): { piece: Piece; path: PathStep[] } | null {
  const opponent: Side = side === 'tan' ? 'olive' : 'tan';
  const candidatePieces = getActivePieces(pieces, side).filter(
    (p) => !alreadyMovedIds.includes(p.id)
  );

  const scoredMoves: ScoredMove[] = [];

  for (const piece of candidatePieces) {
    const paths = getValidMovesForPiece(piece, pieces, d6);
    for (const path of paths) {
      const score = evaluatePath(piece, path, pieces, opponent);
      scoredMoves.push({ piece, path, score });
    }
  }

  if (scoredMoves.length === 0) {
    return null;
  }

  // Sort descending by score
  scoredMoves.sort((a, b) => b.score - a.score);

  if (difficulty === 'recruit') {
    // Pick randomly among top 3 or top quarter
    const poolSize = Math.min(3, scoredMoves.length);
    const chosenIndex = Math.floor(Math.random() * poolSize);
    return {
      piece: scoredMoves[chosenIndex].piece,
      path: scoredMoves[chosenIndex].path,
    };
  }

  // Captain: greedy best
  return {
    piece: scoredMoves[0].piece,
    path: scoredMoves[0].path,
  };
}
