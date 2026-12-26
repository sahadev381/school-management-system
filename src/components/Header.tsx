import React from 'react';
import { Search, Globe, Layout, LogOut, Menu, ShieldCheck, Zap } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import supabase from '../lib/supabase';
import { useNavigate } from 'react-router-dom';

interface HeaderProps {
  breadcrumbGroup: string;
  breadcrumbCurrent: string;
  onOpenSidebar?: () => void;
  onOpenSearch: () => void;
  campus: string;
  setCampus: (c: string) => void;
}

export const Header: React.FC<HeaderProps> = ({
  breadcrumbGroup,
  breadcrumbCurrent,
  onOpenSidebar,
  onOpenSearch,
  campus,
  setCampus,
}) => {
  const { user } = useAuth();
  const navigate = useNavigate();

  const handleSignOut = async () => {
    await supabase.auth.signOut();
    navigate('/login');
  };

  return (
    <header className="h-16 sticky top-0 z-40 px-4 md:px-6 bg-white/90 backdrop-blur-md border-b border-slate-200 flex items-center justify-between gap-4">
      <div className="flex items-center gap-3 min-w-0">
        {/* Mobile sidebar trigger — sidebar is off-canvas below lg */}
        <button
          onClick={onOpenSidebar}
          aria-label="Open navigation menu"
          className="lg:hidden h-9 w-9 flex items-center justify-center rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-50 transition flex-shrink-0"
        >
          <Menu className="w-5 h-5" />
        </button>
        <div className="text-xs text-slate-500 hidden sm:block">
          Workspace / <span className="text-slate-700 font-medium">{breadcrumbGroup}</span>
        </div>
        <div className="text-sm font-bold text-slate-900 truncate">
          {breadcrumbCurrent}
        </div>
      </div>

      <div className="flex items-center gap-2 md:gap-3">
        {/* Campus selector */}
        <select
          value={campus}
          onChange={(e) => setCampus(e.target.value)}
          className="hidden md:block text-xs bg-slate-50 border border-slate-300 text-slate-800 rounded-lg px-2.5 py-1.5 focus:outline-none focus:border-emerald-500 font-medium"
        >
          <option value="main">Main Campus — Kathmandu</option>
          <option value="city">City Wing — Lalitpur</option>
          <option value="annex">West Annex — Bhaktapur</option>
        </select>

        {/* Search trigger */}
        <button
          onClick={onOpenSearch}
          className="h-9 px-3 rounded-lg border border-slate-200 bg-slate-50 hover:bg-white hover:border-emerald-300 transition text-slate-500 text-xs flex items-center gap-2 shadow-xs"
          title="Search all 50 system features and students"
        >
          <Search className="w-4 h-4 text-slate-400" />
          <span className="hidden md:inline">Search 50 features, students...</span>
          <kbd className="hidden lg:inline-block px-1.5 py-0.5 text-[10px] bg-white border border-slate-200 rounded text-slate-400 shadow-2xs font-mono">
            ⌘K
          </kbd>
        </button>

        {/* Website & Visual Builder quick links */}
        <button
          onClick={() => navigate('/website')}
          className="h-9 px-2.5 rounded-lg border border-emerald-200 bg-emerald-50 text-emerald-800 hover:bg-emerald-100 transition text-xs font-semibold flex items-center gap-1.5"
          title="View Public School Website"
        >
          <Globe className="w-4 h-4 text-emerald-600" />
          <span className="hidden sm:inline">School Website</span>
        </button>

        <button
          onClick={() => navigate('/website-builder')}
          className="h-9 px-2.5 rounded-lg border border-indigo-200 bg-indigo-50 text-indigo-800 hover:bg-indigo-100 transition text-xs font-semibold flex items-center gap-1.5"
          title="Launch Visual Website Builder"
        >
          <Layout className="w-4 h-4 text-indigo-600" />
          <span className="hidden sm:inline">Visual Builder</span>
        </button>

        {/* Live Supabase DB status badge */}
        <span className="hidden lg:inline-flex items-center gap-1.5 text-[11px] font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2.5 py-1 rounded-full">
          <Zap className="w-3.5 h-3.5 text-emerald-600 animate-pulse" />
          <span>Supabase Live DB</span>
        </span>

        {user && (
          <button
            onClick={handleSignOut}
            aria-label="Sign out"
            className="h-9 px-2 rounded-lg border border-slate-200 text-slate-600 hover:text-red-600 hover:bg-red-50 transition text-xs flex items-center gap-1"
            title="Sign out"
          >
            <LogOut className="w-4 h-4" />
          </button>
        )}
      </div>
    </header>
  );
};
