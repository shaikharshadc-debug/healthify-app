import React, { useState } from 'react';
import { MOCK_WORKOUT_PLANS } from '../../data/mockData';
import { WorkoutPlan } from '../../types';
import { QuickActionModal } from '../dashboard/QuickActionModal';
import { Dumbbell, Flame, Clock, Heart, Play, Sparkles, Filter, ChevronRight } from 'lucide-react';
import { motion } from 'framer-motion';

export const WorkoutsView: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [activeWorkoutModal, setActiveWorkoutModal] = useState<WorkoutPlan | null>(null);

  const categories = [
    { id: 'all', label: 'All Plans' },
    { id: 'strength', label: 'Strength & Hypertrophy' },
    { id: 'hiit', label: 'HIIT & Metabolic' },
    { id: 'cardio', label: 'Cardio & Sprint' },
    { id: 'elderly_mobility', label: 'Elderly Mobility & Safety' },
  ];

  const filteredPlans = MOCK_WORKOUT_PLANS.filter((plan) =>
    selectedCategory === 'all' ? true : plan.category === selectedCategory
  );

  return (
    <div className="space-y-6 pb-12">
      {/* Header Banner */}
      <div className="glass-panel p-6 rounded-3xl border border-white/10 relative overflow-hidden shadow-2xl">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-violet-500/15 border border-violet-500/30 text-violet-300 text-xs font-semibold mb-2">
              <Dumbbell className="w-3.5 h-3.5" />
              <span>Adaptive Exercise Library</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-black font-heading text-white">Intelligent Workout Plans</h1>
            <p className="text-xs sm:text-sm text-slate-300 mt-1">
              Select a specialized plan calibrated to your equipment, goals, and mobility level.
            </p>
          </div>
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-none">
        {categories.map((cat) => (
          <button
            key={cat.id}
            onClick={() => setSelectedCategory(cat.id)}
            className={`px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all ${
              selectedCategory === cat.id
                ? 'bg-violet-600 text-white shadow-lg shadow-violet-500/20'
                : 'bg-slate-900/80 border border-white/10 text-slate-400 hover:text-slate-200'
            }`}
          >
            {cat.label}
          </button>
        ))}
      </div>

      {/* Workout Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filteredPlans.map((plan) => (
          <motion.div
            key={plan.id}
            whileHover={{ y: -3 }}
            className="glass-panel-interactive p-5 rounded-3xl border border-white/10 relative flex flex-col justify-between"
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider bg-violet-500/20 text-violet-300 border border-violet-500/30">
                  {plan.difficulty}
                </span>
                <span className="text-xs text-slate-400">{plan.category.replace('_', ' ').toUpperCase()}</span>
              </div>

              <h3 className="text-lg font-bold font-heading text-white">{plan.title}</h3>
              <p className="text-xs text-slate-300 leading-relaxed">{plan.description}</p>

              <div className="flex items-center gap-4 text-xs text-slate-400 pt-1">
                <span className="flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5 text-violet-400" /> {plan.durationMinutes} min
                </span>
                <span className="flex items-center gap-1 text-rose-400 font-semibold">
                  <Flame className="w-3.5 h-3.5" /> ~{plan.estimatedBurnCalories} kcal
                </span>
              </div>

              {/* Equipment badges */}
              <div className="flex flex-wrap gap-1.5 pt-1">
                {plan.equipmentRequired.map((eq, i) => (
                  <span key={i} className="px-2 py-0.5 rounded-lg bg-slate-900/80 border border-white/5 text-[10px] text-slate-400">
                    {eq}
                  </span>
                ))}
              </div>
            </div>

            <button
              onClick={() => setActiveWorkoutModal(plan)}
              className="mt-5 w-full py-3 rounded-2xl logo-gradient-bg text-white font-extrabold text-xs shadow-lg flex items-center justify-center gap-2 hover:scale-[1.02] transition-transform"
            >
              <Play className="w-3.5 h-3.5 fill-white" />
              <span>Launch Session (+150 XP)</span>
            </button>
          </motion.div>
        ))}
      </div>

      {/* Active Workout Session Modal */}
      {activeWorkoutModal && (
        <QuickActionModal activeWorkoutPlan={activeWorkoutModal} onClose={() => setActiveWorkoutModal(null)} />
      )}
    </div>
  );
};
