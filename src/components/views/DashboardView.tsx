import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useTheme } from '../../context/ThemeContext';
import { ProgressMatrix } from '../dashboard/ProgressMatrix';
import { AdaptiveRecommendationCard } from '../dashboard/AdaptiveRecommendationCard';
import { ElderlyWellnessBanner } from '../dashboard/ElderlyWellnessBanner';
import { QuickActionModal } from '../dashboard/QuickActionModal';
import { MOCK_GYM_GROUPS, MOCK_FEED_POSTS } from '../../data/mockData';
import { WorkoutPlan } from '../../types';
import { Swords, Flame, Trophy, ArrowRight, HeartPulse, Sparkles, MessageSquare, ThumbsUp, Activity, Shield } from 'lucide-react';
import { motion } from 'framer-motion';

interface DashboardViewProps {
  onNavigate: (tab: string) => void;
}

export const DashboardView: React.FC<DashboardViewProps> = ({ onNavigate }) => {
  const { user } = useAuth();
  const { isWarrior, setTheme } = useTheme();
  const [activeWorkoutModal, setActiveWorkoutModal] = useState<WorkoutPlan | null>(null);

  const recentPost = MOCK_FEED_POSTS[0];

  return (
    <div className="space-y-6 pb-16">
      {/* Top Command Center Greeting & Readiness Header */}
      <div className="glass-panel p-6 sm:p-8 rounded-3xl border border-white/10 relative overflow-hidden shadow-2xl">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 relative z-10">
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <span className="px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 text-xs font-bold flex items-center gap-1.5">
                <Activity className="w-3.5 h-3.5 text-emerald-400 animate-pulse" />
                <span>{user.metrics.recoveryScorePercent}% Recovery Score • {user.metrics.readinessStatus}</span>
              </span>
              {user.isElderlyMode && (
                <span className="px-3 py-1 rounded-full bg-rose-500/20 text-rose-300 text-xs font-bold border border-rose-500/30">
                  Elderly Mode
                </span>
              )}
            </div>

            <h1 className="text-3xl sm:text-4xl font-black font-heading text-white tracking-tight">
              Good day, {user.name.split(' ')[0]}
            </h1>
            <p className="text-xs sm:text-sm text-slate-300 max-w-xl leading-relaxed">
              "{user.metrics.readinessExplanation}"
            </p>
          </div>

          {/* Quick Badges Box */}
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-2xl bg-slate-900/80 border border-white/10 text-center">
              <div className="text-xs text-rose-400 font-bold flex items-center gap-1">
                <Flame className="w-4 h-4 fill-rose-500" /> {user.streakDays} Days
              </div>
              <div className="text-[10px] text-slate-400">Workout Streak</div>
            </div>

            <div className="p-3 rounded-2xl bg-slate-900/80 border border-white/10 text-center">
              <div className="text-xs text-amber-400 font-bold flex items-center gap-1">
                <Trophy className="w-4 h-4 text-amber-400" /> Lvl {user.level}
              </div>
              <div className="text-[10px] text-slate-400">{user.rankTitle}</div>
            </div>
          </div>
        </div>
      </div>

      {/* Elderly Wellness Banner if active */}
      {user.isElderlyMode && <ElderlyWellnessBanner />}

      {/* Main Focus 1: Today's AI Recommended Workout */}
      <AdaptiveRecommendationCard onStartWorkout={(plan) => setActiveWorkoutModal(plan)} />

      {/* Main Focus 2: Core Metrics Matrix */}
      <ProgressMatrix />

      {/* Secondary Focus: Community Pulse & Gym Battles Highlight */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Warrior Arena Shortcut Card */}
        <div className="warrior-card p-5 rounded-3xl space-y-4">
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-2">
              <Swords className="w-5 h-5 text-emerald-400" />
              <h3 className="text-base font-extrabold font-heading text-white">Season 4 Gym Battles</h3>
            </div>
            <button
              onClick={() => {
                onNavigate('battles');
                setTheme('warrior');
              }}
              className="text-xs text-emerald-400 font-bold hover:underline flex items-center gap-1"
            >
              <span>Arena Overview</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="p-4 rounded-2xl bg-slate-950/80 border border-emerald-500/30 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-emerald-500/20 border border-emerald-500/40 flex items-center justify-center text-xl">
                🛡️
              </div>
              <div>
                <div className="text-xs text-emerald-400 font-bold">Spartan Iron Club (#1 Rank)</div>
                <div className="text-xs text-slate-300">Live Volume: 68,400 kg / 100,000 kg</div>
              </div>
            </div>
            <button
              onClick={() => {
                onNavigate('battles');
                setTheme('warrior');
              }}
              className="px-3.5 py-1.5 rounded-xl bg-emerald-500 text-slate-950 font-black text-xs"
            >
              Contribute Volume
            </button>
          </div>
        </div>

        {/* Community Activity Card */}
        <div className="glass-panel p-5 rounded-3xl border border-white/10 space-y-4">
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-2">
              <Flame className="w-5 h-5 text-rose-400" />
              <h3 className="text-base font-extrabold font-heading text-white">Community Pulse</h3>
            </div>
            <button
              onClick={() => onNavigate('community')}
              className="text-xs text-violet-400 font-bold hover:underline flex items-center gap-1"
            >
              <span>View Community</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="p-4 rounded-2xl bg-slate-900/60 border border-white/5 space-y-2">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <img src={recentPost.user.avatar} className="w-7 h-7 rounded-lg object-cover" alt="" />
                <span className="text-xs font-bold text-white">{recentPost.user.name}</span>
              </div>
              <span className="text-[10px] text-slate-400">{recentPost.timestamp}</span>
            </div>
            <p className="text-xs text-slate-300 line-clamp-2">{recentPost.content}</p>
          </div>
        </div>
      </div>

      {/* Active Workout Session Modal */}
      {activeWorkoutModal && (
        <QuickActionModal activeWorkoutPlan={activeWorkoutModal} onClose={() => setActiveWorkoutModal(null)} />
      )}
    </div>
  );
};
