export type Side = 'tan' | 'olive';
export type PieceType = 'chopper' | 'jeep';
export type Layer = 'sky' | 'ground';
export type Terrain = 'plain' | 'hill' | 'lake';
export type CameraPreset = 'briefing' | 'tan_seat' | 'olive_seat' | 'satellite' | 'profile';

export type TerrainMap = Record<number, Terrain>;

export interface GridCoord {
  row: number; // 1 to 12
  col: number; // 1 to 12
}

export interface Piece {
  id: string;
  side: Side;
  type: PieceType;
  cell: number; // 1 to 144
  destroyed: boolean;
}

export interface PathStep {
  cell: number;
  cost: number; // 1 for normal step, 1 for enemy jump landing, 2 for friendly jump landing
  isJump?: boolean;
  jumpedPieceId?: string;
}

export interface MovingAnimation {
  pieceId: string;
  pieceType: PieceType;
  pieceSide: Side;
  startCell: number;
  targetCell: number;
  path: PathStep[];
  startTime: number;
  totalDurationMs: number;
}

export type GamePhase =
  | 'setup_tan'
  | 'setup_olive'
  | 'roll'
  | 'moving'
  | 'post_jump'
  | 'combat_hit'
  | 'claim_window'
  | 'game_over';

export interface PendingCombat {
  type: 'bomb' | 'aa';
  attackerId: string;
  defenderId: string;
  targetCell: number;
  deadlineMs: number;
}

export interface UnclaimedCombat {
  type: 'bomb' | 'aa';
  victimSide: Side;
  chopperId: string;
  jeepId: string;
  cell: number;
}

export interface VictoryState {
  winner: Side;
  reason: 'air_superiority' | 'ground_superiority';
}

export interface DiceRoll {
  d3: number; // 1 to 3 pieces
  d6: number; // 1 to 6 spaces
}

export interface GameState {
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
  cameraPreset: CameraPreset;
  peelSky: boolean;
  tacticalView: boolean;
  soundEnabled: boolean;
  reducedMotion: boolean;
  terrainMap: TerrainMap;
}
