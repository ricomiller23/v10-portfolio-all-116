'use client';

import React, { useEffect } from 'react';
import { useGameStore } from '../../store/gameStore';
import { Target, Trophy, Zap, ShieldAlert } from 'lucide-react';
import confetti from 'canvas-confetti';

export function HitStampModal() {
  const { phase, pendingCombat, callHit, mode, turn } = useGameStore();

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.code === 'Space' && phase === 'combat_hit') {
        e.preventDefault();
        callHit();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [phase, callHit]);

  if (phase !== 'combat_hit' || !pendingCombat) return null;

  // If AI triggered the combat, it resolves automatically
  if (mode === 'vs_ai' && turn === 'olive') return null;

  const isBomb = pendingCombat.type === 'bomb';

  return (
    <div className="absolute inset-0 z-40 flex items-center justify-center bg-black/60 backdrop-blur-sm pointer-events-auto">
      <div className="bg-[#1b211d] border-2 border-[#ff3b30] rounded-lg p-6 max-w-sm w-full mx-4 shadow-2xl flex flex-col items-center text-center animate-in zoom-in-95 duration-150">
        <div className="w-12 h-12 rounded-full bg-[#ff3b30]/20 text-[#ff3b30] flex items-center justify-center mb-3">
          <Target size={28} />
        </div>

        <h2 className="text-xl font-black uppercase tracking-widest text-[#ff3b30]">
          {isBomb ? 'BOMBING RUN DETECTED!' : 'ANTI-AIRCRAFT LOCK!'}
        </h2>

        <p className="text-xs text-[#a3b3a7] my-3">
          {isBomb
            ? 'Your chopper ended directly above an enemy jeep! Call HIT within 1.5 seconds to destroy it!'
            : 'Your jeep ended directly below an enemy chopper! Call HIT within 1.5 seconds to shoot it down!'}
        </p>

        {/* 1.5s countdown bar */}
        <div className="w-full h-2 bg-[#2d3830] rounded-full overflow-hidden mb-5">
          <div className="h-full bg-[#ff3b30] animate-[shrink_1.5s_linear_forwards]" />
        </div>

        <button
          onClick={callHit}
          className="w-full py-4 rounded bg-[#ff3b30] hover:bg-[#ff5247] text-white font-black text-lg uppercase tracking-widest shadow-xl shadow-[#ff3b30]/40 transition active:scale-95"
        >
          CALL HIT! [SPACE]
        </button>
      </div>
    </div>
  );
}

export function FreeJumpModal() {
  const { phase, activePieceId, pieces, performFreeJump, declineFreeJump, mode, turn } =
    useGameStore();

  if (phase !== 'post_jump' || !activePieceId) return null;
  if (mode === 'vs_ai' && turn === 'olive') return null;

  const activePiece = pieces.find((p) => p.id === activePieceId);
  if (!activePiece) return null;

  return (
    <div className="absolute inset-0 z-40 flex items-center justify-center bg-black/60 backdrop-blur-sm pointer-events-auto">
      <div className="bg-[#1b211d] border-2 border-[#ffd67a] rounded-lg p-6 max-w-sm w-full mx-4 shadow-2xl flex flex-col items-center text-center">
        <div className="w-12 h-12 rounded-full bg-[#ffd67a]/20 text-[#ffd67a] flex items-center justify-center mb-3">
          <Zap size={28} />
        </div>

        <h2 className="text-lg font-black uppercase tracking-wider text-[#ffd67a]">
          TARGET OF OPPORTUNITY
        </h2>

        <p className="text-xs text-[#a3b3a7] my-3">
          Your chopper is adjacent to an enemy chopper with an empty square beyond.
          You may execute an optional free jump to destroy it!
        </p>

        <div className="flex gap-3 w-full mt-2">
          <button
            onClick={declineFreeJump}
            className="flex-1 py-2.5 rounded bg-[#2a332c] hover:bg-[#37443a] text-xs font-bold uppercase tracking-wider text-[#99a69d] transition"
          >
            Decline
          </button>
          <button
            onClick={() => {
              // Get first available free jump
              const neighbors = [1, -1, 12, -12];
              for (const d of neighbors) {
                const mid = activePiece.cell + d;
                const land = activePiece.cell + d * 2;
                const midPiece = pieces.find((p) => !p.destroyed && p.cell === mid && p.type === 'chopper' && p.side !== activePiece.side);
                const landPiece = pieces.find((p) => !p.destroyed && p.cell === land && p.type === 'chopper');
                if (midPiece && !landPiece && land >= 1 && land <= 144) {
                  performFreeJump(land, midPiece.id);
                  break;
                }
              }
            }}
            className="flex-1 py-2.5 rounded bg-[#ffd67a] hover:bg-[#ffe094] text-xs font-black uppercase tracking-wider text-black transition shadow-lg shadow-[#ffd67a]/30"
          >
            Jump Now!
          </button>
        </div>
      </div>
    </div>
  );
}

