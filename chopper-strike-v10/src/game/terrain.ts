import { GridCoord, Layer, Terrain, TerrainMap } from './types';

export const BOARD_SIZE = 12;
export const TOTAL_CELLS = BOARD_SIZE * BOARD_SIZE;

// 12 rows, indexed from row 12 (top) down to row 1 (bottom)
export const TERRAIN_DEFAULT_RAW = [
  '............', // row 12 (Olive back row)
  '............', // row 11
  '............', // row 10
  '..HH....HH..', // row 9
  '..HLLLLLLH..', // row 8
  '..LLLLLLLL..', // row 7
  '..LLLLLLLL..', // row 6
  '..HLLLLLLH..', // row 5
  '..HH....HH..', // row 4
  '............', // row 3
  '............', // row 2
  '............', // row 1 (Tan back row)
];

let activeTerrainMap: TerrainMap | null = null;

export function setActiveTerrainMap(map: TerrainMap | null) {
  activeTerrainMap = map;
}

export function getActiveTerrainMap(): TerrainMap {
  if (!activeTerrainMap) {
    activeTerrainMap = generateRandomTerrain();
  }
  return activeTerrainMap;
}

export function getDefaultTerrainMap(): TerrainMap {
  const map: TerrainMap = {};
  for (let cell = 1; cell <= TOTAL_CELLS; cell++) {
    const { row, col } = cellToCoord(cell);
    const rowIndex = BOARD_SIZE - row;
    const char = TERRAIN_DEFAULT_RAW[rowIndex]?.[col - 1] ?? '.';
    map[cell] = char === 'H' ? 'hill' : char === 'L' ? 'lake' : 'plain';
  }
  return map;
}

export function cellToCoord(cell: number): GridCoord {
  const row = Math.floor((cell - 1) / BOARD_SIZE) + 1;
  const col = ((cell - 1) % BOARD_SIZE) + 1;
  return { row, col };
}

export function coordToCell(row: number, col: number): number {
  if (row < 1 || row > BOARD_SIZE || col < 1 || col > BOARD_SIZE) {
    return -1;
  }
  return (row - 1) * BOARD_SIZE + col;
}

export function getTerrainAtCell(cell: number, mapOverride?: TerrainMap): Terrain {
  if (mapOverride && mapOverride[cell]) {
    return mapOverride[cell];
  }
  if (activeTerrainMap && activeTerrainMap[cell]) {
    return activeTerrainMap[cell];
  }
  const { row, col } = cellToCoord(cell);
  const rowIndex = BOARD_SIZE - row; // row 12 is index 0, row 1 is index 11
  const char = TERRAIN_DEFAULT_RAW[rowIndex]?.[col - 1] ?? '.';
  if (char === 'H') return 'hill';
  if (char === 'L') return 'lake';
  return 'plain';
}

export function isOrthogonalAdjacent(cellA: number, cellB: number): boolean {
  const a = cellToCoord(cellA);
  const b = cellToCoord(cellB);
  const dRow = Math.abs(a.row - b.row);
  const dCol = Math.abs(a.col - b.col);
  return (dRow === 1 && dCol === 0) || (dRow === 0 && dCol === 1);
}

export function getOrthogonalNeighbors(cell: number): number[] {
  const { row, col } = cellToCoord(cell);
  const neighbors: number[] = [];
  const deltas = [
    { r: 1, c: 0 },
    { r: -1, c: 0 },
    { r: 0, c: 1 },
    { r: 0, c: -1 },
  ];

  for (const d of deltas) {
    const nextCell = coordToCell(row + d.r, col + d.c);
    if (nextCell > 0) {
      neighbors.push(nextCell);
    }
  }
  return neighbors;
}

export function checkGroundConnectivity(map: TerrainMap): boolean {
  const visited = new Set<number>();
  const queue: number[] = [];

  // Start with all open plain cells on Tan side (row 2)
  for (let c = 1; c <= BOARD_SIZE; c++) {
    const cell = coordToCell(2, c);
    if (map[cell] === 'plain') {
      visited.add(cell);
      queue.push(cell);
    }
  }

  while (queue.length > 0) {
    const cur = queue.shift()!;
    if (cellToCoord(cur).row === 11) {
      return true; // Reached Olive front row!
    }

    for (const n of getOrthogonalNeighbors(cur)) {
      if (!visited.has(n) && map[n] === 'plain') {
        visited.add(n);
        queue.push(n);
      }
    }
  }

  return false;
}

