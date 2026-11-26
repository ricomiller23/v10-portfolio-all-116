import React from 'react';
import { ShieldCheck, PlusCircle, Settings, CheckCircle2, Clock } from 'lucide-react';
import XIcon from './XIcon';

export default function Header({ onOpenSettings, onOpenNewPost, activeTab, queueCount }) {
  return (
    <header className="sticky top-0 z-30 bg-slate-900/90 backdrop-blur-md border-b border-slate-800 px-4 sm:px-6 py-3.5 flex flex-wrap items-center justify-between gap-3">
      <div className="flex items-center gap-3">
        <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center shadow-lg shadow-cyan-500/20 font-black text-white text-lg">
          ⚖️
        </div>
        <div>
          <div className="flex items-center gap-2">
            <h1 className="font-bold text-slate-100 text-base tracking-tight">
              X_javilealoficial <span className="text-xs text-slate-400 font-normal">| IR & Disclosure Hub</span>
            </h1>
            <span className="badge badge-emerald flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
              Live Sync
            </span>
          </div>
          <p className="text-xs text-slate-400 font-mono">
            Connected Account: <a href="https://x.com/EricRicomiller" target="_blank" rel="noreferrer" className="text-cyan-400 hover:underline font-semibold">@EricRicomiller</a>
          </p>
        </div>
      </div>

      <div className="flex items-center gap-3">
        <div className="hidden md:flex items-center gap-2 bg-slate-950/60 border border-slate-800 rounded-lg px-3 py-1.5 text-xs text-slate-300">
          <ShieldCheck className="w-4 h-4 text-cyan-400" />
          <span>Legal Safety:</span>
          <span className="font-semibold text-emerald-400">100% Fact-Checked</span>
        </div>

        <button
          onClick={onOpenNewPost}
          className="btn-primary text-xs"
        >
          <PlusCircle className="w-4 h-4" />
          <span>New Disclosure Post</span>
        </button>

        <button
          onClick={onOpenSettings}
          className="p-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white border border-slate-700 transition"
          title="X API & Deployment Settings"
        >
          <Settings className="w-4 h-4" />
        </button>
      </div>
    </header>
  );
}
