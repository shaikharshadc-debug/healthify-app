import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { MOCK_WORKOUT_PLANS } from '../../data/mockData';
import { WorkoutPlan } from '../../types';
import { QuickActionModal } from '../dashboard/QuickActionModal';
import { Dna, Sparkles, Sliders, MapPin, Dumbbell, Clock, Play, Zap, Check, HeartPulse, RefreshCw } from 'lucide-react';
import { motion } from 'framer-motion';

export const AdaptiveIntelligenceView: React.FC = () => {
  const { user } = useAuth();
  const { dnaProfile } = user;

  const [location, setLocation] = useState<'gym' | 'home' | 'outdoor'>('gym');
  const [equipment, setEquipment] = useState<'full_gym' | 'dumbbells_only' | 'bodyweight'>('full_gym');
  const [duration, setDuration] = useState<number>(45);
  const [energyLevel, setEnergyLevel] = useState<number>(4);
  const [activeWorkoutModal, setActiveWorkoutModal] = useState<WorkoutPlan | null>(null);

  // Recalibration logic
  const getRecommendedPlan = (): WorkoutPlan => {
    if (user.isElderlyMode) {
      return MOCK_WORKOUT_PLANS.find((w) => w.category === 'elderly_mobility') || MOCK_WORKOUT_PLANS[2];
    }
    if (location === 'outdoor' || equipment === 'bodyweight') {
      return MOCK_WORKOUT_PLANS.find((w) => w.category === 'hiit' || w.category === 'cardio') || MOCK_WORKOUT_PLANS[3];
    }
    if (location === 'home' || equipment === 'dumbbells_only') {
      return MOCK_WORKOUT_PLANS.find((w) => w.category === 'fat_loss') || MOCK_WORKOUT_PLANS[2];
    }
    return MOCK_WORKOUT_PLANS[0];
  };

  const activePlan = getRecommendedPlan();

  return (
    <div className="space-y-6 pb-16 max-w-5xl mx-auto">
      {/* Header Banner */}
      <div className="glass-panel p-6 sm:p-8 rounded-3xl border border-violet-500/30 relative overflow-hidden shadow-2xl">
        <div className="flex items-center gap-4">
          <div className="p-3.5 rounded-2xl bg-violet-500/20 text-violet-300 border border-violet-500/40 shrink-0">
            <Dna className="w-8 h-8" />
          </div>
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-violet-500/15 border border-violet-500/30 text-violet-300 text-xs font-semibold mb-1">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Adaptive Intelligence & Fitness DNA Engine</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-black font-heading text-white">Fitness DNA & Recalibration</h1>
            <p className="text-xs sm:text-sm text-slate-300 mt-1">
              Healthify continuously recalibrates your daily workout protocols based on historical performance, equipment access, stress readiness, and physiological DNA.
            </p>
          </div>
        </div>
      </div>

      {/* Fitness DNA Personalization Grid */}
      <div className="glass-panel p-6 rounded-3xl border border-white/10 space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-extrabold font-heading text-white flex items-center gap-2">
            <Dna className="w-5 h-5 text-violet-400" />
            <span>Personalized Fitness DNA Profile</span>
          </h2>
          <span className="px-3 py-1 rounded-full bg-violet-500/20 text-violet-300 text-xs font-bold border border-violet-500/30">
            85% DNA Calibration Score
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 text-xs">
          <div className="p-4 rounded-2xl bg-slate-900/80 border border-white/5 space-y-1">
            <div className="text-slate-400 font-medium">Primary Goal</div>
            <div className="text-sm font-bold text-white">{dnaProfile.primaryGoal}</div>
          </div>

          <div className="p-4 rounded-2xl bg-slate-900/80 border border-white/5 space-y-1">
            <div className="text-slate-400 font-medium">Target Composition</div>
            <div className="text-sm font-bold text-violet-300">{dnaProfile.bodyFatTarget}</div>
          </div>

          <div className="p-4 rounded-2xl bg-slate-900/80 border border-white/5 space-y-1">
            <div className="text-slate-400 font-medium">Fiber Distribution</div>
            <div className="text-sm font-bold text-white">{dnaProfile.fastTwitchRatio}</div>
          </div>

          <div className="p-4 rounded-2xl bg-slate-900/80 border border-white/5 space-y-1">
            <div className="text-slate-400 font-medium">Recovery Efficiency</div>
            <div className="text-sm font-bold text-emerald-400">{dnaProfile.recoverySpeed}</div>
          </div>

          <div className="p-4 rounded-2xl bg-slate-900/80 border border-white/5 space-y-1">
            <div className="text-slate-400 font-medium">Preferred Training Time</div>
            <div className="text-sm font-bold text-amber-400">Morning (07:30 AM)</div>
          </div>

          <div className="p-4 rounded-2xl bg-slate-900/80 border border-white/5 space-y-1">
            <div className="text-slate-400 font-medium">Workout Consistency</div>
            <div className="text-sm font-bold text-rose-400">88% Monthly Attendance</div>
          </div>
        </div>
      </div>

      {/* Recalibration Controls & Dynamic Recommendation Box */}
      <div className="glass-panel p-6 rounded-3xl border border-white/10 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h2 className="text-lg font-extrabold font-heading text-white">Live Recommendation Engine Simulator</h2>
            <p className="text-xs text-slate-400">Adjust environment variables to observe real-time workout recalibration.</p>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-xs text-slate-400">Energy Level:</span>
            <div className="flex gap-1">
              {[1, 2, 3, 4, 5].map((lvl) => (
                <button
                  key={lvl}
                  onClick={() => setEnergyLevel(lvl)}
                  className={`w-6 h-6 rounded-lg text-xs font-bold transition-all ${
                    energyLevel >= lvl ? 'bg-amber-500 text-slate-950' : 'bg-slate-800 text-slate-500'
                  }`}
                >
                  ⚡
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Inputs */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 p-4 rounded-2xl bg-slate-900/80 border border-white/5 text-xs">
          <div>
            <label className="text-slate-400 font-medium block mb-1 flex items-center gap-1">
              <MapPin className="w-3.5 h-3.5 text-violet-400" /> Location
            </label>
            <div className="flex rounded-xl bg-slate-800 p-0.5 border border-white/5">
              {(['gym', 'home', 'outdoor'] as const).map((loc) => (
                <button
                  key={loc}
                  onClick={() => setLocation(loc)}
                  className={`flex-1 py-1 text-center font-semibold rounded-lg capitalize transition-all ${
                    location === loc ? 'bg-violet-600 text-white' : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  {loc}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="text-slate-400 font-medium block mb-1 flex items-center gap-1">
              <Dumbbell className="w-3.5 h-3.5 text-violet-400" /> Equipment
            </label>
            <select
              value={equipment}
              onChange={(e) => setEquipment(e.target.value as any)}
              className="w-full py-1.5 px-2 rounded-xl bg-slate-800 text-white border border-white/5 outline-none font-medium"
            >
              <option value="full_gym">Full Commercial Gym</option>
              <option value="dumbbells_only">Dumbbells Only</option>
              <option value="bodyweight">Bodyweight Only</option>
            </select>
          </div>

          <div>
            <div className="flex justify-between text-slate-400 font-medium mb-1">
              <span className="flex items-center gap-1">
                <Clock className="w-3.5 h-3.5 text-violet-400" /> Time Available
              </span>
              <span className="font-bold text-violet-300">{duration} min</span>
            </div>
            <input
              type="range"
              min="15"
              max="75"
              step="5"
              value={duration}
              onChange={(e) => setDuration(Number(e.target.value))}
              className="w-full accent-violet-500 cursor-pointer"
            />
          </div>
        </div>

        {/* Dynamic Result Box */}
        <div className="p-5 rounded-2xl bg-gradient-to-br from-[#161f33] to-[#111827] border border-violet-500/30 relative">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <span className="px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider bg-violet-500/20 text-violet-300 border border-violet-500/30">
                  {activePlan.difficulty}
                </span>
                <span className="text-xs text-slate-400">• {activePlan.durationMinutes} min</span>
                <span className="text-xs text-rose-400">• ~{activePlan.estimatedBurnCalories} kcal</span>
              </div>
              <h4 className="text-xl font-bold font-heading text-white">{activePlan.title}</h4>
              <p className="text-xs text-slate-300 max-w-xl">{activePlan.description}</p>
            </div>

            <button
              onClick={() => setActiveWorkoutModal(activePlan)}
              className="w-full sm:w-auto flex items-center justify-center gap-2 px-6 py-3 rounded-2xl logo-gradient-bg text-white font-extrabold text-xs shadow-lg hover:scale-105 transition-transform"
            >
              <Play className="w-4 h-4 fill-white" />
              <span>Launch Session (+150 XP)</span>
            </button>
          </div>
        </div>
      </div>

      {activeWorkoutModal && (
        <QuickActionModal activeWorkoutPlan={activeWorkoutModal} onClose={() => setActiveWorkoutModal(null)} />
      )}
    </div>
  );
};
