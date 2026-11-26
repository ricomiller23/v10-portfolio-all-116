'use client';

import dynamic from 'next/dynamic';
import { TopRibbon } from '../components/ui/TopRibbon';
import { BottomRail } from '../components/ui/BottomRail';
import {
  HitStampModal,
  FreeJumpModal,
  ClaimModal,
  VictoryModal,
} from '../components/ui/Modals';

// Dynamic import for Three.js Canvas to prevent SSR hydration mismatch
const Scene = dynamic(
  () => import('../components/canvas/Scene').then((mod) => mod.Scene),
  { ssr: false }
);

export default function Home() {
  return (
    <main className="relative w-screen h-screen overflow-hidden bg-[#101311] flex flex-col justify-between">
      {/* 3D Battlefield Canvas */}
      <div className="absolute inset-0 z-0">
        <Scene />
      </div>

      {/* Top Match Command Ribbon */}
      <TopRibbon />

      {/* Tactical Status & Credits Overlay */}
      <div className="absolute bottom-16 right-3 z-10 pointer-events-none hidden md:block">
        <div className="text-[10px] text-[#6d7a71] font-mono bg-[#141715]/70 px-2 py-1 rounded border border-[#2b352e]">
          Chopper Strike, Milton Bradley, 1976 — an unofficial non-commercial tribute
        </div>
      </div>

      {/* Bottom Command Rail */}
      <BottomRail />

      {/* Interactive Modal Overlays */}
      <HitStampModal />
      <FreeJumpModal />
      <ClaimModal />
      <VictoryModal />
    </main>
  );
}
