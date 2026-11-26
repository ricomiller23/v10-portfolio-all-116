'use client';

import React, { useMemo, useRef } from 'react';
import * as THREE from 'three';
import { useFrame } from '@react-three/fiber';
import { useGameStore } from '../../store/gameStore';
import {
  BOARD_SIZE,
  TOTAL_CELLS,
  cellToWorldPosition,
} from '../../game/terrain';
import {
  getNextLegalSteps,
  getReachableDestinations,
  getPieceAtCell,
} from '../../game/engine';
import { PathStep } from '../../game/types';

export function SkyGrid() {
  const {
    phase,
    turn,
    activePieceId,
    pieces,
    roll,
    currentPath,
    addPathStep,
    selectDestinationCell,
    selectPiece,
    peelSky,
    reducedMotion,
  } = useGameStore();

  const groupRef = useRef<THREE.Group>(null);
  const targetElevation = peelSky ? 2.8 : 1.6;

  useFrame((_, delta) => {
    if (!groupRef.current) return;
    if (reducedMotion) {
      groupRef.current.position.y = targetElevation;
    } else {
      groupRef.current.position.y = THREE.MathUtils.lerp(
        groupRef.current.position.y,
        targetElevation,
        delta * 6
      );
    }
  });

  const activePiece = pieces.find((p) => p.id === activePieceId);
  const isChopperActive = activePiece?.type === 'chopper';

  // Compute legal next steps for chopper
  const legalNextStepsMap = useMemo(() => {
    const map = new Map<number, PathStep>();
    if (!isChopperActive || !activePiece || !roll || phase !== 'moving') return map;

    const currentCost = currentPath.reduce((acc, s) => acc + s.cost, 0);
    const remaining = roll.d6 - currentCost;
    const nextSteps = getNextLegalSteps(activePiece, currentPath, pieces, remaining);

    for (const step of nextSteps) {
      map.set(step.cell, step);
    }
    return map;
  }, [isChopperActive, activePiece, roll, phase, currentPath, pieces]);

  // Compute all reachable final destinations for exact d6
  const reachableDestinations = useMemo(() => {
    if (!isChopperActive || !activePiece || !roll || phase !== 'moving') return new Set<number>();
    return getReachableDestinations(activePiece, pieces, roll.d6);
  }, [isChopperActive, activePiece, roll, phase, pieces]);

  // Generate etched acrylic grid texture
  const gridTexture = useMemo(() => {
    if (typeof document === 'undefined') return null;
    const canvas = document.createElement('canvas');
    canvas.width = 1024;
    canvas.height = 1024;
    const ctx = canvas.getContext('2d');
    if (!ctx) return null;

    ctx.clearRect(0, 0, 1024, 1024);

    const cellSize = 1024 / BOARD_SIZE;

    ctx.strokeStyle = 'rgba(120, 220, 255, 0.45)';
    ctx.lineWidth = 2;

    for (let i = 0; i <= BOARD_SIZE; i++) {
      const pos = i * cellSize;
      ctx.beginPath();
      ctx.moveTo(pos, 0);
      ctx.lineTo(pos, 1024);
      ctx.stroke();

      ctx.beginPath();
      ctx.moveTo(0, pos);
      ctx.lineTo(1024, pos);
      ctx.stroke();
    }

    ctx.strokeStyle = 'rgba(120, 220, 255, 0.25)';
    ctx.lineWidth = 1;
    for (let r = 0; r < BOARD_SIZE; r++) {
      for (let c = 0; c < BOARD_SIZE; c++) {
        const cx = c * cellSize + cellSize / 2;
        const cy = r * cellSize + cellSize / 2;
        ctx.beginPath();
        ctx.moveTo(cx - 4, cy);
        ctx.lineTo(cx + 4, cy);
        ctx.moveTo(cx, cy - 4);
        ctx.lineTo(cx, cy + 4);
        ctx.stroke();
      }
    }

    const texture = new THREE.CanvasTexture(canvas);
    return texture;
  }, []);

  const handleCellClick = (cell: number) => {
    // 1. If this sky cell has a friendly chopper, select it (auto-rolls if needed!)
    const friendlyChopper = getPieceAtCell(pieces, cell, 'sky');
    if (friendlyChopper && friendlyChopper.side === turn) {
      selectPiece(friendlyChopper.id);
      return;
    }

    if (!isChopperActive || !activePiece || !roll) return;

    // 2. Direct Destination Auto-Pathing:
    // When the user clicks ANY glowing reachable destination, immediately begin realistic flight!
    if (reachableDestinations.has(cell)) {
      selectDestinationCell(cell);
      return;
    }

    // 3. Step-by-Step Pathing:
    const step = legalNextStepsMap.get(cell);
    if (step) {
      addPathStep(step);
      return;
    }
  };

  return (
    <group ref={groupRef} position={[0, 1.6, 0]}>
      {/* Acrylic sheet */}
      <mesh rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[12, 12]} />
        <meshPhysicalMaterial
          color="#aae5ff"
          transparent
          opacity={0.16}
          roughness={0.1}
          metalness={0.05}
          transmission={0.4}
          ior={1.4}
        />
      </mesh>

      {/* Etched grid overlay on acrylic */}
      {gridTexture && (
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.005, 0]}>
          <planeGeometry args={[12, 12]} />
          <meshBasicMaterial
            map={gridTexture}
            transparent
            opacity={0.7}
            blending={THREE.AdditiveBlending}
          />
        </mesh>
      )}

      {/* 4 Corner Support Risers */}
      {[
        [-5.9, -5.9],
        [-5.9, 5.9],
        [5.9, -5.9],
        [5.9, 5.9],
      ].map(([rx, rz], idx) => (
        <mesh key={`riser-${idx}`} position={[rx, -0.8, rz]}>
          <cylinderGeometry args={[0.08, 0.08, 1.6, 8]} />
          <meshStandardMaterial
            color="#99bbcc"
            metalness={0.3}
            roughness={0.2}
            transparent
            opacity={0.65}
          />
        </mesh>
      ))}

      {/* Interactive Chopper click planes on Sky grid */}
      {Array.from({ length: TOTAL_CELLS }, (_, i) => i + 1).map((cell) => {
        const [x, , z] = cellToWorldPosition(cell, 'sky');
        const step = legalNextStepsMap.get(cell);
        const isLegalStep = !!step;
        const isJump = step?.isJump;
        const isTargetDestination = reachableDestinations.has(cell);

        return (
          <group key={`sky-cell-${cell}`} position={[x, 0.015, z]}>
            <mesh
              rotation={[-Math.PI / 2, 0, 0]}
              onClick={(e) => {
                e.stopPropagation();
                handleCellClick(cell);
              }}
            >
              <planeGeometry args={[0.96, 0.96]} />
              <meshBasicMaterial
                color={
                  isJump
                    ? '#ff3b30'
                    : isTargetDestination
                    ? '#ffd67a'
                    : isLegalStep
                    ? '#34c759'
                    : '#ffffff'
                }
                transparent
                opacity={isJump ? 0.6 : isTargetDestination ? 0.45 : isLegalStep ? 0.35 : 0.0001}
              />
            </mesh>

            {/* Target reticle on valid destinations */}
            {isTargetDestination && (
              <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.005, 0]}>
                <ringGeometry args={[0.34, 0.42, 24]} />
                <meshBasicMaterial color="#ffd67a" side={THREE.DoubleSide} />
              </mesh>
            )}
          </group>
        );
      })}
    </group>
  );
}
