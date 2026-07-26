import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { WorkoutPlan } from '../../types';
import { X, Check, Flame, Clock, Trophy, Play, Sparkles, HeartPulse, Sliders, ArrowRight, ShieldCheck } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface QuickActionModalProps {
  activeWorkoutPlan: WorkoutPlan | null;
  onClose: () => void;
}

export const QuickActionModal: React.FC<QuickActionModalProps> = ({ activeWorkoutPlan, onClose }) => {
  const { logWorkoutComplete } = useAuth();

  // Modal Step State: 'readiness_check' -> 'workout_checklist'
  const [modalStep, setModalStep] = useState<'readiness_check' | 'workout_checklist'>('readiness_check');

  // Daily Readiness Check Inputs
  const [sleepHours, setSleepHours] = useState<number>(7.5);
  const [sleepQuality, setSleepQuality] = useState<number>(4);
  const [fatigueLevel, setFatigueLevel] = useState<number>(3);
  const [stressLevel, setStressLevel] = useState<number>(3);
  const [muscleSoreness, setMuscleSoreness] = useState<number>(3);
  const [moodLevel, setMoodLevel] = useState<number>(4);
  const [restingHr, setRestingHr] = useState<string>('60');
  const [bloodPressure, setBloodPressure] = useState<string>('120/80');

  const [completedExercises, setCompletedExercises] = useState<Record<string, boolean>>({});

  if (!activeWorkoutPlan) return null;

  // Calculate Recovery Score (0-100), Stress Score, Energy Level
  const calculateReadiness = () => {
    let score = 80;
    if (sleepHours >= 8) score += 10;
    else if (sleepHours < 6) score -= 15;

    score += (sleepQuality - 3) * 4;
    score -= (stressLevel - 3) * 3;
    score -= (fatigueLevel - 3) * 3;
    score -= (muscleSoreness - 3) * 2;
    score += (moodLevel - 3) * 3;

    const recoveryScore = Math.max(15, Math.min(99, Math.round(score)));
    const stressScore = Math.min(100, Math.max(10, Math.round((stressLevel / 10) * 80 + (fatigueLevel / 10) * 20)));

    let adaptation = 'Medium Recovery: Recommend Normal Workout & Moderate Volume';
    let adaptationDetails = 'Your recovery is balanced. Proceed with target weights and standard rest intervals.';
    let statusColor = 'text-amber-400 border-amber-500/30 bg-amber-500/10';

    if (recoveryScore >= 75) {
      adaptation = 'High Recovery: Heavy Strength Training & Progressive Overload';
      adaptationDetails = 'Prime CNS readiness! Ideal day to attempt personal records and push progressive overload.';
      statusColor = 'text-emerald-400 border-emerald-500/30 bg-emerald-500/10';
    } else if (recoveryScore < 50) {
      adaptation = 'Low Recovery: Mobility, Light Cardio & Gentle Recovery Workout';
      adaptationDetails = 'Elevated fatigue detected. Rest intervals increased by 20% to prevent overtraining.';
      statusColor = 'text-rose-400 border-rose-500/30 bg-rose-500/10';
    }

    return { recoveryScore, stressScore, adaptation, adaptationDetails, statusColor };
  };

  const { recoveryScore, stressScore, adaptation, adaptationDetails, statusColor } = calculateReadiness();

  const toggleExercise = (id: string) => {
    setCompletedExercises((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const handleFinishWorkout = () => {
    logWorkoutComplete(activeWorkoutPlan.estimatedBurnCalories, activeWorkoutPlan.durationMinutes);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-xl">
      <motion.div
        initial={{ opacity: 0, scale: 0.92 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.92 }}
        className="w-full max-w-lg glass-panel rounded-3xl border border-white/10 p-6 shadow-2xl relative overflow-hidden"
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-xl bg-slate-800/80 text-slate-400 hover:text-white"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Step 1: Pre-Workout Daily Readiness Check */}
        {modalStep === 'readiness_check' && (
          <div className="space-y-5">
            <div className="text-center">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-violet-500/15 border border-violet-500/30 text-violet-300 text-xs font-semibold mb-2">
                <HeartPulse className="w-3.5 h-3.5" />
                <span>Pre-Workout Daily Readiness Check</span>
              </div>
              <h3 className="text-xl font-extrabold font-heading text-white">Assess Body Recovery</h3>
              <p className="text-xs text-slate-400 mt-1">
                Complete your quick readiness assessment to calibrate workout intensity and rest intervals.
              </p>
            </div>

            {/* Calculated Recovery Score Card */}
            <div className="p-4 rounded-2xl bg-slate-900/80 border border-white/10 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-14 h-14 rounded-2xl bg-violet-500/20 border border-violet-500/30 flex flex-col items-center justify-center">
                  <span className="text-lg font-black text-white">{recoveryScore}</span>
                  <span className="text-[8px] font-bold text-slate-400 uppercase">Score</span>
                </div>
                <div>
                  <div className="text-xs font-bold text-white">Recovery & Readiness Score</div>
                  <div className="text-[10px] text-slate-400">Stress Load: {stressScore}%</div>
                </div>
              </div>
              <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold border ${statusColor}`}>
                {recoveryScore >= 75 ? 'Ready To Push' : recoveryScore >= 50 ? 'Moderate Volume' : 'Light Recovery'}
              </span>
            </div>

            {/* Assessment Sliders */}
            <div className="grid grid-cols-2 gap-3 text-xs">
              <div className="p-2.5 rounded-xl bg-slate-900/60 border border-white/5 space-y-1">
                <div className="flex justify-between font-semibold">
                  <span className="text-slate-300">Sleep Hours:</span>
                  <span className="text-violet-300 font-bold">{sleepHours}h</span>
                </div>
                <input
                  type="range"
                  min="4"
                  max="11"
                  step="0.5"
                  value={sleepHours}
                  onChange={(e) => setSleepHours(Number(e.target.value))}
                  className="w-full accent-violet-500 cursor-pointer"
                />
              </div>

              <div className="p-2.5 rounded-xl bg-slate-900/60 border border-white/5 space-y-1">
                <div className="flex justify-between font-semibold">
                  <span className="text-slate-300">Sleep Quality (1-5):</span>
                  <span className="text-violet-300 font-bold">{sleepQuality}/5</span>
                </div>
                <input
                  type="range"
                  min="1"
                  max="5"
                  value={sleepQuality}
                  onChange={(e) => setSleepQuality(Number(e.target.value))}
                  className="w-full accent-violet-500 cursor-pointer"
                />
              </div>

              <div className="p-2.5 rounded-xl bg-slate-900/60 border border-white/5 space-y-1">
                <div className="flex justify-between font-semibold">
                  <span className="text-slate-300">Fatigue Level:</span>
                  <span className="text-amber-300 font-bold">{fatigueLevel}/10</span>
                </div>
                <input
                  type="range"
                  min="1"
                  max="10"
                  value={fatigueLevel}
                  onChange={(e) => setFatigueLevel(Number(e.target.value))}
                  className="w-full accent-amber-500 cursor-pointer"
                />
              </div>

              <div className="p-2.5 rounded-xl bg-slate-900/60 border border-white/5 space-y-1">
                <div className="flex justify-between font-semibold">
                  <span className="text-slate-300">Stress Level:</span>
                  <span className="text-rose-300 font-bold">{stressLevel}/10</span>
                </div>
                <input
                  type="range"
                  min="1"
                  max="10"
                  value={stressLevel}
                  onChange={(e) => setStressLevel(Number(e.target.value))}
                  className="w-full accent-rose-500 cursor-pointer"
                />
              </div>
            </div>

            {/* Adaptation Result Callout Box */}
            <div className="p-3 rounded-2xl bg-violet-500/10 border border-violet-500/20 text-xs text-violet-200 space-y-1">
              <div className="font-bold text-white flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-violet-400" />
                <span>Workout Adaptation: {adaptation}</span>
              </div>
              <p className="text-[11px] text-slate-300">{adaptationDetails}</p>
            </div>

            <button
              onClick={() => setModalStep('workout_checklist')}
              className="w-full py-3.5 rounded-2xl logo-gradient-bg text-white font-extrabold text-xs shadow-lg hover:scale-[1.02] transition-transform flex items-center justify-center gap-2"
            >
              <span>Confirm Readiness & Start Exercises</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        )}

        {/* Step 2: Active Workout Session Checklist */}
        {modalStep === 'workout_checklist' && (
          <div className="space-y-4">
            <div>
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-violet-500/15 border border-violet-500/30 text-violet-300 text-xs font-semibold mb-2">
                <Play className="w-3.5 h-3.5 fill-violet-300" />
                <span>Active Workout Tracker</span>
              </div>
              <h3 className="text-xl font-extrabold font-heading text-white">{activeWorkoutPlan.title}</h3>
              <div className="flex items-center gap-3 text-xs text-slate-400 mt-1">
                <span className="flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5 text-violet-400" /> {activeWorkoutPlan.durationMinutes} min
                </span>
                <span className="flex items-center gap-1">
                  <Flame className="w-3.5 h-3.5 text-rose-400" /> ~{activeWorkoutPlan.estimatedBurnCalories} kcal
                </span>
                <span className="flex items-center gap-1 text-amber-400 font-bold">
                  <Trophy className="w-3.5 h-3.5" /> +150 XP
                </span>
              </div>
            </div>

            {/* Exercises Checklist */}
            <div className="space-y-2 max-h-60 overflow-y-auto pr-1">
              {activeWorkoutPlan.exercises.map((ex) => {
                const isChecked = !!completedExercises[ex.id];
                return (
                  <div
                    key={ex.id}
                    onClick={() => toggleExercise(ex.id)}
                    className={`p-3 rounded-2xl border cursor-pointer transition-all flex items-center justify-between ${
                      isChecked
                        ? 'bg-emerald-500/15 border-emerald-500/40 text-emerald-200'
                        : 'bg-slate-900/60 border-white/5 text-slate-300 hover:bg-white/5'
                    }`}
                  >
                    <div>
                      <div className="text-xs font-bold">{ex.name}</div>
                      <div className="text-[10px] text-slate-400">
                        {ex.sets} sets × {ex.reps} • Rest: {ex.restSeconds}s
                      </div>
                    </div>
                    <div
                      className={`w-5 h-5 rounded-lg border flex items-center justify-center transition-colors ${
                        isChecked ? 'bg-emerald-500 border-emerald-500 text-black' : 'border-white/20'
                      }`}
                    >
                      {isChecked && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Complete Workout Button */}
            <button
              onClick={handleFinishWorkout}
              className="w-full py-3.5 rounded-2xl logo-gradient-bg text-white font-extrabold text-xs shadow-lg hover:scale-[1.02] transition-transform flex items-center justify-center gap-2"
            >
              <Sparkles className="w-4 h-4 text-amber-300" />
              <span>Complete Session & Claim +150 XP</span>
            </button>
          </div>
        )}
      </motion.div>
    </div>
  );
};
