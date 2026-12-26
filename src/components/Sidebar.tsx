import React, { useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import { NAV_CATEGORIES } from '../lib/navigation';

interface SidebarProps {
  sidebarOpen: boolean;
  setSidebarOpen: (open: boolean) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ sidebarOpen, setSidebarOpen }) => {
  const location = useLocation();
  const [expanded, setExpanded] = useState<Record<string, boolean>>({
    dashboard: true,
    students: true,
    attendance: true,
    academics: true,
    exams: true,
    finance: true,
    operations: true,
    communication: true,
    records: true,
    system: true,
    website: true
  });

  const toggleCategory = (id: string) => {
    setExpanded(prev => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <>
      {/* Mobile backdrop */}
      {sidebarOpen && (
        <div
          onClick={() => setSidebarOpen(false)}
          className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs z-50 lg:hidden"
        />
      )}

      <aside
        className={`fixed top-0 bottom-0 left-0 w-72 bg-[#111c24] text-slate-300 z-50 flex flex-col border-r border-slate-800 transition-transform duration-200 lg:translate-x-0 ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        {/* Brand header */}
        <div className="h-16 px-4 flex items-center justify-between border-b border-slate-800/80 bg-[#0d161d]">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-emerald-600 to-teal-400 text-slate-950 font-black text-xl flex items-center justify-center shadow-lg shadow-emerald-500/20">
              E
            </div>
            <div>
              <div className="flex items-center gap-1.5 font-black text-white text-base tracking-tight">
                <span>EduManager</span>
                <span className="text-[10px] uppercase font-extrabold tracking-wider bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 px-1.5 py-0.5 rounded">
                  PRO
                </span>
              </div>
              <div className="text-[11px] text-slate-400">नेपाल डिजिटल शिक्षा · 50 Features</div>
            </div>
          </div>
        </div>

        {/* Categories Nav */}
        <nav className="flex-1 overflow-y-auto p-3 space-y-1 scrollbar-thin">
          <div className="px-3 py-1.5 text-[10px] font-bold text-slate-400 uppercase tracking-widest flex items-center justify-between">
            <span>System Modules</span>
            <span className="text-[9px] bg-slate-800 text-emerald-400 px-1.5 py-0.5 rounded font-mono">
              50 / 50 Ready
            </span>
          </div>

          {NAV_CATEGORIES.map((cat) => {
            const Icon = cat.icon;
            const isOpen = expanded[cat.id];
            const isCatActive = cat.items.some(item => location.pathname === item.route);

            return (
              <div key={cat.id} className="rounded-lg overflow-hidden">
                <button
                  onClick={() => toggleCategory(cat.id)}
                  className={`w-full px-3 py-2 flex items-center justify-between text-xs font-semibold transition rounded-lg ${
                    isCatActive
                      ? 'bg-slate-800/90 text-emerald-400 font-bold'
                      : 'text-slate-300 hover:bg-slate-800/50 hover:text-white'
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    <Icon className={`w-4 h-4 ${isCatActive ? 'text-emerald-400' : 'text-slate-400'}`} />
                    <div className="text-left">
                      <div>{cat.titleEn}</div>
                      <div className="text-[10px] text-slate-500 font-normal">{cat.titleNp}</div>
                    </div>
                  </div>
                  <ChevronRight
                    className={`w-3.5 h-3.5 text-slate-500 transition-transform duration-200 ${
                      isOpen ? 'rotate-90' : ''
                    }`}
                  />
                </button>

                {isOpen && (
                  <div className="ml-5 pl-2 border-l border-slate-800 my-1 space-y-0.5">
                    {cat.items.map((item, idx) => {
                      const searchParams = new URLSearchParams(location.search);
                      const currentTab = searchParams.get('tab');
                      const isActive =
                        location.pathname === item.route &&
                        (!item.subTab || currentTab === item.subTab || (!currentTab && idx === 0));

                      const targetUrl = item.subTab ? `${item.route}?tab=${item.subTab}` : item.route;

                      return (
                        <NavLink
                          key={idx}
                          to={targetUrl}
                          onClick={() => setSidebarOpen(false)}
                          className={`block px-3 py-1.5 text-[11px] rounded-md transition ${
                            isActive
                              ? 'bg-emerald-500/15 text-emerald-300 font-bold'
                              : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/40'
                          }`}
                        >
                          <div className="flex items-center justify-between">
                            <div>
                              <div>{item.labelEn}</div>
                              <div className="text-[9px] text-slate-400 font-normal">{item.labelNp}</div>
                            </div>
                            {item.badge && (
                              <span className="text-[9px] bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 px-1.5 py-0.2 rounded font-mono">
                                {item.badge}
                              </span>
                            )}
                            {item.status === 'demo' && (
                              <span className="text-[9px] bg-amber-500/20 text-amber-300 border border-amber-500/30 px-1.5 py-0.2 rounded font-mono">
                                Demo
                              </span>
                            )}
                          </div>
                        </NavLink>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          })}
        </nav>

        {/* Sidebar Footer */}
        <div className="p-3 border-t border-slate-800/80 bg-[#0c151c] text-xs">
          <div className="flex items-center gap-2.5 p-2 rounded-lg bg-slate-900/60 border border-slate-800">
            <div className="w-8 h-8 rounded-lg bg-emerald-600 text-white font-bold text-xs flex items-center justify-center">
              AD
            </div>
            <div className="flex-1 min-w-0">
              <div className="text-white font-bold truncate">Super Administrator</div>
              <div className="text-[10px] text-emerald-400 flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
                <span>All 50 Features Active</span>
              </div>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
};
