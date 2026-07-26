import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { AdvancedRecoveryInputs } from '../../types';
import { HeartPulse, Moon, Activity, ShieldAlert, Sparkles, Sliders, RefreshCw, CheckCircle2, Zap } from 'lucide-react';
import { motion } from 'framer-motion';

export const RecoveryView: React.FC = () => {
  const { user } = useAuth();
  const [inputs, setInputs] = useState<AdvancedRecoveryInputs>(user.recoveryInputs);

  const updateInput = <K extends keyof AdvancedRecoveryInputs>(key: K, val: number) => {
    setInputs((prev) => ({ ...prev, [key]: val }));
  };

  // Comprehensive 8-input WHOOP-grade Recovery Calculation Engine
  const calculateScores = () => {
    let base = 80;

    // Sleep factor
    if (inputs.sleepHours >= 8) base += 10;
    else if (inputs.sleepHours < 6) base -= 15;

    base += (inputs.sleepQuality - 3) * 4;

    // Resting HR & BP factor
    if (inputs.restingHr < 60) base += 5;
    else if (inputs.restingHr > 75) base -= 10;

    // Stress & Fatigue penalties
    base -= (inputs.stressLevel - 3) * 3;
    base -= (inputs.fatigueLevel - 3) * 3;
    base -= (inputs.muscleSoreness - 3) * 2;
    base += (inputs.moodLevel - 3) * 3;

    const recoveryScore = Math.max(12, Math.min(99, Math.round(base)));
    const stressScore = Math.min(100, Math.max(10, Math.round((inputs.stressLevel / 10) * 80 + (inputs.fatigueLevel / 10) * 20)));

    let status: 'READY TO TRAIN' | 'MODERATE FATIGUE' | 'REST NEEDED' = 'READY TO TRAIN';
    let explanation = 'Your body appears ready for moderate-to-heavy strength training today.';
    let color = 'text-emerald-400';

    if (recoveryScore < 50) {
      status = 'REST NEEDED';
      explanation = 'Systemic fatigue and elevated stress detected. Prioritize sleep, hydration, and light stretching today.';
      color = 'text-rose-400';
    } else if (recoveryScore < 75) {
      status = 'MODERATE FATIGUE';
      explanation = 'Moderate readiness baseline. Recommended focus: Zone-2 cardio or controlled weight hypertrophy.';
      color = 'text-amber-400';
    }

    return { recoveryScore, stressScore, status, explanation, color };
  };

  const { recoveryScore, stressScore, status, explanation, color } = calculateScores();

  return (
    <div className="space-y-6 pb-16 max-w-4xl mx-auto">
      {/* Header Banner */}
      <div className="glass-panel p-6 rounded-3xl border border-white/10 relative overflow-hidden shadow-2xl">
        <div className="flex items-center gap-3">
          <div className="p-3 rounded-2xl bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
            <HeartPulse className="w-6 h-6" />
          </div>
          <div>
            <h1 className="text-2xl font-extrabold font-heading text-white">WHOOP-Style Stress & Recovery Engine</h1>
            <p className="text-xs text-slate-300">
              Biometric readiness assessment integrating sleep quality, blood pressure, resting HR, fatigue, and muscle soreness.
            </p>
          </div>
        </div>
      </div>

      {/* Large Animated Score Display */}
      <div className="glass-panel p-8 rounded-3xl border border-white/10 text-center space-y-4 relative overflow-hidden">
        <div className="flex justify-center items-center gap-6">
          <div className="w-36 h-36 rounded-full bg-slate-900 border-4 border-violet-500/40 flex flex-col items-center justify-center shadow-[0_0_40px_rgba(139,92,246,0.25)]">
            <span className="text-4xl font-black font-heading text-white">{recoveryScore}</span>
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-0.5">Recovery Score</span>
          </div>

          <div className="w-28 h-28 rounded-full bg-slate-900 border-4 border-rose-500/30 flex flex-col items-center justify-center shadow-lg">
            <span className="text-2xl font-black font-heading text-rose-400">{stressScore}%</span>
            <span className="text-[9px] font-bold text-slate-400 uppercase tracking-widest mt-0.5">Stress Load</span>
          </div>
        </div>

        <div>
          <span className={`px-4 py-1 rounded-full text-xs font-black uppercase tracking-wider bg-slate-900 border border-white/10 ${color}`}>
            {status}
          </span>
          <p className="text-xs sm:text-sm text-slate-200 max-w-lg mx-auto mt-2 leading-relaxed font-medium">
            "{explanation}"
          </p>
        </div>
      </div>

      {/* 8 Biometric Inputs Form */}
      <div className="glass-panel p-6 rounded-3xl border border-white/10 space-y-6">
        <h3 className="text-base font-bold text-white flex items-center gap-2">
          <Sliders className="w-4 h-4 text-violet-400" />
          <span>Biometric & Perception Slider Controls</span>
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
          {/* Sleep Hours */}
          <div className="p-3 rounded-2xl bg-slate-900/60 border border-white/5 space-y-1">
            <div className="flex justify-between font-semibold">
              <span className="text-slate-300">Sleep Duration:</span>
              <span className="text-violet-300 font-bold">{inputs.sleepHours} Hours</span>
            </div>
            <input
              type="range"
              min="4"
              max="11"
              step="0.5"
              value={inputs.sleepHours}
              onChange={(e) => updateInput('sleepHours', Number(e.target.value))}
              className="w-full accent-violet-500 cursor-pointer"
            />
          </div>

          {/* Sleep Quality */}
          <div className="p-3 rounded-2xl bg-slate-900/60 border border-white/5 space-y-1">
            <div className="flex justify-between font-semibold">
              <span className="text-slate-300">Sleep Quality (1-5):</span>
              <span className="text-violet-300 font-bold">{inputs.sleepQuality} / 5</span>
            </div>
            <input
              type="range"
              min="1"
              max="5"
              value={inputs.sleepQuality}
              onChange={(e) => updateInput('sleepQuality', Number(e.target.value))}
              className="w-full accent-violet-500 cursor-pointer"
            />
          </div>

          {/* Resting Heart Rate */}
          <div className="p-3 rounded-2xl bg-slate-900/60 border border-white/5 space-y-1">
            <div className="flex justify-between font-semibold">
              <span className="text-slate-300">Resting Heart Rate:</span>
              <span className="text-emerald-300 font-bold">{inputs.restingHr} BPM</span>
            </div>
            <input
              type="range"
              min="45"
              max="90"
              value={inputs.restingHr}
              onChange={(e) => updateInput('restingHr', Number(e.target.value))}
              className="w-full accent-emerald-500 cursor-pointer"
            />
          </div>

          {/* Blood Pressure Sys */}
          <div className="p-3 rounded-2xl bg-slate-900/60 border border-white/5 space-y-1">
            <div className="flex justify-between font-semibold">
              <span className="text-slate-300">Blood Pressure (Systolic):</span>
              <span className="text-sky-300 font-bold">{inputs.bloodPressureSys} mmHg</span>
            </div>
            <input
              type="range"
              min="95"
              max="150"
              value={inputs.bloodPressureSys}
              onChange={(e) => updateInput('bloodPressureSys', Number(e.target.value))}
              className="w-full accent-sky-500 cursor-pointer"
            />
          </div>

          {/* Fatigue Level */}
          <div className="p-3 rounded-2xl bg-slate-900/60 border border-white/5 space-y-1">
            <div className="flex justify-between font-semibold">
              <span className="text-slate-300">Fatigue Level (1-10):</span>
              <span className="text-amber-300 font-bold">{inputs.fatigueLevel} / 10</span>
            </div>
            <input
              type="range"
              min="1"
              max="10"
              value={inputs.fatigueLevel}
              onChange={(e) => updateInput('fatigueLevel', Number(e.target.value))}
              className="w-full accent-amber-500 cursor-pointer"
            />
          </div>

          {/* Stress Level */}
          <div className="p-3 rounded-2xl bg-slate-900/60 border border-white/5 space-y-1">
            <div className="flex justify-between font-semibold">
              <span className="text-slate-300">Perceived Stress (1-10):</span>
              <span className="text-rose-300 font-bold">{inputs.stressLevel} / 10</span>
            </div>
            <input
              type="range"
              min="1"
              max="10"
              value={inputs.stressLevel}
              onChange={(e) => updateInput('stressLevel', Number(e.target.value))}
              className="w-full accent-rose-500 cursor-pointer"
            />
          </div>

          {/* Mood Level */}
          <div className="p-3 rounded-2xl bg-slate-900/60 border border-white/5 space-y-1">
            <div className="flex justify-between font-semibold">
              <span className="text-slate-300">Mood Level (1-5):</span>
              <span className="text-teal-300 font-bold">{inputs.moodLevel} / 5</span>
            </div>
            <input
              type="range"
              min="1"
              max="5"
              value={inputs.moodLevel}
              onChange={(e) => updateInput('moodLevel', Number(e.target.value))}
              className="w-full accent-teal-500 cursor-pointer"
            />
          </div>

          {/* Muscle Soreness */}
          <div className="p-3 rounded-2xl bg-slate-900/60 border border-white/5 space-y-1">
            <div className="flex justify-between font-semibold">
              <span className="text-slate-300">Muscle Soreness (1-10):</span>
              <span className="text-indigo-300 font-bold">{inputs.muscleSoreness} / 10</span>
            </div>
            <input
              type="range"
              min="1"
              max="10"
              value={inputs.muscleSoreness}
              onChange={(e) => updateInput('muscleSoreness', Number(e.target.value))}
              className="w-full accent-indigo-500 cursor-pointer"
            />
          </div>
        </div>
      </div>

      {/* Wellness Disclaimer */}
      <div className="p-4 rounded-2xl bg-amber-500/10 border border-amber-500/25 flex items-start gap-3 text-xs text-amber-200/90">
        <ShieldAlert className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
        <span>
          <strong>Wellness Disclaimer:</strong> The Stress & Recovery Score provides automated wellness guidance based on your inputs and is not intended to diagnose, treat, or prevent any medical condition.
        </span>
      </div>
    </div>
  );
};