export function ClaimModal() {
  const { phase, turn, unclaimedCombats, claimCombat, dismissClaimWindow } =
    useGameStore();

  if (phase !== 'claim_window' || unclaimedCombats.length === 0) return null;

  const relevant = unclaimedCombats.find((c) => c.victimSide !== turn);
  if (!relevant) return null;

  return (
    <div className="absolute inset-0 z-40 flex items-center justify-center bg-black/60 backdrop-blur-sm pointer-events-auto">
      <div className="bg-[#1b211d] border-2 border-[#e67e22] rounded-lg p-6 max-w-sm w-full mx-4 shadow-2xl flex flex-col items-center text-center">
        <div className="w-12 h-12 rounded-full bg-[#e67e22]/20 text-[#e67e22] flex items-center justify-center mb-3">
          <ShieldAlert size={28} />
        </div>

        <h2 className="text-lg font-black uppercase tracking-wider text-[#e67e22]">
          CLAIM MISSED HIT!
        </h2>

        <p className="text-xs text-[#a3b3a7] my-3">
          Your opponent failed to call HIT in time during their previous turn!
          You may claim the hit now before rolling to eliminate their unit.
        </p>

        <div className="flex gap-3 w-full mt-2">
          <button
            onClick={dismissClaimWindow}
            className="flex-1 py-2.5 rounded bg-[#2a332c] hover:bg-[#37443a] text-xs font-bold uppercase tracking-wider text-[#99a69d] transition"
          >
            Pass
          </button>
          <button
            onClick={() => claimCombat(relevant)}
            className="flex-1 py-2.5 rounded bg-[#e67e22] hover:bg-[#f39c12] text-xs font-black uppercase tracking-wider text-black transition shadow-lg shadow-[#e67e22]/30"
          >
            Claim Hit!
          </button>
        </div>
      </div>
    </div>
  );
}

export function VictoryModal() {
  const { victory, restartGame } = useGameStore();

  useEffect(() => {
    if (victory) {
      try {
        confetti({
          particleCount: 80,
          spread: 70,
          origin: { y: 0.6 },
        });
      } catch {
        // Fallback if confetti fails
      }
    }
  }, [victory]);

  if (!victory) return null;

  const isTanWinner = victory.winner === 'tan';
  const isAir = victory.reason === 'air_superiority';

  return (
    <div className="absolute inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-md pointer-events-auto">
      <div className="bg-[#181d19] border-2 border-[#c29b46] rounded-xl p-8 max-w-md w-full mx-4 shadow-2xl flex flex-col items-center text-center animate-in zoom-in-95 duration-200">
        <div className="w-16 h-16 rounded-full bg-[#c29b46]/20 text-[#c29b46] flex items-center justify-center mb-4">
          <Trophy size={36} />
        </div>

        <div className="text-xs font-mono uppercase tracking-widest text-[#99a69d] mb-1">
          BATTLEFIELD OUTCOME
        </div>

        <h1 className="text-2xl font-black uppercase tracking-wider text-[#ffd67a]">
          {isAir ? 'AIR SUPERIORITY' : 'GROUND SUPERIORITY'}
        </h1>

        <div className="text-lg font-bold text-white mt-1 mb-3">
          {isTanWinner ? 'TAN FORCE VICTORIOUS' : 'OLIVE FORCE VICTORIOUS'}
        </div>

        <p className="text-xs text-[#a3b3a7] mb-6">
          {isAir
            ? `All ${isTanWinner ? 'Olive' : 'Tan'} combat choppers have been eliminated from the sky grid.`
            : `All ${isTanWinner ? 'Olive' : 'Tan'} tactical jeeps have been eliminated from the ground terrain.`}
        </p>

        <button
          onClick={restartGame}
          className="w-full py-3.5 rounded bg-[#c29b46] hover:bg-[#d6ac50] text-[#141715] font-black uppercase tracking-widest text-sm transition active:scale-95 shadow-xl shadow-[#c29b46]/30"
        >
          PLAY AGAIN
        </button>
      </div>
    </div>
  );
}
