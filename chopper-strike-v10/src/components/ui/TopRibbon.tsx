'use client';

import React, { useState } from 'react';
import { useGameStore } from '../../store/gameStore';
import { CameraPreset } from '../../game/types';
import {
  Layers,
  Volume2,
  VolumeX,
  RotateCcw,
  Users,
  Bot,
  Camera,
  Waves,
} from 'lucide-react';

export function TopRibbon() {
  const {
    phase,
    turn,
    mode,
    setMode,
    pieces,
    peelSky,
    togglePeelSky,
    cameraPreset,
    setCameraPreset,
    soundEnabled,
    toggleSound,
    randomizeTerrain,
    restartGame,
  } = useGameStore();

  const [showCameraMenu, setShowCameraMenu] = useState(false);

  const tanChoppers = pieces.filter((p) => !p.destroyed && p.side === 'tan' && p.type === 'chopper').length;
  const tanJeeps = pieces.filter((p) => !p.destroyed && p.side === 'tan' && p.type === 'jeep').length;
  const oliveChoppers = pieces.filter((p) => !p.destroyed && p.side === 'olive' && p.type === 'chopper').length;
  const oliveJeeps = pieces.filter((p) => !p.destroyed && p.side === 'olive' && p.type === 'jeep').length;

  const presets: { id: CameraPreset; label: string }[] = [
    { id: 'briefing', label: '3/4 Briefing' },
    { id: 'tan_seat', label: 'Tan Commander' },
    { id: 'olive_seat', label: 'Olive Commander' },
    { id: 'satellite', label: 'Overhead 90°' },
    { id: 'profile', label: 'Side Profile' },
  ];

  return (
    <header className="absolute top-0 left-0 right-0 z-20 h-14 bg-[#141715]/95 backdrop-blur-md border-b border-[#303833] flex items-center justify-between px-3 md:px-6 text-sm text-[#e0e8e2]">
      {/* Left: Tan Force Status */}
      <div className="flex items-center gap-3">
        <div
          className={`flex items-center gap-2 px-2.5 py-1 rounded border ${
            turn === 'tan' && phase !== 'game_over'
              ? 'bg-[#c29b46]/20 border-[#c29b46] text-[#ffd67a]'
              : 'border-transparent text-[#99a69d]'
          }`}
        >
          <span className="w-2.5 h-2.5 rounded-full bg-[#c29b46]" />
          <span className="font-bold tracking-wide uppercase text-xs">Tan Force</span>
          <span className="text-xs font-mono ml-1">
            🚁 {tanChoppers} | 🚙 {tanJeeps}
          </span>
        </div>
      </div>

      {/* Center: Title & Mode Toggle */}
      <div className="hidden sm:flex items-center gap-2">
        <h1 className="font-black tracking-widest text-xs md:text-sm uppercase text-[#c5d1c8]">
          CHOPPER STRIKE <span className="text-[#c29b46] font-normal text-xs">SKY GRID</span>
        </h1>
        <div className="flex items-center border border-[#353f38] rounded overflow-hidden text-xs">
          <button
            onClick={() => setMode('vs_ai')}
            className={`px-2 py-0.5 flex items-center gap-1 transition ${
              mode === 'vs_ai' ? 'bg-[#3b473f] text-white font-bold' : 'text-[#87968c]'
            }`}
          >
            <Bot size={13} /> AI
          </button>
          <button
            onClick={() => setMode('pass_and_play')}
            className={`px-2 py-0.5 flex items-center gap-1 transition ${
              mode === 'pass_and_play' ? 'bg-[#3b473f] text-white font-bold' : 'text-[#87968c]'
            }`}
          >
            <Users size={13} /> 2P
          </button>
        </div>
      </div>

      {/* Right: Olive Force Status & Controls */}
      <div className="flex items-center gap-2">
        <div
          className={`flex items-center gap-2 px-2.5 py-1 rounded border ${
            turn === 'olive' && phase !== 'game_over'
              ? 'bg-[#455931]/30 border-[#5f7a43] text-[#a4c981]'
              : 'border-transparent text-[#99a69d]'
          }`}
        >
          <span className="w-2.5 h-2.5 rounded-full bg-[#455931]" />
          <span className="font-bold tracking-wide uppercase text-xs">Olive Force</span>
          <span className="text-xs font-mono ml-1">
            🚁 {oliveChoppers} | 🚙 {oliveJeeps}
          </span>
        </div>

        {/* View and Camera Controls */}
        <div className="flex items-center gap-1 ml-2 border-l border-[#303833] pl-2 relative">
          {/* Camera Perspectives Menu */}
          <div className="relative">
            <button
              onClick={() => setShowCameraMenu(!showCameraMenu)}
              title="Camera View Presets"
              className="px-2.5 py-1.5 rounded border border-[#303833] hover:bg-[#202622] text-[#99a69d] text-xs font-bold flex items-center gap-1.5 transition"
            >
              <Camera size={15} />
              <span className="hidden md:inline">Views</span>
            </button>

            {showCameraMenu && (
              <div className="absolute right-0 top-10 w-44 bg-[#181d19] border border-[#303833] rounded-lg shadow-2xl py-1 z-50 flex flex-col">
                <div className="px-3 py-1 text-[10px] uppercase font-bold text-[#68776d] border-b border-[#252e27]">
                  Camera Perspectives
                </div>
                {presets.map((p) => (
                  <button
                    key={p.id}
                    onClick={() => {
                      setCameraPreset(p.id);
                      setShowCameraMenu(false);
                    }}
                    className={`px-3 py-1.5 text-left text-xs flex items-center justify-between hover:bg-[#232b25] transition ${
                      cameraPreset === p.id ? 'text-[#ffd67a] font-bold bg-[#253028]' : 'text-[#c5d1c8]'
                    }`}
                  >
                    {p.label}
                    {cameraPreset === p.id && <span className="w-1.5 h-1.5 rounded-full bg-[#ffd67a]" />}
                  </button>
                ))}
                <div className="px-3 py-1.5 text-[10px] text-[#86948a] border-t border-[#252e27]">
                  Tip: Drag with mouse or touch to freely orbit anytime!
                </div>
              </div>
            )}
          </div>

          {/* Quick Layer Peel Toggle */}
          <button
            onClick={togglePeelSky}
            title={peelSky ? 'Lower Sky Grid to Normal' : 'Lift Sky Grid (Peel Layer)'}
            className={`p-2 rounded border transition ${
              peelSky ? 'bg-[#3e4d42] border-[#7aa385] text-white' : 'border-[#303833] text-[#99a69d] hover:bg-[#202622]'
            }`}
          >
            <Layers size={16} />
          </button>

          {/* Randomize Lakes & Terrain */}
          <button
            onClick={randomizeTerrain}
            title="Randomize Lakes & Terrain Layout"
            className="p-2 rounded border border-[#303833] text-[#70a4c7] hover:bg-[#1a2d3b] hover:border-[#3a6380] transition"
          >
            <Waves size={16} />
          </button>

          {/* Sound Mute Toggle */}
          <button
            onClick={toggleSound}
            title="Toggle Sound Effects"
            className="p-2 rounded border border-[#303833] text-[#99a69d] hover:bg-[#202622] transition"
          >
            {soundEnabled ? <Volume2 size={16} /> : <VolumeX size={16} />}
          </button>

          {/* Reset Game */}
          <button
            onClick={restartGame}
            title="Reset Game"
            className="p-2 rounded border border-[#303833] text-[#99a69d] hover:bg-[#202622] transition"
          >
            <RotateCcw size={16} />
          </button>
        </div>
      </div>
    </header>
  );
}
