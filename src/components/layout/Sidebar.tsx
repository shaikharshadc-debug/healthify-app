import React from 'react';
import { useAuth } from '../../context/AuthContext';
import { useTheme } from '../../context/ThemeContext';
import { LayoutDashboard, Dumbbell, Swords, Users, User, Flame, Trophy, HeartPulse, Utensils, TrendingUp, Dna, Heart, ChevronRight } from 'lucide-react';

interface SidebarProps {
  currentTab: string;
  onTabChange: (tab: string) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ currentTab, onTabChange }) => {
  const { user } = useAuth();
  const { setTheme } = useTheme();

  // Authenticated Navigation Rail (Public pages like Landing are strictly separated)
  const navItems = [
    { id: 'dashboard', label: 'Dashboard Overview', icon: LayoutDashboard },
    { id: 'workouts', label: 'Adaptive Workouts', icon: Dumbbell },
    { id: 'adaptive_ai', label: 'Adaptive AI & DNA', icon: Dna },
    { id: 'nutrition', label: 'Nutrition & Macros', icon: Utensils },
    { id: 'progress', label: 'Progress & PRs', icon: TrendingUp },
    { id: 'elderly_wellness', label: 'Elderly Safe Wellness', icon: Heart },
    { id: 'battles', label: 'Gym Battles Arena', icon: Swords, badge: 'WARRIOR' },
    { id: 'community', label: 'Community Feed', icon: Users },
    { id: 'recovery', label: 'Stress & Recovery', icon: HeartPulse },
    { id: 'profile', label: 'Fitness DNA & Profile', icon: User },
  ];

  const handleNavClick = (id: string) => {
    onTabChange(id);
    if (id === 'battles') {
      setTheme('warrior');
    } else {
      setTheme('professional');
    }
  };

  const xpPercentage = Math.min(100, Math.round((user.xp / user.nextLevelXp) * 100));

  return (
    <aside className="hidden md:flex flex-col w-64 shrink-0 glass-panel border-r border-white/10 p-4 space-y-5 h-[calc(100vh-4rem)] sticky top-16 overflow-y-auto">
      {/* User Rank & Streak Card - Fixed Spacing & No Overflow */}
      <div className="p-3.5 rounded-2xl bg-gradient-to-br from-slate-900 via-[#131927] to-[#1a233a] border border-white/10 shadow-lg relative overflow-hidden space-y-2.5">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-1.5 text-xs font-bold text-amber-400 min-w-0 flex-1">
            <Trophy className="w-4 h-4 text-amber-400 shrink-0" />
            <span className="truncate" title={user.rankTitle}>{user.rankTitle}</span>
          </div>
          <div className="flex items-center gap-1 text-[10px] font-bold text-rose-400 bg-rose-500/10 px-2 py-0.5 rounded-full border border-rose-500/20 shrink-0">
            <Flame className="w-3 h-3 text-rose-500 fill-rose-500 animate-pulse" />
            <span>{user.streakDays}d Streak</span>
          </div>
        </div>

        {/* Level XP Bar */}
        <div className="space-y-1">
          <div className="flex justify-between text-[11px] font-medium text-slate-300">
            <span>Level {user.level}</span>
            <span>
              {user.xp} / {user.nextLevelXp} XP
            </span>
          </div>
          <div className="w-full h-2 rounded-full bg-slate-800 overflow-hidden p-0.5 border border-white/5">
            <div
              className="h-full rounded-full logo-gradient-bg transition-all duration-500 shadow-[0_0_10px_rgba(139,92,246,0.5)]"
              style={{ width: `${xpPercentage}%` }}
            />
          </div>
        </div>
      </div>

      {/* Main Navigation Links */}
      <nav className="space-y-1.5 flex-1">
        <div className="px-3 text-[10px] font-extrabold uppercase tracking-wider text-slate-400 mb-2">
          Navigation Menu
        </div>
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = currentTab === item.id;

          return (
            <button
              key={item.id}
              onClick={() => handleNavClick(item.id)}
              className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-all ${
                isActive
                  ? item.id === 'battles'
                    ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 shadow-[0_0_15px_rgba(0,245,212,0.15)]'
                    : 'bg-violet-600/20 text-violet-300 border border-violet-500/30 shadow-[0_0_15px_rgba(139,92,246,0.15)]'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-white/5'
              }`}
            >
              <div className="flex items-center gap-3">
                <Icon
                  className={`w-4 h-4 ${
                    isActive
                      ? item.id === 'battles'
                        ? 'text-emerald-400'
                        : 'text-violet-400'
                      : 'text-slate-400'
                  }`}
                />
                <span>{item.label}</span>
              </div>
              {item.badge ? (
                <span className="px-1.5 py-0.5 text-[9px] font-extrabold rounded bg-emerald-500 text-black uppercase tracking-wider">
                  {item.badge}
                </span>
              ) : (
                <ChevronRight className={`w-3.5 h-3.5 opacity-50 ${isActive ? 'opacity-100' : ''}`} />
              )}
            </button>
          );
        })}
      </nav>

      {/* Gym Group Affiliation Footer */}
      {user.gymGroup && (
        <div className="p-3 rounded-xl bg-slate-900/60 border border-white/5 text-xs">
          <div className="text-[10px] text-slate-400 uppercase font-semibold">Current Gym Affiliation</div>
          <div className="font-bold text-slate-200 mt-0.5 flex items-center gap-1.5">
            <span>🛡️</span>
            <span>{user.gymGroup}</span>
          </div>
        </div>
      )}
    </aside>
  );
};
