'use client';

import React from 'react';
import { useGameStore } from '../../store/gameStore';
import { Dices, Check, Undo2, Shuffle, Play, MousePointerClick, Waves } from 'lucide-react';

export function BottomRail() {
  const {
    phase,
    turn,
    mode,
    roll,
    pieces,
    activePieceId,
    currentPath,
    movingAnimation,
    piecesMovedThisTurn,
    randomizeDeployment,
    randomizeTerrain,
    confirmDeployment,
    rollDice,
    undoPathStep,
    clearCurrentPath,
    confirmMove,
  } = useGameStore();

  const activePiece = pieces.find((p) => p.id === activePieceId);
  const pathCostUsed = currentPath.reduce((acc, s) => acc + s.cost, 0);
  const remainingCost = roll ? roll.d6 - pathCostUsed : 0;
  const isMoveExact = roll ? pathCostUsed === roll.d6 : false;

  const isAiThinking = mode === 'vs_ai' && turn === 'olive';
  const isMoving = movingAnimation !== null;

  return (
    <footer className="absolute bottom-0 left-0 right-0 z-20 min-h-16 bg-[#141715]/95 backdrop-blur-md border-t border-[#303833] flex flex-wrap items-center justify-between px-3 md:px-8 py-2 text-sm text-[#e0e8e2]">
      {/* 1. SETUP PHASE */}
      {(phase === 'setup_tan' || phase === 'setup_olive') && (
        <div className="w-full flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-col">
            <span className="font-bold text-xs uppercase tracking-wider text-[#ffd67a]">
              Deployment Phase: {phase === 'setup_tan' ? 'Tan Force (Row 1)' : 'Olive Force (Row 12)'}
            </span>
            <span className="text-xs text-[#99a69d]">
              Deploy 6 Choppers (Sky) & 6 Jeeps (Ground) on your base row.
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={randomizeTerrain}
              className="px-3 py-2 rounded bg-[#1e2a36] hover:bg-[#283849] border border-[#3b5973] text-xs font-bold text-[#8ac1e8] uppercase tracking-wider flex items-center gap-1.5 transition active:scale-95"
            >
              <Waves size={14} /> New Lakes
            </button>
            <button
              onClick={() => randomizeDeployment(phase === 'setup_tan' ? 'tan' : 'olive')}
              className="px-3 py-2 rounded bg-[#242c26] hover:bg-[#303b33] border border-[#3e4c41] text-xs font-bold uppercase tracking-wider flex items-center gap-1.5 transition active:scale-95"
            >
              <Shuffle size={14} /> Randomize Pieces
            </button>
            <button
              onClick={() => confirmDeployment(phase === 'setup_tan' ? 'tan' : 'olive')}
              className="px-4 py-2 rounded bg-[#c29b46] hover:bg-[#d6ac50] text-[#141715] text-xs font-black uppercase tracking-wider flex items-center gap-1.5 transition active:scale-95 shadow-lg shadow-[#c29b46]/20"
            >
              <Check size={16} /> Confirm Deployment
            </button>
          </div>
        </div>
      )}

      {/* 2. ROLL PHASE */}
      {phase === 'roll' && (
        <div className="w-full flex items-center justify-between">
          <div className="flex flex-col">
            <span className="font-bold text-xs uppercase tracking-wider text-[#ffd67a]">
              {turn === 'tan' ? 'Tan Turn' : 'Olive Turn'}
            </span>
            <span className="text-xs text-[#99a69d] flex items-center gap-1.5">
              {isAiThinking ? (
                'Olive AI evaluating battlefield tactics...'
              ) : (
                <>
                  <MousePointerClick size={14} className="text-[#ffd67a]" />
                  <span>Click any of your pieces on the board or click Roll Dice to move!</span>
                </>
              )}
            </span>
          </div>

          {!isAiThinking && (
            <div className="flex items-center gap-2">
              <button
                onClick={randomizeTerrain}
                className="px-3 py-2 rounded bg-[#1e2a36] hover:bg-[#283849] border border-[#3b5973] text-xs font-bold text-[#8ac1e8] uppercase tracking-wider flex items-center gap-1.5 transition active:scale-95"
              >
                <Waves size={14} /> New Lakes
              </button>
              <button
                onClick={rollDice}
                className="px-6 py-2.5 rounded bg-[#c29b46] hover:bg-[#d6ac50] text-[#141715] font-black uppercase tracking-widest text-xs md:text-sm flex items-center gap-2 transition active:scale-95 shadow-lg shadow-[#c29b46]/30"
              >
                <Dices size={18} /> Roll Dice
              </button>
            </div>
          )}
        </div>
      )}

      {/* 3. MOVING PHASE */}
      {phase === 'moving' && roll && (
        <div className="w-full flex flex-wrap items-center justify-between gap-3">
          {/* Left: Dice readout & Progress */}
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1.5 bg-[#202722] border border-[#354238] px-3 py-1.5 rounded">
              <span className="text-xs uppercase text-[#88998d] font-bold">Dice:</span>
              <span className="w-6 h-6 rounded bg-[#111] text-[#ffd67a] font-mono font-bold flex items-center justify-center text-xs border border-[#444]" title="d3 Pieces to Move">
                {roll.d3}p
              </span>
              <span className="w-6 h-6 rounded bg-[#eee] text-[#111] font-mono font-bold flex items-center justify-center text-xs border border-[#ccc]" title="d6 Spaces each">
                {roll.d6}s
              </span>
            </div>

            <div className="flex flex-col text-xs">
              <span className="font-bold text-[#e0e8e2] flex items-center gap-1.5">
                Piece {piecesMovedThisTurn.length + 1} of {roll.d3}
                {activePiece && (
                  <span className="text-[#ffd67a] font-mono font-normal">
                    • {activePiece.type === 'chopper' ? '🚁 Chopper' : '🚙 Jeep'} at Cell {activePiece.cell}
                  </span>
                )}
              </span>
              <span className="text-[#99a69d] flex items-center gap-1">
                {isMoving ? (
                  <span className="text-[#ffd67a] font-bold animate-pulse">
                    ⚡ In Transit: piece moving to destination...
                  </span>
                ) : activePiece ? (
                  isMoveExact ? (
                    <span className="text-[#34c759] font-bold">
                      Path locked ({roll.d6}/{roll.d6} spaces)! Click Confirm Move below.
                    </span>
                  ) : (
                    <span>
                      Required spaces: {roll.d6} | Remaining: {remainingCost} (Click any glowing ring to move directly)
                    </span>
                  )
                ) : (
                  <span className="flex items-center gap-1 text-[#ffd67a]">
                    <MousePointerClick size={13} /> Click any of your pieces on the board to select it
                  </span>
                )}
              </span>
            </div>
          </div>

          {/* Right: Path Building Controls */}
          {activePiece && !isAiThinking && !isMoving && (
            <div className="flex items-center gap-2">
              <button
                onClick={undoPathStep}
                disabled={currentPath.length === 0}
                className="px-3 py-1.5 rounded bg-[#242c26] hover:bg-[#303b33] border border-[#3e4c41] text-xs font-bold disabled:opacity-40 flex items-center gap-1 transition"
              >
                <Undo2 size={14} /> Undo
              </button>
              <button
                onClick={clearCurrentPath}
                disabled={currentPath.length === 0}
                className="px-3 py-1.5 rounded bg-[#242c26] hover:bg-[#303b33] border border-[#3e4c41] text-xs font-bold disabled:opacity-40 transition"
              >
                Clear
              </button>
              <button
                onClick={confirmMove}
                disabled={!isMoveExact}
                className={`px-4 py-1.5 rounded text-xs font-black uppercase tracking-wider flex items-center gap-1.5 transition ${
                  isMoveExact
                    ? 'bg-[#34c759] hover:bg-[#3cdb63] text-black shadow-lg shadow-[#34c759]/20'
                    : 'bg-[#2b352e] text-[#6b7a6f] cursor-not-allowed border border-[#3a473e]'
                }`}
              >
                <Play size={14} /> Confirm Move
              </button>
            </div>
          )}

          {isAiThinking && (
            <div className="text-xs font-mono text-[#a4c981] animate-pulse">
              Olive AI executing tactical movement...
            </div>
          )}
        </div>
      )}
    </footer>
  );
}
