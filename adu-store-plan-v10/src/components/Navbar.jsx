import React from 'react';
import { LayoutDashboard, Users, Kanban, MailCheck, DollarSign, Calculator, HelpCircle, ShieldCheck, Sparkles, Menu, X } from 'lucide-react';

export default function Navbar({ currentTab, setCurrentTab, onOpenQuiz, leadsCount }) {
  const [mobileOpen, setMobileOpen] = React.useState(false);

  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'leads', label: 'Leads Directory', icon: Users, badge: leadsCount },
    { id: 'pipeline', label: 'Pipeline Kanban', icon: Kanban },
    { id: 'nurture', label: 'Daily Cron & Nurture', icon: MailCheck },
    { id: 'campaigns', label: 'Ad Campaigns & ROI', icon: DollarSign },
    { id: 'calculator', label: 'Profit Share Modeler', icon: Calculator },
  ];

  return (
    <>
      {/* Desktop Sidebar (Deep Pine #16352a) */}
      <aside className="hidden md:flex md:w-64 md:flex-col md:fixed md:inset-y-0 bg-pine-900 text-white z-30 shadow-xl border-r border-pine-800">
        {/* Brand Header */}
        <div className="p-5 border-b border-pine-800 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-9 h-9 rounded-lg bg-amberbrand flex items-center justify-center font-display font-bold text-white text-xl shadow-md">
              TX
            </div>
            <div>
              <h1 className="font-display font-bold text-lg tracking-tight text-white leading-tight">ADU Store Plan</h1>
              <p className="text-xs text-pine-100 font-medium">Lead Engine & CRM</p>
            </div>
          </div>
        </div>

        {/* Action Button: Feasibility Quiz Embed Trigger */}
        <div className="p-4">
          <button
            onClick={onOpenQuiz}
            className="w-full bg-blueprint-500 hover:bg-blueprint-600 text-white font-medium text-sm py-2.5 px-4 rounded-lg flex items-center justify-center space-x-2 transition-all shadow-md active:scale-98"
          >
            <Sparkles className="w-4 h-4 text-amberbrand animate-pulse" />
            <span>Launch Lot Quiz Engine</span>
          </button>
        </div>

        {/* Navigation Items */}
        <nav className="flex-1 px-3 py-2 space-y-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = currentTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setCurrentTab(item.id)}
                className={`w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                  active
                    ? 'bg-pine-800 text-white shadow-inner font-semibold border-l-4 border-amberbrand'
                    : 'text-pine-100 hover:bg-pine-800/60 hover:text-white'
                }`}
              >
                <div className="flex items-center space-x-3">
                  <Icon className={`w-5 h-5 ${active ? 'text-amberbrand' : 'text-pine-100'}`} />
                  <span>{item.label}</span>
                </div>
                {item.badge !== undefined && (
                  <span className="bg-amberbrand/20 text-amberbrand text-xs px-2 py-0.5 rounded-full font-bold">
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        {/* Footer / Status */}
        <div className="p-4 border-t border-pine-800 bg-pine-900/80 text-xs text-pine-100 space-y-2">
          <div className="flex items-center justify-between">
            <span className="flex items-center space-x-1 text-garden">
              <ShieldCheck className="w-4 h-4" />
              <span className="font-semibold text-white">TCPA / CAN-SPAM</span>
            </span>
            <span className="bg-garden/20 text-garden font-mono px-1.5 py-0.5 rounded text-[10px]">ENFORCED</span>
          </div>
          <p className="text-[11px] text-pine-100/70">CA 2026 ADU Rules (AB 976, AB 1033 Active)</p>
        </div>
      </aside>

      {/* Mobile Top Navigation Header */}
      <header className="md:hidden sticky top-0 z-40 bg-pine-900 text-white px-4 py-3 flex items-center justify-between shadow-md">
        <div className="flex items-center space-x-2">
          <div className="w-8 h-8 rounded bg-amberbrand flex items-center justify-center font-display font-bold text-white text-sm">
            TX
          </div>
          <span className="font-display font-bold text-base">ADU Store Plan</span>
        </div>

        <div className="flex items-center space-x-2">
          <button
            onClick={onOpenQuiz}
            className="bg-blueprint-500 text-white text-xs font-semibold px-2.5 py-1.5 rounded flex items-center space-x-1"
          >
            <Sparkles className="w-3.5 h-3.5 text-amberbrand" />
            <span>Quiz</span>
          </button>

          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="p-1.5 rounded-lg bg-pine-800 text-white focus:outline-none"
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </header>

      {/* Mobile Slide-Over Drawer */}
      {mobileOpen && (
        <div className="md:hidden fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex justify-end">
          <div className="w-4/5 max-w-sm bg-pine-900 text-white h-full p-5 flex flex-col justify-between shadow-2xl">
            <div>
              <div className="flex items-center justify-between pb-4 border-b border-pine-800">
                <h2 className="font-display font-bold text-lg">Menu</h2>
                <button onClick={() => setMobileOpen(false)} className="text-pine-100 hover:text-white">
                  <X className="w-6 h-6" />
                </button>
              </div>

              <nav className="mt-4 space-y-1.5">
                {navItems.map((item) => {
                  const Icon = item.icon;
                  const active = currentTab === item.id;
                  return (
                    <button
                      key={item.id}
                      onClick={() => {
                        setCurrentTab(item.id);
                        setMobileOpen(false);
                      }}
                      className={`w-full flex items-center justify-between px-3.5 py-3 rounded-lg text-sm font-medium ${
                        active ? 'bg-amberbrand text-white font-bold' : 'text-pine-100 hover:bg-pine-800'
                      }`}
                    >
                      <div className="flex items-center space-x-3">
                        <Icon className="w-5 h-5" />
                        <span>{item.label}</span>
                      </div>
                      {item.badge !== undefined && (
                        <span className="bg-white/20 text-white text-xs px-2 py-0.5 rounded-full font-bold">
                          {item.badge}
                        </span>
                      )}
                    </button>
                  );
                })}
              </nav>
            </div>

            <div className="pt-4 border-t border-pine-800 text-xs text-pine-100 space-y-2">
              <p className="font-semibold text-white">ThinkubatorX Partner Engine</p>
              <p className="text-[11px] text-pine-100/70">50% Net Profit Share Channel</p>
            </div>
          </div>
        </div>
      )}

      {/* Mobile Bottom Navigation Bar */}
      <nav className="md:hidden fixed bottom-0 inset-x-0 bg-pine-900 border-t border-pine-800 z-40 flex justify-around py-2 px-1 text-[11px]">
        {navItems.slice(0, 5).map((item) => {
          const Icon = item.icon;
          const active = currentTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setCurrentTab(item.id)}
              className={`flex flex-col items-center py-1 px-2 rounded-lg transition-colors ${
                active ? 'text-amberbrand font-bold' : 'text-pine-100'
              }`}
            >
              <Icon className="w-5 h-5 mb-0.5" />
              <span className="truncate max-w-[64px]">{item.label.split(' ')[0]}</span>
            </button>
          );
        })}
      </nav>
    </>
  );
}
