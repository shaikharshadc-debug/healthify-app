import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { Trophy, TrendingUp, Scale, Flame, Plus, Check, Crown, Award, Zap, Calendar } from 'lucide-react';
import { motion } from 'framer-motion';

export const ProgressView: React.FC = () => {
  const { user, personalRecords, weightProgress, logWeightEntry, addPersonalRecord } = useAuth();
  const [newWeightInput, setNewWeightInput] = useState('');
  const [prModalOpen, setPrModalOpen] = useState(false);

  // New PR form state
  const [prExercise, setPrExercise] = useState('');
  const [prWeight, setPrWeight] = useState('');
  const [prReps, setPrReps] = useState('1');

  const handleLogWeight = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newWeightInput) return;
    logWeightEntry(Number(newWeightInput));
    setNewWeightInput('');
  };

  const handleAddPR = (e: React.FormEvent) => {
    e.preventDefault();
    if (!prExercise || !prWeight) return;
    addPersonalRecord(prExercise, `${prWeight} kg`, Number(prReps));
    setPrExercise('');
    setPrWeight('');
    setPrModalOpen(false);
  };

  // Weight Trend calculation
  const firstWeight = weightProgress[0]?.weightKg || 78.5;
  const latestWeight = user.metrics.currentWeightKg;
  const weightDiff = Number((latestWeight - firstWeight).toFixed(1));

  return (
    <div className="space-y-6 pb-16 max-w-5xl mx-auto">
      {/* Header Banner */}
      <div className="glass-panel p-6 rounded-3xl border border-white/10 relative overflow-hidden shadow-2xl">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-2xl bg-indigo-500/20 text-indigo-300 border border-indigo-500/30">
              <TrendingUp className="w-6 h-6" />
            </div>
            <div>
              <h1 className="text-2xl font-extrabold font-heading text-white">Progress & Personal Records</h1>
              <p className="text-xs text-slate-300">
                Track bodyweight changes, workout consistency, and celebrate personal record breakthroughs.
              </p>
            </div>
          </div>

          <button
            onClick={() => setPrModalOpen(true)}
            className="flex items-center justify-center gap-2 px-5 py-2.5 rounded-2xl bg-gradient-to-r from-amber-500 to-yellow-400 text-slate-950 font-black text-xs uppercase tracking-wider shadow-lg hover:scale-105 transition-transform"
          >
            <Trophy className="w-4 h-4" />
            <span>Log New PR</span>
          </button>
        </div>
      </div>

      {/* Personal Records Cabinet (Warrior Theme Accents applied ONLY here as requested!) */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-extrabold font-heading text-white flex items-center gap-2">
            <Crown className="w-5 h-5 text-amber-400" />
            <span>Personal Record Showcase</span>
          </h2>
          <span className="text-xs text-slate-400">{personalRecords.length} Active PR Badges</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
          {personalRecords.map((pr) => (
            <motion.div
              key={pr.id}
              whileHover={{ y: -3 }}
              className="warrior-card p-5 rounded-3xl relative overflow-hidden flex flex-col justify-between space-y-3"
            >
              <div className="flex items-start justify-between">
                <div className="w-10 h-10 rounded-2xl bg-amber-500/20 border border-amber-500/40 flex items-center justify-center text-xl shrink-0">
                  {pr.icon}
                </div>
                {pr.isNewPR && (
                  <span className="px-2 py-0.5 rounded-full bg-emerald-500 text-black text-[9px] font-black uppercase tracking-wider animate-pulse">
                    New PR
                  </span>
                )}
              </div>

              <div>
                <div className="text-[10px] text-amber-400 font-extrabold uppercase tracking-wider">{pr.badgeTitle}</div>
                <h3 className="text-base font-bold text-white mt-0.5">{pr.exerciseName}</h3>
                <div className="text-2xl font-black font-heading text-white mt-1">{pr.recordValue}</div>
              </div>

              <div className="text-[10px] text-slate-400 pt-2 border-t border-white/5 flex justify-between">
                <span>Achieved: {pr.achievedDate}</span>
                <span>{pr.reps} Reps</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Weight History Analytics & Tracker */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Weight Log Form */}
        <div className="md:col-span-1 glass-panel p-5 rounded-3xl border border-white/10 space-y-4 flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <Scale className="w-5 h-5 text-indigo-400" />
              <h3 className="text-base font-bold text-white">Body Weight Logger</h3>
            </div>

            <form onSubmit={handleLogWeight} className="space-y-3 text-xs">
              <div>
                <label className="text-slate-300 font-semibold block mb-1">Current Weight (kg)</label>
                <input
                  type="number"
                  step="0.1"
                  value={newWeightInput}
                  onChange={(e) => setNewWeightInput(e.target.value)}
                  placeholder={`Current: ${latestWeight} kg`}
                  className="w-full p-2.5 rounded-xl bg-slate-900 border border-white/10 text-white outline-none"
                  required
                />
              </div>

              <button
                type="submit"
                className="w-full py-2.5 rounded-xl logo-gradient-bg text-white font-extrabold text-xs shadow-md"
              >
                Log Weight Entry
              </button>
            </form>
          </div>

          <div className="p-3 rounded-2xl bg-slate-900/80 border border-white/5 space-y-1 text-xs">
            <div className="text-slate-400">Total Change this Month:</div>
            <div className={`text-base font-bold ${weightDiff <= 0 ? 'text-emerald-400' : 'text-rose-400'}`}>
              {weightDiff > 0 ? `+${weightDiff}` : weightDiff} kg
            </div>
          </div>
        </div>

        {/* Weight Progress Chart Visualization */}
        <div className="md:col-span-2 glass-panel p-5 rounded-3xl border border-white/10 space-y-4">
          <div className="flex justify-between items-center">
            <h3 className="text-base font-bold text-white">30-Day Weight Trend</h3>
            <span className="text-xs text-slate-400">Target: <strong className="text-indigo-300">{user.metrics.targetWeightKg} kg</strong></span>
          </div>

          {/* Custom SVG Bar/Line Chart */}
          <div className="h-48 w-full bg-slate-900/60 rounded-2xl border border-white/5 p-4 flex items-end justify-between gap-2">
            {weightProgress.map((entry) => {
              const maxW = 85;
              const minW = 70;
              const heightPercent = Math.min(100, Math.max(15, Math.round(((entry.weightKg - minW) / (maxW - minW)) * 100)));

              return (
                <div key={entry.id} className="flex-1 flex flex-col items-center gap-2 h-full justify-end">
                  <span className="text-[10px] font-bold text-white">{entry.weightKg}kg</span>
                  <div
                    className="w-full max-w-[36px] rounded-t-xl bg-gradient-to-t from-violet-600 to-indigo-400 transition-all duration-500 shadow-md"
                    style={{ height: `${heightPercent}%` }}
                  />
                  <span className="text-[10px] text-slate-400 font-medium">{entry.date}</span>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Workout Consistency Matrix */}
      <div className="glass-panel p-5 rounded-3xl border border-white/10 space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Calendar className="w-5 h-5 text-rose-400" />
            <h3 className="text-base font-bold text-white">Monthly Workout Consistency Heatmap</h3>
          </div>
          <span className="text-xs text-slate-400">Active Streak: <strong className="text-rose-400">{user.streakDays} Days</strong></span>
        </div>

        {/* Grid Heatmap */}
        <div className="grid grid-cols-7 gap-2 pt-2">
          {Array.from({ length: 28 }).map((_, i) => {
            const isActive = i % 2 === 0 || i % 5 === 0;
            return (
              <div
                key={i}
                className={`h-8 rounded-xl border flex items-center justify-center text-[10px] font-bold transition-all ${
                  isActive
                    ? 'bg-violet-600/30 border-violet-500/50 text-violet-200'
                    : 'bg-slate-900/60 border-white/5 text-slate-600'
                }`}
              >
                Day {i + 1}
              </div>
            );
          })}
        </div>
      </div>

      {/* Add New PR Modal */}
      {prModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-xl">
          <div className="w-full max-w-md warrior-card rounded-3xl p-6 space-y-4 relative">
            <h3 className="text-xl font-black font-heading text-white">Log Personal Record Breakthrough</h3>
            <form onSubmit={handleAddPR} className="space-y-3 text-xs">
              <div>
                <label className="text-slate-300 font-semibold block mb-1">Exercise Name</label>
                <input
                  type="text"
                  value={prExercise}
                  onChange={(e) => setPrExercise(e.target.value)}
                  placeholder="e.g. Barbell Overhead Press"
                  className="w-full p-2.5 rounded-xl bg-slate-950 border border-amber-500/30 text-white outline-none"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="text-slate-300 font-semibold block mb-1">Weight (kg)</label>
                  <input
                    type="number"
                    value={prWeight}
                    onChange={(e) => setPrWeight(e.target.value)}
                    placeholder="85"
                    className="w-full p-2.5 rounded-xl bg-slate-950 border border-amber-500/30 text-white outline-none"
                    required
                  />
                </div>
                <div>
                  <label className="text-slate-300 font-semibold block mb-1">Reps</label>
                  <input
                    type="number"
                    value={prReps}
                    onChange={(e) => setPrReps(e.target.value)}
                    placeholder="5"
                    className="w-full p-2.5 rounded-xl bg-slate-950 border border-amber-500/30 text-white outline-none"
                    required
                  />
                </div>
              </div>

              <div className="flex gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setPrModalOpen(false)}
                  className="flex-1 py-2.5 rounded-xl bg-slate-800 text-slate-300 font-semibold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 py-2.5 rounded-xl bg-gradient-to-r from-amber-500 to-yellow-400 text-slate-950 font-black uppercase"
                >
                  Log PR (+300 XP)
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