/**
 * Procedurally generates a tactical battlefield with a random number of organic lakes
 * (4 to 8 lakes) and random scattered locations across rows 3-10, with verified traversability.
 */
export function generateRandomTerrain(): TerrainMap {
  const map: TerrainMap = {};

  // Initialize all 144 cells as plain
  for (let cell = 1; cell <= TOTAL_CELLS; cell++) {
    map[cell] = 'plain';
  }

  // Random number of lakes: between 4 and 8 distinct bodies of water
  const numLakes = Math.floor(Math.random() * 5) + 4; // 4, 5, 6, 7, or 8 lakes

  for (let l = 0; l < numLakes; l++) {
    // Pick center in rows 4..9, cols 2..11
    const centerRow = Math.floor(Math.random() * 6) + 4; // 4 to 9
    const centerCol = Math.floor(Math.random() * 10) + 2; // 2 to 11
    const centerCell = coordToCell(centerRow, centerCol);
    map[centerCell] = 'lake';

    // Organic cluster size: 2 to 5 cells
    const clusterSize = Math.floor(Math.random() * 4) + 2;
    let currentCell = centerCell;
    for (let s = 1; s < clusterSize; s++) {
      const neighbors = getOrthogonalNeighbors(currentCell).filter((n) => {
        const coord = cellToCoord(n);
        // keep strictly within rows 3..10 and cols 1..12 (sparing bases in 1-2 and 11-12)
        return coord.row >= 3 && coord.row <= 10;
      });
      if (neighbors.length > 0) {
        const nextCell = neighbors[Math.floor(Math.random() * neighbors.length)];
        map[nextCell] = 'lake';
        currentCell = nextCell;
      }
    }
  }

  // Add 4 to 8 tactical hill cells in rows 3..10
  const numHills = Math.floor(Math.random() * 5) + 4;
  for (let h = 0; h < numHills; h++) {
    const r = Math.floor(Math.random() * 8) + 3; // 3 to 10
    const c = Math.floor(Math.random() * 12) + 1; // 1 to 12
    const cell = coordToCell(r, c);
    if (map[cell] === 'plain') {
      map[cell] = 'hill';
    }
  }

  // Base rows guarantee: Rows 1, 2, 11, 12 must be completely clear plains
  for (const r of [1, 2, 11, 12]) {
    for (let c = 1; c <= BOARD_SIZE; c++) {
      map[coordToCell(r, c)] = 'plain';
    }
  }

  // Verify and enforce ground unit connectivity between Tan and Olive fronts
  let connected = checkGroundConnectivity(map);
  let attempts = 0;
  while (!connected && attempts < 10) {
    const clearCol = Math.floor(Math.random() * 8) + 3;
    for (let r = 2; r <= 11; r++) {
      map[coordToCell(r, clearCol)] = 'plain';
      const cNeighbor = coordToCell(r, clearCol + 1);
      if (cNeighbor > 0) map[cNeighbor] = 'plain';
    }
    connected = checkGroundConnectivity(map);
    attempts++;
  }

  return map;
}

/**
 * Given start cell and middle cell, returns the straight orthogonal jump landing cell if valid
 */
export function getJumpLandingCell(startCell: number, midCell: number): number | null {
  const start = cellToCoord(startCell);
  const mid = cellToCoord(midCell);
  const dRow = mid.row - start.row;
  const dCol = mid.col - start.col;

  // Jump must be strictly 1 step orthogonally to mid
  if (Math.abs(dRow) + Math.abs(dCol) !== 1) {
    return null;
  }

  const landingRow = mid.row + dRow;
  const landingCol = mid.col + dCol;
  const landingCell = coordToCell(landingRow, landingCol);

  return landingCell > 0 ? landingCell : null;
}

/**
 * 3D coordinate converter: board center at (0, 0, 0)
 * Grid is centered from x = -5.5 to +5.5, z = -5.5 to +5.5
 * Ground layer is at y = 0.0
 * Sky layer is at y = 1.6 (or lifted to 2.8 when peeled)
 */
export function cellToWorldPosition(
  cell: number,
  layer: Layer,
  skyLift: number = 0
): [number, number, number] {
  const { row, col } = cellToCoord(cell);
  // Col 1 is x = -5.5, Col 12 is x = +5.5
  const x = col - 6.5;
  // Row 1 is z = +5.5 (Tan side nearest player in default 3/4 view), Row 12 is z = -5.5
  const z = 6.5 - row;
  const baseY = layer === 'sky' ? 1.6 : 0.05;
  const y = layer === 'sky' ? baseY + skyLift : baseY;
  return [x, y, z];
}
