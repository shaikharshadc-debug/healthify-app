import React from 'react';
import { useAuth } from '../../context/AuthContext';
import { Flame, Clock, Droplets, HeartPulse, Plus } from 'lucide-react';
import { motion } from 'framer-motion';

export const ProgressMatrix: React.FC = () => {
  const { user, logWater } = useAuth();
  const { metrics } = user;

  const calPercent = Math.min(100, Math.round((metrics.caloriesBurnedToday / metrics.targetCalories) * 100));
  const minPercent = Math.min(100, Math.round((metrics.activeMinutesToday / metrics.targetMinutes) * 100));
  const waterPercent = Math.min(100, Math.round((metrics.waterIntakeLiters / metrics.targetWaterLiters) * 100));

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
      {/* Calories Card */}
      <motion.div
        whileHover={{ y: -2 }}
        className="p-4 rounded-2xl bg-gradient-to-br from-slate-900/90 to-[#131b2e] border border-white/10 shadow-lg relative overflow-hidden"
      >
        <div className="flex items-center justify-between mb-3">
          <div className="p-2 rounded-xl bg-rose-500/15 border border-rose-500/30 text-rose-400">
            <Flame className="w-5 h-5 fill-rose-500/20" />
          </div>
          <span className="text-[10px] font-extrabold uppercase px-2 py-0.5 rounded-full bg-rose-500/10 text-rose-300">
            {calPercent}% Target
          </span>
        </div>
        <div className="text-2xl font-black font-heading text-white">{metrics.caloriesBurnedToday}</div>
        <div className="text-xs text-slate-400 mt-0.5">Burned of {metrics.targetCalories} kcal</div>

        <div className="w-full h-1.5 rounded-full bg-slate-800 mt-3 overflow-hidden">
          <div className="h-full bg-gradient-to-r from-rose-500 to-amber-500 transition-all duration-500" style={{ width: `${calPercent}%` }} />
        </div>
      </motion.div>

      {/* Active Workout Minutes Card */}
      <motion.div
        whileHover={{ y: -2 }}
        className="p-4 rounded-2xl bg-gradient-to-br from-slate-900/90 to-[#131b2e] border border-white/10 shadow-lg relative overflow-hidden"
      >
        <div className="flex items-center justify-between mb-3">
          <div className="p-2 rounded-xl bg-violet-500/15 border border-violet-500/30 text-violet-400">
            <Clock className="w-5 h-5" />
          </div>
          <span className="text-[10px] font-extrabold uppercase px-2 py-0.5 rounded-full bg-violet-500/10 text-violet-300">
            {minPercent}% Target
          </span>
        </div>
        <div className="text-2xl font-black font-heading text-white">{metrics.activeMinutesToday} <span className="text-xs text-slate-400 font-normal">min</span></div>
        <div className="text-xs text-slate-400 mt-0.5">Goal: {metrics.targetMinutes} minutes</div>

        <div className="w-full h-1.5 rounded-full bg-slate-800 mt-3 overflow-hidden">
          <div className="h-full bg-gradient-to-r from-violet-500 to-indigo-500 transition-all duration-500" style={{ width: `${minPercent}%` }} />
        </div>
      </motion.div>

      {/* Water Hydration Card with Quick Log */}
      <motion.div
        whileHover={{ y: -2 }}
        className="p-4 rounded-2xl bg-gradient-to-br from-slate-900/90 to-[#131b2e] border border-white/10 shadow-lg relative overflow-hidden"
      >
        <div className="flex items-center justify-between mb-3">
          <div className="p-2 rounded-xl bg-sky-500/15 border border-sky-500/30 text-sky-400">
            <Droplets className="w-5 h-5" />
          </div>
          <button
            onClick={() => logWater(0.25)}
            className="flex items-center gap-1 px-2 py-0.5 rounded-full bg-sky-500/20 hover:bg-sky-500/30 border border-sky-500/40 text-sky-300 text-[10px] font-bold transition-all"
            title="Add 250ml water"
          >
            <Plus className="w-3 h-3" />
            <span>+250ml</span>
          </button>
        </div>
        <div className="text-2xl font-black font-heading text-white">{metrics.waterIntakeLiters} <span className="text-xs text-slate-400 font-normal">L</span></div>
        <div className="text-xs text-slate-400 mt-0.5">Target: {metrics.targetWaterLiters} Liters</div>

        <div className="w-full h-1.5 rounded-full bg-slate-800 mt-3 overflow-hidden">
          <div className="h-full bg-gradient-to-r from-sky-500 to-teal-400 transition-all duration-500" style={{ width: `${waterPercent}%` }} />
        </div>
      </motion.div>

      {/* Sleep & Stress Recovery Card */}
      <motion.div
        whileHover={{ y: -2 }}
        className="p-4 rounded-2xl bg-gradient-to-br from-slate-900/90 to-[#131b2e] border border-white/10 shadow-lg relative overflow-hidden"
      >
        <div className="flex items-center justify-between mb-3">
          <div className="p-2 rounded-xl bg-emerald-500/15 border border-emerald-500/30 text-emerald-400">
            <HeartPulse className="w-5 h-5" />
          </div>
          <span className="text-[10px] font-extrabold uppercase px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-300">
            Optimal
          </span>
        </div>
        <div className="text-2xl font-black font-heading text-white">{metrics.recoveryScorePercent}%</div>
        <div className="text-xs text-slate-400 mt-0.5">Recovery & Readiness Score</div>

        <div className="w-full h-1.5 rounded-full bg-slate-800 mt-3 overflow-hidden">
          <div className="h-full bg-gradient-to-r from-emerald-500 to-teal-300 transition-all duration-500" style={{ width: `${metrics.recoveryScorePercent}%` }} />
        </div>
      </motion.div>
    </div>
  );
};
