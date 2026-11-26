'use client';

import React, { useRef, useState } from 'react';
import * as THREE from 'three';
import { useFrame } from '@react-three/fiber';
import { useGameStore } from '../../store/gameStore';
import { Piece } from '../../game/types';
import { cellToWorldPosition } from '../../game/terrain';

/* =========================================================================
   REALISTIC MILITARY CHOPPER MINIATURE (Bell Gunship / Attack Helicopter)
   ========================================================================= */
function RealisticChopper({
  piece,
  isSelected,
  isMoving,
  isJumpAttacking,
  onClick,
}: {
  piece: Piece;
  isSelected: boolean;
  isMoving: boolean;
  isJumpAttacking?: boolean;
  onClick: (e: { stopPropagation?: () => void }) => void;
}) {
  const mainRotorRef = useRef<THREE.Group>(null);
  const tailRotorRef = useRef<THREE.Group>(null);
  const hoverGroupRef = useRef<THREE.Group>(null);
  const [hovered, setHovered] = useState(false);

  const isTan = piece.side === 'tan';
  const camoBody = isTan ? '#c49a45' : '#3d4d29';
  const darkTrim = isTan ? '#8f6e2b' : '#263119';
  const metalColor = '#1f2421';
  const glassColor = '#16222f';

  useFrame((state, delta) => {
    // Rotor speeds: extreme high-speed spin when flying!
    const rotorMultiplier = isMoving ? 3.5 : 1.0;
    if (mainRotorRef.current) {
      mainRotorRef.current.rotation.y += delta * 24 * rotorMultiplier;
    }
    if (tailRotorRef.current) {
      tailRotorRef.current.rotation.x += delta * 28 * rotorMultiplier;
    }

    // Subtle atmospheric hover bobbing when stationary
    if (hoverGroupRef.current && !isMoving) {
      const t = state.clock.getElapsedTime() * 2 + (piece.cell % 5);
      hoverGroupRef.current.position.y = Math.sin(t) * 0.035;
      hoverGroupRef.current.rotation.z = Math.sin(t * 0.8) * 0.02;
      hoverGroupRef.current.rotation.x = Math.cos(t * 0.7) * 0.02;
    } else if (hoverGroupRef.current && isMoving) {
      // High-frequency turbine vibration
      const vt = state.clock.getElapsedTime() * 45;
      hoverGroupRef.current.position.y = Math.sin(vt) * 0.008;
    }
  });

  return (
    <group
      onClick={onClick}
      onPointerOver={(e) => {
        e.stopPropagation();
        setHovered(true);
      }}
      onPointerOut={() => setHovered(false)}
    >
      <group ref={hoverGroupRef}>
        {/* Main Fuselage */}
        <mesh position={[0, 0.22, 0.05]} castShadow>
          <boxGeometry args={[0.38, 0.28, 0.85]} />
          <meshStandardMaterial color={camoBody} roughness={0.4} metalness={0.25} />
        </mesh>

        {/* Tapered Cockpit Nose */}
        <mesh position={[0, 0.17, 0.4]} rotation={[-0.35, 0, 0]} castShadow>
          <boxGeometry args={[0.34, 0.22, 0.42]} />
          <meshStandardMaterial color={camoBody} roughness={0.4} metalness={0.25} />
        </mesh>

        {/* Tinted Canopy Windshield */}
        <mesh position={[0, 0.26, 0.24]} rotation={[-0.3, 0, 0]}>
          <boxGeometry args={[0.32, 0.18, 0.45]} />
          <meshPhysicalMaterial
            color={glassColor}
            roughness={0.05}
            metalness={0.9}
            transparent
            opacity={0.88}
            reflectivity={0.9}
          />
        </mesh>

        {/* Top Turbine Housing */}
        <mesh position={[0, 0.38, -0.05]} castShadow>
          <boxGeometry args={[0.26, 0.12, 0.55]} />
          <meshStandardMaterial color={darkTrim} roughness={0.5} metalness={0.3} />
        </mesh>

        {/* Twin Jet Air Intakes */}
        {[-0.14, 0.14].map((ix, idx) => (
          <mesh key={`intake-${idx}`} position={[ix, 0.4, 0.18]} rotation={[0, 0, 0]}>
            <cylinderGeometry args={[0.045, 0.045, 0.12, 12]} />
            <meshStandardMaterial color="#0a0a0a" metalness={0.8} />
          </mesh>
        ))}

        {/* Twin Jet Exhaust Ports */}
        {[-0.09, 0.09].map((ex, idx) => (
          <mesh key={`exhaust-${idx}`} position={[ex, 0.37, -0.28]} rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[0.04, 0.04, 0.1, 12]} />
            <meshStandardMaterial color="#111" metalness={0.9} roughness={0.3} />
          </mesh>
        ))}

        {/* Stub Wings */}
        <mesh position={[0, 0.18, 0.08]}>
          <boxGeometry args={[0.76, 0.04, 0.16]} />
          <meshStandardMaterial color={darkTrim} roughness={0.5} />
        </mesh>

        {/* Underwing Rocket Pods */}
        {[-0.32, 0.32].map((wx, idx) => (
          <group key={`pod-${idx}`} position={[wx, 0.13, 0.08]}>
            <mesh rotation={[Math.PI / 2, 0, 0]}>
              <cylinderGeometry args={[0.055, 0.055, 0.28, 12]} />
              <meshStandardMaterial color="#2d332d" metalness={0.6} />
            </mesh>
            <mesh position={[0, 0, 0.14]}>
              <coneGeometry args={[0.055, 0.08, 12]} />
              <meshStandardMaterial color="#d4d4d4" metalness={0.4} />
            </mesh>
          </group>
        ))}

        {/* Chin Minigun / FLIR Turret Ball */}
        <mesh position={[0, 0.08, 0.44]}>
          <sphereGeometry args={[0.065, 12, 12]} />
          <meshStandardMaterial color="#111" metalness={0.9} />
        </mesh>

        {/* Tapered Tail Boom */}
        <mesh position={[0, 0.25, -0.55]}>
          <boxGeometry args={[0.13, 0.14, 0.75]} />
          <meshStandardMaterial color={camoBody} roughness={0.4} />
        </mesh>

        {/* Tail Horizontal Stabilizer Fins */}
        <mesh position={[0, 0.28, -0.76]}>
          <boxGeometry args={[0.48, 0.03, 0.1]} />
          <meshStandardMaterial color={darkTrim} roughness={0.5} />
        </mesh>

        {/* Swept Vertical Tail Fin */}
        <mesh position={[0, 0.38, -0.84]} rotation={[-0.3, 0, 0]}>
          <boxGeometry args={[0.04, 0.26, 0.2]} />
          <meshStandardMaterial color={camoBody} roughness={0.4} />
        </mesh>

        {/* Spinning Tail Rotor Assembly */}
        <group ref={tailRotorRef} position={[0.04, 0.46, -0.88]}>
          <mesh>
            <cylinderGeometry args={[0.015, 0.015, 0.05, 8]} />
            <meshStandardMaterial color="#111" />
          </mesh>
          <mesh rotation={[0, 0, 0]}>
            <boxGeometry args={[0.015, 0.28, 0.03]} />
            <meshStandardMaterial color="#d4d4d4" metalness={0.5} />
          </mesh>
        </group>

        {/* Main Rotor Mast */}
        <mesh position={[0, 0.47, 0.02]}>
          <cylinderGeometry args={[0.025, 0.025, 0.18, 12]} />
          <meshStandardMaterial color="#111" metalness={0.9} />
        </mesh>

        {/* Main Rotor Hub & 4 Blades */}
        <group ref={mainRotorRef} position={[0, 0.55, 0.02]}>
          <mesh>
            <cylinderGeometry args={[0.07, 0.07, 0.03, 12]} />
            <meshStandardMaterial color="#222" metalness={0.9} />
          </mesh>
          <mesh>
            <boxGeometry args={[1.5, 0.015, 0.065]} />
            <meshStandardMaterial color="#1a1a1a" roughness={0.3} metalness={0.4} />
          </mesh>
          <mesh rotation={[0, Math.PI / 2, 0]}>
            <boxGeometry args={[1.5, 0.015, 0.065]} />
            <meshStandardMaterial color="#1a1a1a" roughness={0.3} metalness={0.4} />
          </mesh>
        </group>

        {/* High-Speed Spinning Rotor Blur Disc (active when flying) */}
        {isMoving && (
          <mesh position={[0, 0.55, 0.02]} rotation={[-Math.PI / 2, 0, 0]}>
            <ringGeometry args={[0.1, 0.75, 32]} />
            <meshBasicMaterial
              color="#222222"
              transparent
              opacity={0.35}
              side={THREE.DoubleSide}
            />
          </mesh>
        )}

        {/* Tubular Landing Skids */}
        {[-0.18, 0.18].map((sx, idx) => (
          <group key={`skid-${idx}`} position={[sx, 0, 0.06]}>
            <mesh rotation={[Math.PI / 2, 0, 0]}>
              <cylinderGeometry args={[0.018, 0.018, 0.65, 8]} />
              <meshStandardMaterial color={metalColor} metalness={0.8} roughness={0.3} />
            </mesh>
            <mesh position={[0, 0.03, 0.32]} rotation={[Math.PI / 4, 0, 0]}>
              <cylinderGeometry args={[0.018, 0.018, 0.12, 8]} />
              <meshStandardMaterial color={metalColor} metalness={0.8} />
            </mesh>
            <mesh position={[0, 0.08, 0.16]}>
              <boxGeometry args={[0.018, 0.16, 0.025]} />
              <meshStandardMaterial color={metalColor} metalness={0.8} />
            </mesh>
            <mesh position={[0, 0.08, -0.16]}>
              <boxGeometry args={[0.018, 0.16, 0.025]} />
              <meshStandardMaterial color={metalColor} metalness={0.8} />
            </mesh>
          </group>
        ))}

        {/* Red & Green Wingtip Navigation Lights */}
        <mesh position={[-0.32, 0.19, 0.08]}>
          <sphereGeometry args={[0.02, 6, 6]} />
          <meshBasicMaterial color="#ff2222" />
        </mesh>
        <mesh position={[0.32, 0.19, 0.08]}>
          <sphereGeometry args={[0.02, 6, 6]} />
          <meshBasicMaterial color="#22ff22" />
        </mesh>

        {/* Jump Attack Rocket Launch Flash */}
        {isJumpAttacking && (
          <group position={[0, 0.1, 0.2]}>
            <pointLight color="#ff8800" intensity={4} distance={3} />
            <mesh>
              <sphereGeometry args={[0.18, 8, 8]} />
              <meshBasicMaterial color="#ffcc33" />
            </mesh>
          </group>
        )}
      </group>

      {/* Pulsing Downwash Wind Ring beneath the Chopper */}
      <mesh position={[0, -0.05, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[0.45, 0.52, 24]} />
        <meshBasicMaterial
          color={isTan ? '#ffd67a' : '#a4c981'}
          transparent
          opacity={isMoving ? 0.45 : 0.2}
          side={THREE.DoubleSide}
        />
      </mesh>

      {/* Holographic Selection Reticle & Floating Beacon */}
      {(isSelected || hovered) && (
        <group position={[0, 0.02, 0]}>
          <mesh rotation={[-Math.PI / 2, 0, 0]}>
            <ringGeometry args={[0.55, 0.64, 36]} />
            <meshBasicMaterial
              color={isSelected ? '#ffd67a' : '#34c759'}
              side={THREE.DoubleSide}
              transparent
              opacity={0.85}
            />
          </mesh>
          {isSelected && (
            <mesh position={[0, 0.85, 0]} rotation={[Math.PI, 0, 0]}>
              <coneGeometry args={[0.1, 0.22, 6]} />
              <meshBasicMaterial color="#ffd67a" />
            </mesh>
          )}
        </group>
      )}
    </group>
  );
}

