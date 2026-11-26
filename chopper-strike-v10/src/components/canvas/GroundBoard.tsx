'use client';

import React, { useMemo } from 'react';
import * as THREE from 'three';
import { useGameStore } from '../../store/gameStore';
import {
  BOARD_SIZE,
  TOTAL_CELLS,
  coordToCell,
  getTerrainAtCell,
  cellToWorldPosition,
} from '../../game/terrain';
import {
  getNextLegalSteps,
  getReachableDestinations,
  getPieceAtCell,
} from '../../game/engine';

export function GroundBoard() {
  const {
    phase,
    turn,
    activePieceId,
    pieces,
    roll,
    currentPath,
    terrainMap,
    addPathStep,
    selectDestinationCell,
    selectPiece,
  } = useGameStore();

  const activePiece = pieces.find((p) => p.id === activePieceId);
  const isJeepActive = activePiece?.type === 'jeep';

  // Compute immediate legal next steps for jeep
  const legalNextCells = useMemo(() => {
    if (!isJeepActive || !activePiece || !roll || phase !== 'moving') return new Set<number>();
    const currentCost = currentPath.reduce((acc, s) => acc + s.cost, 0);
    const remaining = roll.d6 - currentCost;
    const nextSteps = getNextLegalSteps(activePiece, currentPath, pieces, remaining);
    return new Set(nextSteps.map((s) => s.cell));
  }, [isJeepActive, activePiece, roll, phase, currentPath, pieces]);

  // Compute all reachable final destinations for exact d6
  const reachableDestinations = useMemo(() => {
    if (!isJeepActive || !activePiece || !roll || phase !== 'moving') return new Set<number>();
    return getReachableDestinations(activePiece, pieces, roll.d6);
  }, [isJeepActive, activePiece, roll, phase, pieces]);

  // Collect all lake cells for 3D water rendering
  const lakeCells = useMemo(() => {
    const lakes: number[] = [];
    for (let c = 1; c <= TOTAL_CELLS; c++) {
      if (getTerrainAtCell(c, terrainMap) === 'lake') {
        lakes.push(c);
      }
    }
    return lakes;
  }, [terrainMap]);

  // Generate tactical terrain canvas texture with multi-lake layout
  const boardTexture = useMemo(() => {
    if (typeof document === 'undefined') return null;
    const canvas = document.createElement('canvas');
    canvas.width = 1024;
    canvas.height = 1024;
    const ctx = canvas.getContext('2d');
    if (!ctx) return null;

    ctx.fillStyle = '#1c1f1d';
    ctx.fillRect(0, 0, 1024, 1024);

    const cellSize = 1024 / BOARD_SIZE;

    for (let r = 1; r <= BOARD_SIZE; r++) {
      for (let c = 1; c <= BOARD_SIZE; c++) {
        const cell = coordToCell(r, c);
        const terrain = getTerrainAtCell(cell, terrainMap);
        const x = (c - 1) * cellSize;
        const y = (BOARD_SIZE - r) * cellSize;

        if (terrain === 'lake') {
          // Deep aquatic center with subtle gradient and tactical boundary
          ctx.fillStyle = '#143147';
          ctx.fillRect(x, y, cellSize, cellSize);

          // Shoreline wet sand perimeter
          ctx.strokeStyle = '#27577a';
          ctx.lineWidth = 3;
          ctx.strokeRect(x + 2, y + 2, cellSize - 4, cellSize - 4);

          // Inner water depth glint
          ctx.fillStyle = '#1b405c';
          ctx.fillRect(x + 6, y + 6, cellSize - 12, cellSize - 12);
        } else if (terrain === 'hill') {
          // Tactical topographic contours
          ctx.fillStyle = '#2b3323';
          ctx.fillRect(x, y, cellSize, cellSize);
          ctx.strokeStyle = '#435433';
          ctx.lineWidth = 2;
          ctx.strokeRect(x + 3, y + 3, cellSize - 6, cellSize - 6);
          ctx.fillStyle = '#343f2a';
          ctx.fillRect(x + 8, y + 8, cellSize - 16, cellSize - 16);
        } else {
          // Alternating military plain tiles
          ctx.fillStyle = (r + c) % 2 === 0 ? '#222724' : '#262c28';
          ctx.fillRect(x, y, cellSize, cellSize);
        }

        // Cell border grid
        ctx.strokeStyle = '#323c35';
        ctx.lineWidth = 1;
        ctx.strokeRect(x, y, cellSize, cellSize);

        // Tactical cell numbers
        ctx.fillStyle = terrain === 'lake' ? '#467294' : '#505f56';
        ctx.font = '13px monospace';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'top';
        ctx.fillText(`${cell}`, x + 5, y + 5);

        // Base territory labels
        if (r === 1) {
          ctx.fillStyle = '#9b7d38';
          ctx.font = 'bold 11px sans-serif';
          ctx.textAlign = 'center';
          ctx.fillText('TAN BASE', x + cellSize / 2, y + cellSize - 14);
        } else if (r === 12) {
          ctx.fillStyle = '#5f7344';
          ctx.font = 'bold 11px sans-serif';
          ctx.textAlign = 'center';
          ctx.fillText('OLIVE BASE', x + cellSize / 2, y + 18);
        }
      }
    }

    const texture = new THREE.CanvasTexture(canvas);
    texture.wrapS = THREE.ClampToEdgeWrapping;
    texture.wrapT = THREE.ClampToEdgeWrapping;
    return texture;
  }, [terrainMap]);

  const handleCellClick = (cell: number) => {
    // 1. If this cell has a friendly ground unit, select it (auto-rolls if needed!)
    const friendlyJeep = getPieceAtCell(pieces, cell, 'ground');
    if (friendlyJeep && friendlyJeep.side === turn) {
      selectPiece(friendlyJeep.id);
      return;
    }

    if (!isJeepActive || !activePiece || !roll) return;

    // 2. Direct Destination Auto-Pathing:
    // When the user clicks ANY glowing valid destination square, immediately begin realistic movement!
    if (reachableDestinations.has(cell)) {
      selectDestinationCell(cell);
      return;
    }

    // 3. Step-by-Step Pathing:
    if (legalNextCells.has(cell)) {
      addPathStep({ cell, cost: 1 });
      return;
    }
  };

  return (
    <group position={[0, 0, 0]}>
      {/* Main Ground Terrain Board */}
      <mesh
        rotation={[-Math.PI / 2, 0, 0]}
        position={[0, 0, 0]}
        receiveShadow
      >
        <planeGeometry args={[12, 12]} />
        {boardTexture ? (
          <meshStandardMaterial
            map={boardTexture}
            roughness={0.7}
            metalness={0.1}
          />
        ) : (
          <meshStandardMaterial color="#222724" />
        )}
      </mesh>

      {/* Board Beveled Wooden/Steel Tactical Frame */}
      <mesh position={[0, -0.25, 0]}>
        <boxGeometry args={[12.6, 0.45, 12.6]} />
        <meshStandardMaterial color="#141715" roughness={0.9} />
      </mesh>

      {/* 3D Realistic Glossy Water Surfaces for Lakes */}
      {lakeCells.map((cell) => {
        const [lx, , lz] = cellToWorldPosition(cell, 'ground');
        return (
          <group key={`lake-water-${cell}`} position={[lx, 0.008, lz]}>
            <mesh rotation={[-Math.PI / 2, 0, 0]}>
              <planeGeometry args={[0.96, 0.96]} />
              <meshStandardMaterial
                color="#1a4d6e"
                roughness={0.12}
                metalness={0.65}
                transparent
                opacity={0.88}
              />
            </mesh>
            {/* Shoreline wet foam rim */}
            <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.002, 0]}>
              <ringGeometry args={[0.42, 0.48, 16]} />
              <meshBasicMaterial color="#35789f" transparent opacity={0.35} />
            </mesh>
          </group>
        );
      })}

      {/* Interactive click & target indicators for ground cells */}
      {Array.from({ length: TOTAL_CELLS }, (_, i) => i + 1).map((cell) => {
        const [x, , z] = cellToWorldPosition(cell, 'ground');
        const isLegalStep = legalNextCells.has(cell);
        const isTargetDestination = reachableDestinations.has(cell);

        return (
          <group key={`cell-click-${cell}`} position={[x, 0.02, z]}>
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
                  isTargetDestination
                    ? '#ffd67a'
                    : isLegalStep
                    ? '#34c759'
                    : '#ffffff'
                }
                transparent
                opacity={isTargetDestination ? 0.45 : isLegalStep ? 0.35 : 0.0001}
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
