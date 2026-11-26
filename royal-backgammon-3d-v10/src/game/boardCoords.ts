import * as THREE from 'three';

export type PlayerColor = 'W' | 'B';
// Locations: 1..24 = board points, 'BAR' = central bar, 'OFF' = borne off tray
export type CheckerLocation = number | 'BAR' | 'OFF';

export const BOARD_CONSTANTS = {
  BED_Y: 0.0,
  POINT_TOP_Y: 0.016,
  BAR_TOP_Y: 0.505,
  CHECKER_RADIUS: 0.46,
  CHECKER_HEIGHT: 0.22,
  DIE_HALF_SIZE: 0.26,
  CUBE_HALF_SIZE: 0.32,
  RIGHT_X: [1.2, 2.3, 3.4, 4.5, 5.6, 6.7],
  LEFT_X: [-6.7, -5.6, -4.5, -3.4, -2.3, -1.2],
  RAIL_Z: 5.58,
  TIP_Z: 0.82,
};

export interface PointCoordInfo {
  point: number;
  x: number;
  zBase: number;
  zTip: number;
  zDir: number; // -1 for bottom rail pointing toward center (-Z), +1 for top rail pointing toward center (+Z)
  isTopRow: boolean;
}

export function getPointCoord(point: number): PointCoordInfo {
  const { RIGHT_X, LEFT_X, RAIL_Z, TIP_Z } = BOARD_CONSTANTS;
  if (point >= 1 && point <= 6) {
    // Bottom Right (White Home): 1 is rightmost (+6.7), 6 is inner (+1.2)
    const x = RIGHT_X[6 - point];
    return { point, x, zBase: RAIL_Z, zTip: TIP_Z, zDir: -1, isTopRow: false };
  }
  if (point >= 7 && point <= 12) {
    // Bottom Left (White Outer): 7 is inner (-1.2), 12 is leftmost (-6.7)
    const x = LEFT_X[12 - point];
    return { point, x, zBase: RAIL_Z, zTip: TIP_Z, zDir: -1, isTopRow: false };
  }
  if (point >= 13 && point <= 18) {
    // Top Left (Black Outer): 13 is leftmost (-6.7), 18 is inner (-1.2)
    const x = LEFT_X[point - 13];
    return { point, x, zBase: -RAIL_Z, zTip: -TIP_Z, zDir: 1, isTopRow: true };
  }
  // Points 19..24: Top Right (Black Home): 19 is inner (+1.2), 24 is rightmost (+6.7)
  const x = RIGHT_X[point - 19];
  return { point, x, zBase: -RAIL_Z, zTip: -TIP_Z, zDir: 1, isTopRow: true };
}

/**
 * Computes exact 3D world position & Euler rotation for a checker on a point, on the BAR, or in the OFF tray.
 */
export function getCheckerTransform(
  loc: CheckerLocation,
  player: PlayerColor,
  indexInStack: number,
  totalInStack: number
): { position: THREE.Vector3; rotation: THREE.Euler } {
  const { POINT_TOP_Y, BAR_TOP_Y, CHECKER_HEIGHT } = BOARD_CONSTANTS;

  if (loc === 'BAR') {
    // White bar checkers sit on the upper-center bar (Z = -1.1 .. -3.2) or lower-center bar (Z = +1.1 .. +3.2)
    const zSign = player === 'W' ? 1 : -1;
    const rowIdx = indexInStack % 3;
    const tier = Math.floor(indexInStack / 3);
    const z = zSign * (1.15 + rowIdx * 0.96);
    const y = BAR_TOP_Y + tier * CHECKER_HEIGHT;
    return {
      position: new THREE.Vector3(0, y, z),
      rotation: new THREE.Euler(0, 0, 0),
    };
  }

  if (loc === 'OFF') {
    // Right Bear-Off Tray: X = +8.25
    // White pocket: Z in [+0.62 .. +5.32], Black pocket: Z in [-5.32 .. -0.62]
    // Stand checkers tilted on edge like luxury tournament trays so all 15 fit side-by-side!
    const x = 8.25;
    const slotSpacing = 0.295;
    if (player === 'W') {
      const z = 5.25 - indexInStack * slotSpacing;
      return {
        position: new THREE.Vector3(x, 0.44, z),
        rotation: new THREE.Euler(Math.PI * 0.44, 0, 0),
      };
    } else {
      const z = -5.25 + indexInStack * slotSpacing;
      return {
        position: new THREE.Vector3(x, 0.44, z),
        rotation: new THREE.Euler(-Math.PI * 0.44, 0, 0),
      };
    }
  }

  // Standard Board Point 1..24
  const pt = getPointCoord(loc);
  const tier = Math.floor(indexInStack / 5);
  const slotInTier = indexInStack % 5;
  const countInThisTier = Math.min(5, totalInStack - tier * 5);

  // Compress spacing slightly if 5 checkers, and inset upper tiers slightly for tactile pyramid feel
  const baseOffset = 0.52 + tier * 0.35;
  const maxSpan = 3.72;
  const rawStep = 0.91;
  const step = countInThisTier > 1 ? Math.min(rawStep, maxSpan / (countInThisTier - 1)) : rawStep;
  const z = pt.zBase + pt.zDir * (baseOffset + slotInTier * step);
  const y = POINT_TOP_Y + tier * CHECKER_HEIGHT;

  return {
    position: new THREE.Vector3(pt.x, y, z),
    rotation: new THREE.Euler(0, 0, 0),
  };
}

/**
 * Returns a Quaternion that orients Die_Template so that `faceValue` (1..6) points strictly +Y (upward),
 * with an arbitrary `yaw` rotation around World Y so dice look organically rolled.
 *
 * Recall Headless Blender Die_Template face normals in Three.js Y-up space:
 *   1 = +Y, 6 = -Y, 2 = +X, 5 = -X, 3 = +Z, 4 = -Z
 */
export function getDieOrientation(faceValue: number, yawRadians = 0): THREE.Quaternion {
  const alignQuat = new THREE.Quaternion();
  switch (faceValue) {
    case 1:
      // +Y is already up
      alignQuat.identity();
      break;
    case 6:
      // -Y -> +Y (rotate 180 deg around X)
      alignQuat.setFromAxisAngle(new THREE.Vector3(1, 0, 0), Math.PI);
      break;
    case 2:
      // +X -> +Y (rotate +90 deg around Z)
      alignQuat.setFromAxisAngle(new THREE.Vector3(0, 0, 1), Math.PI / 2);
      break;
    case 5:
      // -X -> +Y (rotate -90 deg around Z)
      alignQuat.setFromAxisAngle(new THREE.Vector3(0, 0, 1), -Math.PI / 2);
      break;
    case 3:
      // +Z -> +Y (rotate -90 deg around X)
      alignQuat.setFromAxisAngle(new THREE.Vector3(1, 0, 0), -Math.PI / 2);
      break;
    case 4:
      // -Z -> +Y (rotate +90 deg around X)
      alignQuat.setFromAxisAngle(new THREE.Vector3(1, 0, 0), Math.PI / 2);
      break;
    default:
      alignQuat.identity();
  }
  const yawQuat = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), yawRadians);
  return yawQuat.multiply(alignQuat);
}