/* =========================================================================
   REALISTIC MILITARY JEEP MINIATURE (Tactical 4x4 Recon with Quad AA Gun)
   ========================================================================= */
function RealisticJeep({
  piece,
  isSelected,
  isMoving,
  wheelSpinAngle,
  steerAngle,
  onClick,
}: {
  piece: Piece;
  isSelected: boolean;
  isMoving: boolean;
  wheelSpinAngle: number;
  steerAngle: number;
  onClick: (e: { stopPropagation?: () => void }) => void;
}) {
  const [hovered, setHovered] = useState(false);

  const isTan = piece.side === 'tan';
  const camoBody = isTan ? '#bfa058' : '#455931';
  const darkTrim = isTan ? '#8f7437' : '#2d3b20';
  const wheelRubber = '#141715';
  const metalGun = '#1c221e';

  return (
    <group
      onClick={onClick}
      onPointerOver={(e) => {
        e.stopPropagation();
        setHovered(true);
      }}
      onPointerOut={() => setHovered(false)}
    >
      {/* Front Heavy Steel Bumper */}
      <mesh position={[0, 0.1, 0.35]} castShadow>
        <boxGeometry args={[0.48, 0.08, 0.07]} />
        <meshStandardMaterial color="#1a1a1a" roughness={0.8} />
      </mesh>

      {/* Lower Chassis */}
      <mesh position={[0, 0.16, 0]} castShadow>
        <boxGeometry args={[0.44, 0.12, 0.68]} />
        <meshStandardMaterial color={camoBody} roughness={0.5} metalness={0.2} />
      </mesh>

      {/* Sloped Engine Hood & Front Fenders */}
      <mesh position={[0, 0.24, 0.16]} castShadow>
        <boxGeometry args={[0.42, 0.08, 0.34]} />
        <meshStandardMaterial color={camoBody} roughness={0.5} metalness={0.2} />
      </mesh>

      {/* Vertical 7-Slot Front Grille */}
      <mesh position={[0, 0.23, 0.32]}>
        <boxGeometry args={[0.34, 0.09, 0.02]} />
        <meshStandardMaterial color={darkTrim} roughness={0.9} />
      </mesh>

      {/* Twin Round Headlights */}
      {[-0.14, 0.14].map((hx, idx) => (
        <mesh key={`headlight-${idx}`} position={[hx, 0.24, 0.325]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.032, 0.032, 0.02, 12]} />
          <meshStandardMaterial color="#fffbe6" roughness={0.1} metalness={0.8} />
        </mesh>
      ))}

      {/* Fold-Down Windshield Frame */}
      <group position={[0, 0.33, 0.02]} rotation={[-0.22, 0, 0]}>
        <mesh>
          <boxGeometry args={[0.42, 0.14, 0.03]} />
          <meshStandardMaterial color={darkTrim} roughness={0.8} />
        </mesh>
        {[-0.1, 0.1].map((gx, idx) => (
          <mesh key={`pane-${idx}`} position={[gx, 0, 0.005]}>
            <planeGeometry args={[0.16, 0.1]} />
            <meshPhysicalMaterial
              color="#2a3b47"
              roughness={0.1}
              metalness={0.85}
              transparent
              opacity={0.8}
            />
          </mesh>
        ))}
      </group>

      {/* Steering Wheel */}
      <mesh position={[-0.09, 0.3, -0.04]} rotation={[0.6, 0, 0]}>
        <torusGeometry args={[0.035, 0.008, 6, 12]} />
        <meshStandardMaterial color="#111" />
      </mesh>

      {/* Dual Bucket Seats */}
      {[-0.09, 0.09].map((sx, idx) => (
        <group key={`seat-${idx}`} position={[sx, 0.23, -0.08]}>
          <mesh position={[0, -0.04, 0]}>
            <boxGeometry args={[0.12, 0.04, 0.12]} />
            <meshStandardMaterial color="#222" roughness={0.9} />
          </mesh>
          <mesh position={[0, 0.04, -0.05]}>
            <boxGeometry args={[0.12, 0.12, 0.03]} />
            <meshStandardMaterial color="#222" roughness={0.9} />
          </mesh>
        </group>
      ))}

      {/* Tubular Steel Overhead Roll Cage */}
      <group position={[0, 0.38, -0.1]}>
        <mesh>
          <boxGeometry args={[0.42, 0.025, 0.28]} />
          <meshStandardMaterial color="#111" metalness={0.8} />
        </mesh>
        {[-0.19, 0.19].map((px, idx) => (
          <mesh key={`pillar-${idx}`} position={[px, -0.08, 0]}>
            <cylinderGeometry args={[0.015, 0.015, 0.18, 8]} />
            <meshStandardMaterial color="#111" metalness={0.8} />
          </mesh>
        ))}
        {[-0.19, 0.19].map((bx, idx) => (
          <mesh key={`brace-${idx}`} position={[bx, -0.08, -0.1]} rotation={[-0.6, 0, 0]}>
            <cylinderGeometry args={[0.015, 0.015, 0.16, 8]} />
            <meshStandardMaterial color="#111" metalness={0.8} />
          </mesh>
        ))}
      </group>

      {/* Rear Bed Quad Anti-Aircraft (AA) Gun Turret */}
      <group position={[0, 0.26, -0.22]}>
        <mesh position={[0, 0, 0]}>
          <cylinderGeometry args={[0.08, 0.09, 0.06, 12]} />
          <meshStandardMaterial color={metalGun} metalness={0.85} roughness={0.3} />
        </mesh>
        <mesh position={[0, 0.07, 0]}>
          <boxGeometry args={[0.12, 0.08, 0.12]} />
          <meshStandardMaterial color={metalGun} metalness={0.85} />
        </mesh>
        {/* Quad 45-degree Angled Gun Barrels */}
        <group position={[0, 0.08, 0]} rotation={[0.45, 0, 0]}>
          {[
            [-0.04, 0.03],
            [0.04, 0.03],
            [-0.04, -0.03],
            [0.04, -0.03],
          ].map(([gx, gy], idx) => (
            <group key={`barrel-${idx}`} position={[gx, gy, 0.12]}>
              <mesh>
                <cylinderGeometry args={[0.012, 0.012, 0.26, 8]} />
                <meshStandardMaterial color="#0c0e0d" metalness={0.95} roughness={0.2} />
              </mesh>
              <mesh position={[0, 0.17, 0]}>
                <cylinderGeometry args={[0.018, 0.018, 0.04, 8]} />
                <meshStandardMaterial color="#111" metalness={0.9} />
              </mesh>
            </group>
          ))}
          {/* Twin Ammo Drum Canisters */}
          {[-0.08, 0.08].map((ax, idx) => (
            <mesh key={`ammo-${idx}`} position={[ax, 0.07, 0]} rotation={[0, 0, Math.PI / 2]}>
              <cylinderGeometry args={[0.05, 0.05, 0.04, 12]} />
              <meshStandardMaterial color="#303b2e" roughness={0.6} />
            </mesh>
          ))}
        </group>
      </group>

      {/* Tailgate Spare Tire */}
      <mesh position={[0, 0.22, -0.36]} rotation={[0, 0, 0]}>
        <cylinderGeometry args={[0.09, 0.09, 0.05, 12]} />
        <meshStandardMaterial color={wheelRubber} roughness={0.9} />
      </mesh>

      {/* Tactical Red Jerry Fuel Can */}
      <mesh position={[0.18, 0.22, -0.28]} rotation={[0, 0.2, 0]}>
        <boxGeometry args={[0.06, 0.1, 0.08]} />
        <meshStandardMaterial color="#a83232" roughness={0.5} />
      </mesh>

      {/* 4 Off-Road Knobby Wheels with realistic forward spin & front steering */}
      {[
        [-0.23, 0.1, 0.22, true],   // Front Left
        [0.23, 0.1, 0.22, true],    // Front Right
        [-0.23, 0.1, -0.22, false], // Rear Left
        [0.23, 0.1, -0.22, false],  // Rear Right
      ].map(([wx, wy, wz, isFront], idx) => {
        const xPos = Number(wx);
        const yPos = Number(wy);
        const zPos = Number(wz);
        const front = Boolean(isFront);

        return (
          <group
            key={`wheel-${idx}`}
            position={[xPos, yPos, zPos]}
            rotation={[0, front ? steerAngle : 0, 0]}
          >
            <group rotation={[wheelSpinAngle, 0, 0]}>
              <mesh rotation={[0, 0, Math.PI / 2]}>
                <cylinderGeometry args={[0.1, 0.1, 0.075, 16]} />
                <meshStandardMaterial color={wheelRubber} roughness={0.95} />
              </mesh>
              <mesh rotation={[0, 0, Math.PI / 2]}>
                <cylinderGeometry args={[0.06, 0.06, 0.08, 8]} />
                <meshStandardMaterial color="#2b332b" metalness={0.7} roughness={0.4} />
              </mesh>
              <mesh position={[xPos > 0 ? 0.042 : -0.042, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
                <cylinderGeometry args={[0.02, 0.02, 0.02, 6]} />
                <meshStandardMaterial color="#111" metalness={0.9} />
              </mesh>
            </group>
          </group>
        );
      })}

      {/* Trailing off-road dust puffs while driving */}
      {isMoving && (
        <group position={[0, 0.04, -0.35]}>
          <mesh>
            <sphereGeometry args={[0.09, 6, 6]} />
            <meshBasicMaterial color="#948467" transparent opacity={0.35} />
          </mesh>
        </group>
      )}

      {/* Holographic Selection Reticle & Floating Beacon */}
      {(isSelected || hovered) && (
        <group position={[0, 0.02, 0]}>
          <mesh rotation={[-Math.PI / 2, 0, 0]}>
            <ringGeometry args={[0.48, 0.56, 36]} />
            <meshBasicMaterial
              color={isSelected ? '#ffd67a' : '#34c759'}
              side={THREE.DoubleSide}
              transparent
              opacity={0.85}
            />
          </mesh>
          {isSelected && (
            <mesh position={[0, 0.72, 0]} rotation={[Math.PI, 0, 0]}>
              <coneGeometry args={[0.09, 0.2, 6]} />
              <meshBasicMaterial color="#ffd67a" />
            </mesh>
          )}
        </group>
      )}
    </group>
  );
}

/* =========================================================================
   INDIVIDUAL PIECE ITEM WITH WAYPOINT KINEMATICS & ANIMATION
   ========================================================================= */
function PieceItem({ piece }: { piece: Piece }) {
  const groupRef = useRef<THREE.Group>(null);
  const {
    activePieceId,
    selectPiece,
    peelSky,
    reducedMotion,
    turn,
    
    movingAnimation,
    completeMoveAnimation,
  } = useGameStore();

  const isSelected = activePieceId === piece.id;
  const isSky = piece.type === 'chopper';
  const skyLift = peelSky ? 1.2 : 0;

  // Wheel animation states for jeeps
  const [wheelSpin, setWheelSpin] = useState(0);
  const [steerAngle, setSteerAngle] = useState(0);
  const [isJumpAttacking, setIsJumpAttacking] = useState(false);

  // Default target world coordinate when stationary
  const [targetX, targetY, targetZ] = cellToWorldPosition(
    piece.cell,
    isSky ? 'sky' : 'ground',
    skyLift
  );

  const isAnimating = movingAnimation?.pieceId === piece.id;

  useFrame((_, delta) => {
    if (!groupRef.current) return;

    if (isAnimating && movingAnimation) {
      const elapsed = Date.now() - movingAnimation.startTime;
      const progress = Math.min(1, Math.max(0, elapsed / movingAnimation.totalDurationMs));

      if (progress >= 1) {
        completeMoveAnimation();
        return;
      }

      // Build 3D waypoints: start cell + each path step
      const cells = [movingAnimation.startCell, ...movingAnimation.path.map((s) => s.cell)];
      const numSegments = cells.length - 1;
      const segFloat = progress * numSegments;
      const segIdx = Math.min(numSegments - 1, Math.floor(segFloat));
      const u = segFloat - segIdx;
      const smoothU = THREE.MathUtils.smoothstep(u, 0, 1);

      const cellA = cells[segIdx];
      const cellB = cells[segIdx + 1];
      const posA = cellToWorldPosition(cellA, isSky ? 'sky' : 'ground', skyLift);
      const posB = cellToWorldPosition(cellB, isSky ? 'sky' : 'ground', skyLift);

      // Interpolate horizontal position
      const curX = THREE.MathUtils.lerp(posA[0], posB[0], smoothU);
      const curZ = THREE.MathUtils.lerp(posA[2], posB[2], smoothU);

      // Compute heading yaw angle
      const dx = posB[0] - posA[0];
      const dz = posB[2] - posA[2];
      const targetYaw = Math.atan2(dx, dz);

      // Smoothly orient heading
      groupRef.current.rotation.y = THREE.MathUtils.lerp(
        groupRef.current.rotation.y,
        targetYaw,
        delta * 14
      );

      if (isSky) {
        // --- CHOPPER DYNAMICS ---
        // Altitude cruise lift
        const climb = Math.sin(progress * Math.PI) * 0.45;
        const currentStep = movingAnimation.path[segIdx];
        const jumpLift = currentStep?.isJump ? Math.sin(u * Math.PI) * 0.4 : 0;
        const curY = posA[1] + climb + jumpLift;

        groupRef.current.position.set(curX, curY, curZ);

        // Forward pitch (nose-down during forward acceleration, flare up when braking)
        const forwardPitch = progress > 0.88
          ? 0.12 * Math.sin(((progress - 0.88) / 0.12) * Math.PI)
          : -0.28 * Math.sin(u * Math.PI);

        groupRef.current.rotation.x = forwardPitch;

        // Centrifugal banking into turns
        if (segIdx < numSegments - 1) {
          const nextCell = cells[segIdx + 2];
          const nextPos = cellToWorldPosition(nextCell, 'sky', skyLift);
          const nextDx = nextPos[0] - posB[0];
          const turnDiff = nextDx - dx;
          const bankRoll = THREE.MathUtils.clamp(turnDiff * -0.3, -0.38, 0.38);
          groupRef.current.rotation.z = THREE.MathUtils.lerp(groupRef.current.rotation.z, bankRoll, delta * 8);
        } else {
          groupRef.current.rotation.z = THREE.MathUtils.lerp(groupRef.current.rotation.z, 0, delta * 10);
        }

        // Jump attack overflight rocket burst
        if (currentStep?.isJump && u > 0.4 && u < 0.7) {
          setIsJumpAttacking(true);
        } else {
          setIsJumpAttacking(false);
        }
      } else {
        // --- JEEP DYNAMICS ---
        // Suspension rumble & off-road bounce
        const suspensionY = Math.sin(progress * numSegments * Math.PI * 4) * 0.025;
        groupRef.current.position.set(curX, posA[1] + suspensionY, curZ);

        // Suspension pitch
        const pitch = progress > 0.9 ? 0.06 : Math.cos(progress * numSegments * Math.PI * 4) * 0.02;
        groupRef.current.rotation.x = pitch;
        groupRef.current.rotation.z = 0;

        // Wheel spin
        setWheelSpin((prev) => prev + delta * 24);

        // Front wheel steering
        if (segIdx < numSegments - 1) {
          const nextCell = cells[segIdx + 2];
          const nextPos = cellToWorldPosition(nextCell, 'ground');
          const nextDx = nextPos[0] - posB[0];
          setSteerAngle(THREE.MathUtils.clamp((nextDx - dx) * 0.45, -0.45, 0.45));
        } else {
          setSteerAngle(0);
        }
      }
    } else {
      // Stationary smoothly resting at assigned cell
      if (reducedMotion) {
        groupRef.current.position.set(targetX, targetY, targetZ);
        groupRef.current.rotation.set(0, piece.side === 'tan' ? 0 : Math.PI, 0);
      } else {
        groupRef.current.position.x = THREE.MathUtils.lerp(groupRef.current.position.x, targetX, delta * 12);
        groupRef.current.position.y = THREE.MathUtils.lerp(groupRef.current.position.y, targetY, delta * 12);
        groupRef.current.position.z = THREE.MathUtils.lerp(groupRef.current.position.z, targetZ, delta * 12);
        groupRef.current.rotation.x = THREE.MathUtils.lerp(groupRef.current.rotation.x, 0, delta * 8);
        groupRef.current.rotation.z = THREE.MathUtils.lerp(groupRef.current.rotation.z, 0, delta * 8);
        const defaultYaw = piece.side === 'tan' ? 0 : Math.PI;
        groupRef.current.rotation.y = THREE.MathUtils.lerp(groupRef.current.rotation.y, defaultYaw, delta * 6);
      }
      setIsJumpAttacking(false);
    }
  });

  if (piece.destroyed) {
    return null;
  }

  const handleClick = (e?: { stopPropagation?: () => void }) => {
    e?.stopPropagation?.();
    // Allow clicking friendly units at any time (auto-rolls dice or switches active piece)
    if (piece.side === turn) {
      selectPiece(piece.id);
    }
  };

  return (
    <group ref={groupRef} position={[targetX, targetY, targetZ]}>
      {piece.type === 'chopper' ? (
        <RealisticChopper
          piece={piece}
          isSelected={isSelected}
          isMoving={isAnimating}
          isJumpAttacking={isJumpAttacking}
          onClick={handleClick}
        />
      ) : (
        <RealisticJeep
          piece={piece}
          isSelected={isSelected}
          isMoving={isAnimating}
          wheelSpinAngle={wheelSpin}
          steerAngle={steerAngle}
          onClick={handleClick}
        />
      )}
    </group>
  );
}

export function Pieces3D() {
  const { pieces } = useGameStore();

  return (
    <group>
      {pieces.map((piece) => (
        <PieceItem key={piece.id} piece={piece} />
      ))}
    </group>
  );
}
