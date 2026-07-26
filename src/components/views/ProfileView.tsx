import React from 'react';
import { useAuth } from '../../context/AuthContext';
import { MOCK_ACHIEVEMENTS } from '../../data/mockData';
import { User, Dna, Trophy, Shield, Flame, Heart, Sparkles, CheckCircle2 } from 'lucide-react';
import { motion } from 'framer-motion';

export const ProfileView: React.FC = () => {
  const { user, toggleElderlyMode } = useAuth();
  const { dnaProfile } = user;

  return (
    <div className="space-y-6 pb-12 max-w-4xl mx-auto">
      {/* Header Profile Card */}
      <div className="glass-panel p-6 sm:p-8 rounded-3xl border border-white/10 relative overflow-hidden shadow-2xl">
        <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6 relative z-10 text-center sm:text-left">
          <img
            src={user.avatar}
            alt={user.name}
            className="w-24 h-24 rounded-3xl object-cover ring-4 ring-violet-500/40 shadow-xl"
          />

          <div className="space-y-2 flex-1">
            <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2">
              <h1 className="text-2xl font-black font-heading text-white">{user.name}</h1>
              <span className="px-3 py-0.5 rounded-full bg-violet-500/20 border border-violet-500/30 text-violet-300 text-xs font-bold">
                {user.rankTitle}
              </span>
            </div>
            <div className="text-xs text-slate-400 font-medium">
              {user.username} • Level {user.level} Athlete
            </div>

            <div className="flex flex-wrap items-center justify-center sm:justify-start gap-4 pt-2 text-xs">
              <span className="flex items-center gap-1 text-rose-400 font-bold">
                <Flame className="w-4 h-4 text-rose-500 fill-rose-500" /> {user.streakDays} Day Streak
              </span>
              <span className="flex items-center gap-1 text-amber-400 font-bold">
                <Trophy className="w-4 h-4" /> {user.xp} XP
              </span>
              {user.gymGroup && (
                <span className="flex items-center gap-1 text-emerald-400 font-bold">
                  <Shield className="w-4 h-4" /> {user.gymGroup}
                </span>
              )}
            </div>
          </div>

          <button
            onClick={toggleElderlyMode}
            className={`px-4 py-2 rounded-2xl border text-xs font-bold transition-all ${
              user.isElderlyMode
                ? 'bg-rose-500/20 border-rose-500/40 text-rose-300'
                : 'bg-slate-900 border-white/10 text-slate-300 hover:bg-white/5'
            }`}
          >
            {user.isElderlyMode ? 'Elderly Mode Active' : 'Toggle Elderly Mode'}
          </button>
        </div>
      </div>

      {/* Fitness DNA Section */}
      <div className="glass-panel p-6 rounded-3xl border border-white/10 space-y-4">
        <div className="flex items-center gap-2">
          <Dna className="w-6 h-6 text-violet-400" />
          <h2 className="text-lg font-extrabold font-heading text-white">Fitness DNA Analysis</h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
          <div className="p-4 rounded-2xl bg-slate-900/80 border border-white/5 space-y-1">
            <div className="text-slate-400 font-medium">Primary Adaption Goal</div>
            <div className="text-sm font-bold text-white">{dnaProfile.primaryGoal}</div>
          </div>

          <div className="p-4 rounded-2xl bg-slate-900/80 border border-white/5 space-y-1">
            <div className="text-slate-400 font-medium">Target Composition</div>
            <div className="text-sm font-bold text-violet-300">{dnaProfile.bodyFatTarget}</div>
          </div>

          <div className="p-4 rounded-2xl bg-slate-900/80 border border-white/5 space-y-1">
            <div className="text-slate-400 font-medium">Muscle Fiber Typing</div>
            <div className="text-sm font-bold text-white">{dnaProfile.fastTwitchRatio}</div>
          </div>

          <div className="p-4 rounded-2xl bg-slate-900/80 border border-white/5 space-y-1">
            <div className="text-slate-400 font-medium">Metabolic Recovery Rate</div>
            <div className="text-sm font-bold text-emerald-400">{dnaProfile.recoverySpeed}</div>
          </div>
        </div>
      </div>

      {/* Achievements Cabinet */}
      <div className="glass-panel p-6 rounded-3xl border border-white/10 space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Trophy className="w-6 h-6 text-amber-400" />
            <h2 className="text-lg font-extrabold font-heading text-white">Unlocked Badges & Trophies</h2>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {MOCK_ACHIEVEMENTS.map((ach) => (
            <div
              key={ach.id}
              className={`p-4 rounded-2xl border flex items-center gap-4 ${
                ach.progressPercent === 100
                  ? 'bg-amber-500/10 border-amber-500/30 text-amber-200'
                  : 'bg-slate-900/60 border-white/5 text-slate-400'
              }`}
            >
              <div className="p-3 rounded-2xl bg-slate-950 border border-white/10 text-2xl">
                🏆
              </div>
              <div className="flex-1">
                <div className="text-xs font-bold text-white">{ach.title}</div>
                <div className="text-[11px] text-slate-400 mt-0.5">{ach.description}</div>
              </div>
              {ach.progressPercent === 100 && <CheckCircle2 className="w-5 h-5 text-amber-400 shrink-0" />}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
