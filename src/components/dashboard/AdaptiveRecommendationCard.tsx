import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { MOCK_WORKOUT_PLANS } from '../../data/mockData';
import { WorkoutPlan } from '../../types';
import { Zap, MapPin, Dumbbell, Clock, CheckCircle2, Play, Sparkles, HelpCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface AdaptiveRecommendationCardProps {
  onStartWorkout: (plan: WorkoutPlan) => void;
}

export const AdaptiveRecommendationCard: React.FC<AdaptiveRecommendationCardProps> = ({ onStartWorkout }) => {
  const { user } = useAuth();
  const [location, setLocation] = useState<'gym' | 'home' | 'outdoor'>('gym');
  const [equipment, setEquipment] = useState<'full_gym' | 'dumbbells_only' | 'bodyweight'>('full_gym');
  const [duration, setDuration] = useState<number>(45);
  const [energyLevel, setEnergyLevel] = useState<number>(4);

  // Dynamic recommendation calculation with physiological selection reason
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

  // Generate dynamic explanation reason
  const getSelectionReason = () => {
    if (user.isElderlyMode) return 'Selected specifically for Senior Safe Mobility & joint preservation protocol.';
    if (user.metrics.recoveryScorePercent >= 85) {
      return `Chosen because your recovery score is ${user.metrics.recoveryScorePercent}% (Peak Readiness), fatigue is low, and your current goal is ${user.healthAssessment.primaryGoal}.`;
    } else if (user.metrics.recoveryScorePercent >= 60) {
      return `Calibrated for moderate recovery score (${user.metrics.recoveryScorePercent}%); balanced load to prevent overtraining.`;
    }
    return `Recalibrated to low intensity due to elevated stress / fatigue baseline (${user.metrics.recoveryScorePercent}% recovery score).`;
  };

  const selectionReason = getSelectionReason();

  return (
    <div className="glass-panel rounded-3xl border border-white/10 p-5 sm:p-6 relative overflow-hidden shadow-2xl space-y-5">
      {/* Title Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-violet-500/15 border border-violet-500/30 text-violet-300 text-xs font-semibold mb-1.5">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Healthify AI Workout Generator</span>
          </div>
          <h3 className="text-xl sm:text-2xl font-extrabold font-heading text-white">
            Today's Recommended Workout
          </h3>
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

      {/* Recalibration Controls */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 p-3.5 rounded-2xl bg-slate-900/80 border border-white/5 text-xs">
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

      {/* Recalibrated Workout Result Box with Explicit Reason Why Selected */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activePlan.id}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          className="p-5 rounded-2xl bg-gradient-to-br from-[#161f33] to-[#111827] border border-violet-500/30 space-y-4 relative"
        >
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <span className="px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider bg-violet-500/20 text-violet-300 border border-violet-500/30">
                  {activePlan.difficulty}
                </span>
                <span className="text-xs text-slate-400">• {activePlan.durationMinutes} minutes</span>
                <span className="text-xs text-rose-400">• ~{activePlan.estimatedBurnCalories} kcal</span>
              </div>
              <h4 className="text-xl font-bold font-heading text-white">{activePlan.title}</h4>
              <p className="text-xs text-slate-300 max-w-xl">{activePlan.description}</p>
            </div>

            <button
              onClick={() => onStartWorkout(activePlan)}
              className="w-full sm:w-auto flex items-center justify-center gap-2 px-6 py-3 rounded-2xl logo-gradient-bg text-white font-extrabold text-xs shadow-lg hover:scale-105 transition-transform shrink-0"
            >
              <Play className="w-4 h-4 fill-white" />
              <span>Start Session (+150 XP)</span>
            </button>
          </div>

          {/* Reason Why Selected Callout Box */}
          <div className="p-3 rounded-xl bg-violet-500/10 border border-violet-500/20 text-xs text-violet-200 flex items-start gap-2">
            <HelpCircle className="w-4 h-4 text-violet-400 shrink-0 mt-0.5" />
            <span>
              <strong>Why this workout was generated for you:</strong> {selectionReason}
            </span>
          </div>

          {/* Exercise Preview Grid */}
          <div className="pt-2 grid grid-cols-2 sm:grid-cols-4 gap-2">
            {activePlan.exercises.map((ex) => (
              <div key={ex.id} className="p-2 rounded-xl bg-slate-900/60 border border-white/5 text-[11px]">
                <div className="font-semibold text-slate-200 truncate">{ex.name}</div>
                <div className="text-slate-400 text-[10px]">
                  {ex.sets} sets × {ex.reps} • {ex.restSeconds}s rest
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
};
