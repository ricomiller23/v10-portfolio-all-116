import React from 'react';
import { 
  LayoutDashboard, 
  CalendarClock, 
  Sparkles, 
  Archive, 
  Scale, 
  ExternalLink,
  Bell
} from 'lucide-react';
import XIcon from './XIcon';

export default function Sidebar({ activeTab, setActiveTab, queueCount, archiveCount }) {
  const navItems = [
    { id: 'dashboard', label: 'Executive Dashboard', icon: LayoutDashboard },
    { id: 'briefing', label: 'Daily 8 AM Action Feed', icon: Bell, badge: 'New' },
    { id: 'queue', label: 'Daily Queue (3-4/day)', icon: CalendarClock, count: queueCount },
    { id: 'generator', label: 'Post & Thread Builder', icon: Sparkles },
    { id: 'archive', label: 'Audit Archive & Replies', icon: Archive, count: archiveCount },
    { id: 'legal', label: 'Legal Citations & Facts', icon: Scale },
  ];

  return (
    <aside className="w-full md:w-64 bg-slate-950/70 border-r border-slate-800/80 p-4 flex flex-col justify-between flex-shrink-0 min-h-[calc(100vh-61px)]">
      <div className="space-y-6">
        <div>
          <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500 px-3 mb-2">
            Navigation
          </p>
          <nav className="space-y-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  className={`w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-xs font-semibold transition ${
                    isActive
                      ? 'bg-cyan-500/10 text-cyan-400 border border-cyan-500/30'
                      : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900/60'
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    <Icon className={`w-4 h-4 ${isActive ? 'text-cyan-400' : 'text-slate-500'}`} />
                    <span>{item.label}</span>
                  </div>
                  {item.badge && (
                    <span className="text-[9px] px-1.5 py-0.5 rounded font-mono bg-red-500/20 text-red-400 border border-red-500/30 font-bold">
                      {item.badge}
                    </span>
                  )}
                  {item.count !== undefined && (
                    <span className={`text-[10px] px-1.5 py-0.5 rounded font-mono ${
                      isActive ? 'bg-cyan-500/20 text-cyan-300' : 'bg-slate-800 text-slate-400'
                    }`}>
                      {item.count}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
        </div>

        {/* Ticker Watchcard */}
        <div className="p-3 bg-slate-900/80 border border-slate-800 rounded-xl space-y-2.5">
          <div className="flex items-center justify-between text-xs">
            <span className="text-slate-400 font-medium">Target Tickers</span>
            <span className="badge badge-amber text-[10px]">Active Dispute</span>
          </div>
          <div className="grid grid-cols-2 gap-2 text-xs font-mono">
            <div className="p-2 bg-slate-950/80 rounded border border-slate-800/80 text-center">
              <span className="block font-bold text-cyan-400">$GTVH</span>
              <span className="text-[10px] text-slate-500">Texas Shell</span>
            </div>
            <div className="p-2 bg-slate-950/80 rounded border border-slate-800/80 text-center">
              <span className="block font-bold text-amber-400">$SNTX</span>
              <span className="text-[10px] text-slate-500">Transferee</span>
            </div>
          </div>
          <p className="text-[11px] text-slate-400 leading-relaxed">
            All outgoing posts strictly cite public SEC disclosures, Nevada NRS 112, and signed contracts.
          </p>
        </div>
      </div>

      {/* User profile card & Quick links */}
      <div className="pt-4 border-t border-slate-800/80 space-y-2">
        <a
          href="https://x.com/EricRicomiller"
          target="_blank"
          rel="noreferrer"
          className="flex items-center justify-between p-2.5 bg-slate-900 hover:bg-slate-850 rounded-lg border border-slate-800 transition text-xs group"
        >
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded-full bg-slate-800 flex items-center justify-center text-slate-300 font-bold text-[10px]">
              <XIcon className="w-3.5 h-3.5" />
            </div>
            <div>
              <p className="font-semibold text-slate-200">@EricRicomiller</p>
              <p className="text-[10px] text-slate-500">Author & Publisher</p>
            </div>
          </div>
          <ExternalLink className="w-3.5 h-3.5 text-slate-500 group-hover:text-cyan-400" />
        </a>
      </div>
    </aside>
  );
}
