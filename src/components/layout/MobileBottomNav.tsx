import React from 'react';
import { LayoutDashboard, Dumbbell, Utensils, TrendingUp, Swords, Users, User } from 'lucide-react';
import { motion } from 'framer-motion';
import { useTheme } from '../../context/ThemeContext';

interface MobileBottomNavProps {
  currentTab: string;
  onTabChange: (tab: string) => void;
}

export const MobileBottomNav: React.FC<MobileBottomNavProps> = ({ currentTab, onTabChange }) => {
  const { setTheme } = useTheme();

  const tabs = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'workouts', label: 'Workouts', icon: Dumbbell },
    { id: 'nutrition', label: 'Nutrition', icon: Utensils },
    { id: 'progress', label: 'Progress', icon: TrendingUp },
    { id: 'battles', label: 'Arena', icon: Swords, badge: 'WARRIOR' },
  ];

  const handleTabClick = (tabId: string) => {
    onTabChange(tabId);
    if (tabId === 'battles') {
      setTheme('warrior');
    } else {
      setTheme('professional');
    }
  };

  return (
    <div className="md:hidden fixed bottom-0 left-0 right-0 z-50 px-2 pb-safe pt-1.5 bg-[#0b0f19]/90 backdrop-blur-2xl border-t border-white/10 shadow-2xl">
      <div className="flex items-center justify-around">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = currentTab === tab.id;

          return (
            <button
              key={tab.id}
              onClick={() => handleTabClick(tab.id)}
              className="relative flex flex-col items-center py-1.5 px-2 rounded-2xl transition-all"
            >
              {/* Animated Active Backdrop Indicator */}
              {isActive && (
                <motion.div
                  layoutId="activeMobileTab"
                  className={`absolute inset-0 rounded-xl ${
                    tab.id === 'battles'
                      ? 'bg-emerald-500/20 border border-emerald-500/40'
                      : 'bg-violet-600/20 border border-violet-500/30'
                  }`}
                  transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                />
              )}

              <div className="relative z-10 flex flex-col items-center">
                <Icon
                  className={`w-5 h-5 transition-colors ${
                    isActive
                      ? tab.id === 'battles'
                        ? 'text-emerald-400'
                        : 'text-violet-400'
                      : 'text-slate-400'
                  }`}
                />
                <span
                  className={`text-[9px] font-semibold mt-0.5 transition-colors ${
                    isActive ? 'text-white' : 'text-slate-400'
                  }`}
                >
                  {tab.label}
                </span>

                {tab.badge && !isActive && (
                  <span className="absolute -top-1 -right-1 px-1 text-[7px] font-extrabold rounded bg-emerald-500 text-black uppercase tracking-tighter">
                    {tab.badge}
                  </span>
                )}
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
};
