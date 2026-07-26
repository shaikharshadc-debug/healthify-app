import React, { useState } from 'react';
import { Logo } from '../brand/Logo';
import { useTheme } from '../../context/ThemeContext';
import { useAuth } from '../../context/AuthContext';
import { Swords, Sparkles, Bell, Heart, LogOut, Code, User, ChevronDown } from 'lucide-react';
import { Button } from '../ui/Button';

interface HeaderProps {
  currentTab: string;
  onTabChange: (tab: string) => void;
}

export const Header: React.FC<HeaderProps> = ({ currentTab, onTabChange }) => {
  const { theme, toggleTheme, isWarrior } = useTheme();
  const { user, isAuthenticated, logoutUser, setLoginModalOpen, setOnboardingModalOpen, setDevDemoModalOpen, toggleElderlyMode } = useAuth();
  const [profileDropdownOpen, setProfileDropdownOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 w-full glass-panel border-b border-white/10 backdrop-blur-xl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        {/* Left: Brand Logo */}
        <div onClick={() => onTabChange(isAuthenticated ? 'dashboard' : 'landing')}>
          <Logo size="md" />
        </div>

        {/* Public Visitor Header Navigation Links */}
        {!isAuthenticated ? (
          <div className="flex items-center gap-4 sm:gap-6">
            <nav className="hidden md:flex items-center gap-6 text-xs font-semibold text-slate-300">
              <button onClick={() => onTabChange('landing')} className="hover:text-white transition-colors">
                Overview
              </button>
              <button onClick={() => onTabChange('adaptive_ai')} className="hover:text-white transition-colors">
                AI Coach
              </button>
              <button onClick={() => onTabChange('battles')} className="hover:text-white transition-colors">
                Gym Battles
              </button>
              <button onClick={() => onTabChange('elderly_wellness')} className="hover:text-white transition-colors">
                Senior Wellness
              </button>
            </nav>

            <div className="flex items-center gap-2">
              <Button size="sm" variant="ghost" onClick={() => setLoginModalOpen(true)}>
                Sign In
              </Button>
              <Button
                size="sm"
                onClick={() => {
                  setLoginModalOpen(true);
                }}
              >
                Start Journey
              </Button>
            </div>
          </div>
        ) : (
          /* Authenticated User Header Right Actions */
          <div className="flex items-center gap-2 sm:gap-3">
            {/* Elderly Mode Indicator */}
            {user.isElderlyMode && (
              <div className="hidden md:flex items-center gap-1.5 px-3 py-1 rounded-full bg-rose-500/10 border border-rose-500/30 text-rose-300 text-xs font-medium animate-pulse">
                <Heart className="w-3.5 h-3.5 fill-rose-500 text-rose-500" />
                <span>Elderly Mode</span>
              </div>
            )}

            {/* Dual Theme Toggle Button */}
            <button
              onClick={toggleTheme}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl border text-xs font-semibold transition-all ${
                isWarrior
                  ? 'bg-emerald-500/15 border-emerald-500/40 text-emerald-300 shadow-[0_0_15px_rgba(0,245,212,0.2)]'
                  : 'bg-violet-500/15 border-violet-500/40 text-violet-300 hover:bg-violet-500/25'
              }`}
              title="Toggle between Professional Theme and Warrior Theme"
            >
              {isWarrior ? (
                <>
                  <Swords className="w-3.5 h-3.5 text-emerald-400" />
                  <span className="hidden sm:inline">Warrior Theme</span>
                </>
              ) : (
                <>
                  <Sparkles className="w-3.5 h-3.5 text-violet-400" />
                  <span className="hidden sm:inline">Professional Theme</span>
                </>
              )}
            </button>

            {/* User Profile Menu Dropdown */}
            <div className="relative">
              <button
                onClick={() => setProfileDropdownOpen(!profileDropdownOpen)}
                className="flex items-center gap-2 p-1 rounded-xl bg-slate-900/80 border border-white/10 hover:border-violet-500/40 transition-all cursor-pointer"
              >
                <img
                  src={user.avatar}
                  alt={user.name}
                  className="w-8 h-8 rounded-lg object-cover ring-2 ring-violet-500/40"
                />
                <div className="hidden sm:block text-left pr-1">
                  <div className="text-xs font-bold text-slate-100">{user.name}</div>
                  <div className="text-[10px] text-violet-400 font-medium">Lvl {user.level}</div>
                </div>
                <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
              </button>

              {/* Dropdown Menu */}
              {profileDropdownOpen && (
                <>
                  <div className="fixed inset-0 z-40" onClick={() => setProfileDropdownOpen(false)} />
                  <div className="absolute right-0 mt-2 w-56 p-2 rounded-2xl bg-[#111827] border border-white/10 shadow-2xl z-50 text-xs space-y-1">
                    <button
                      onClick={() => {
                        onTabChange('profile');
                        setProfileDropdownOpen(false);
                      }}
                      className="w-full flex items-center gap-2.5 p-2 rounded-xl text-slate-200 hover:bg-white/5 transition-all text-left font-medium"
                    >
                      <User className="w-4 h-4 text-violet-400" />
                      <span>My Profile & DNA</span>
                    </button>

                    <button
                      onClick={() => {
                        setDevDemoModalOpen(true);
                        setProfileDropdownOpen(false);
                      }}
                      className="w-full flex items-center gap-2.5 p-2 rounded-xl text-amber-300 hover:bg-amber-500/10 transition-all text-left font-medium"
                    >
                      <Code className="w-4 h-4 text-amber-400" />
                      <span>Dev Demo Accounts</span>
                    </button>

                    <div className="border-t border-white/10 pt-1">
                      <button
                        onClick={() => {
                          logoutUser();
                          onTabChange('landing');
                          setProfileDropdownOpen(false);
                        }}
                        className="w-full flex items-center gap-2.5 p-2 rounded-xl text-rose-400 hover:bg-rose-500/10 transition-all text-left font-medium"
                      >
                        <LogOut className="w-4 h-4" />
                        <span>Sign Out</span>
                      </button>
                    </div>
                  </div>
                </>
              )}
            </div>
          </div>
        )}
      </div>
    </header>
  );
};
