'use client';

import React, { useRef, useEffect } from 'react';
import * as THREE from 'three';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import type { OrbitControls as OrbitControlsImpl } from 'three-stdlib';
import { useGameStore } from '../../store/gameStore';
import { GroundBoard } from './GroundBoard';
import { SkyGrid } from './SkyGrid';
import { Pieces3D } from './Pieces3D';
import { PathOverlay3D } from './PathOverlay3D';

function CameraPresetController({
  controlsRef,
}: {
  controlsRef: React.RefObject<OrbitControlsImpl | null>;
}) {
  const cameraPreset = useGameStore((state) => state.cameraPreset);
  const reducedMotion = useGameStore((state) => state.reducedMotion);

  // Target positions for each perspective
  const presetMap = useRef({
    briefing: new THREE.Vector3(0, 14, 15),
    tan_seat: new THREE.Vector3(0, 7.5, 14),
    olive_seat: new THREE.Vector3(0, 7.5, -14),
    satellite: new THREE.Vector3(0, 21, 0.01),
    profile: new THREE.Vector3(16, 5.5, 0),
  });

  const targetLookMap = useRef({
    briefing: new THREE.Vector3(0, 0, 0),
    tan_seat: new THREE.Vector3(0, 1, 0),
    olive_seat: new THREE.Vector3(0, 1, 0),
    satellite: new THREE.Vector3(0, 0, 0),
    profile: new THREE.Vector3(0, 1, 0),
  });

  const isTransitioningRef = useRef(false);
  const lastPresetRef = useRef(cameraPreset);

  useEffect(() => {
    if (cameraPreset !== lastPresetRef.current) {
      isTransitioningRef.current = true;
      lastPresetRef.current = cameraPreset;
    }
  }, [cameraPreset]);

  useFrame(({ camera, size }, delta) => {
    const isMobile = size.width < 768;

    if (isTransitioningRef.current) {
      const targetPos = presetMap.current[cameraPreset].clone();
      const targetLook = targetLookMap.current[cameraPreset].clone();

      if (isMobile) {
        // Adjust zoom for mobile phone portrait viewport
        if (cameraPreset === 'satellite') targetPos.y += 5;
        else if (cameraPreset === 'briefing') targetPos.y += 3;
      }

      if (reducedMotion) {
        camera.position.copy(targetPos);
        controlsRef.current?.target.copy(targetLook);
        isTransitioningRef.current = false;
      } else {
        camera.position.lerp(targetPos, delta * 5);
        if (controlsRef.current) {
          controlsRef.current.target.lerp(targetLook, delta * 5);
        }
        if (camera.position.distanceTo(targetPos) < 0.1) {
          isTransitioningRef.current = false;
        }
      }
    }
  });

  return null;
}

export function Scene() {
  const controlsRef = useRef<OrbitControlsImpl>(null);

  return (
    <div className="w-full h-full relative select-none cursor-grab active:cursor-grabbing">
      <Canvas
        camera={{ position: [0, 14, 15], fov: 45 }}
        shadows
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      >
        <color attach="background" args={['#101311']} />
        
        {/* Cinematic Tactical Lighting */}
        <ambientLight intensity={1.1} color="#dbe5d8" />
        <directionalLight
          position={[10, 22, 14]}
          intensity={1.6}
          castShadow
          shadow-mapSize={[1024, 1024]}
        />
        <directionalLight position={[-12, 14, -10]} intensity={0.6} color="#8cb4db" />
        <directionalLight position={[0, -5, 0]} intensity={0.2} color="#455448" />

        {/* Orbit Controls for Free 3D Dragging & Inspection */}
        <OrbitControls
          ref={controlsRef}
          makeDefault
          enableDamping
          dampingFactor={0.08}
          minDistance={6}
          maxDistance={32}
          maxPolarAngle={Math.PI / 2.05}
          target={[0, 0, 0]}
        />

        <CameraPresetController controlsRef={controlsRef} />

        <GroundBoard />
        <SkyGrid />
        <Pieces3D />
        <PathOverlay3D />
      </Canvas>
    </div>
  );
}
