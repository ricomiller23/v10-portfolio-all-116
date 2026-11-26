'use client';

import React, { useMemo } from 'react';
import * as THREE from 'three';
import { useGameStore } from '../../store/gameStore';
import { cellToWorldPosition } from '../../game/terrain';

export function PathOverlay3D() {
  const {
    activePieceId,
    pieces,
    currentPath,
    peelSky,
  } = useGameStore();

  const activePiece = pieces.find((p) => p.id === activePieceId);
  const skyLift = peelSky ? 1.2 : 0;
  const isSky = activePiece?.type === 'chopper';
  const layer = isSky ? 'sky' : 'ground';

  const linePoints = useMemo(() => {
    if (!activePiece || currentPath.length === 0) return [];

    const pts: THREE.Vector3[] = [];
    const [startX, startY, startZ] = cellToWorldPosition(activePiece.cell, layer, skyLift);
    pts.push(new THREE.Vector3(startX, startY + 0.1, startZ));

    for (const step of currentPath) {
      const [stepX, stepY, stepZ] = cellToWorldPosition(step.cell, layer, skyLift);
      if (step.isJump) {
        // High jump arc
        const prev = pts[pts.length - 1];
        const midX = (prev.x + stepX) / 2;
        const midZ = (prev.z + stepZ) / 2;
        const midY = THREE.MathUtils.lerp(prev.y, stepY + 0.1, 0.5) + 0.8;
        pts.push(new THREE.Vector3(midX, midY, midZ));
      }
      pts.push(new THREE.Vector3(stepX, stepY + 0.1, stepZ));
    }

    return pts;
  }, [activePiece, currentPath, layer, skyLift]);

  const lineGeometry = useMemo(() => {
    if (linePoints.length < 2) return null;
    return new THREE.BufferGeometry().setFromPoints(linePoints);
  }, [linePoints]);

  if (!activePiece || currentPath.length === 0) {
    return null;
  }

  return (
    <group>
      {/* 3D Neon Path Line */}
      {lineGeometry && (
        <primitive object={new THREE.Line(
          lineGeometry,
          new THREE.LineBasicMaterial({
            color: '#ffcc00',
            linewidth: 3,
            transparent: true,
            opacity: 0.9,
          })
        )} />
      )}

      {/* Markers at each step node */}
      {currentPath.map((step, idx) => {
        const [x, y, z] = cellToWorldPosition(step.cell, layer, skyLift);
        const isJump = step.isJump;
        return (
          <group key={`step-node-${idx}`} position={[x, y + 0.12, z]}>
            <mesh rotation={[-Math.PI / 2, 0, 0]}>
              <ringGeometry args={[0.22, 0.28, 24]} />
              <meshBasicMaterial
                color={isJump ? '#ff3b30' : '#ffcc00'}
                side={THREE.DoubleSide}
              />
            </mesh>
            <mesh position={[0, 0.02, 0]}>
              <sphereGeometry args={[0.07, 12, 12]} />
              <meshBasicMaterial color={isJump ? '#ff3b30' : '#ffcc00'} />
            </mesh>
          </group>
        );
      })}
    </group>
  );
}
