import React from 'react';
import { Heart, ShieldAlert, Sparkles, CheckCircle } from 'lucide-react';

export const ElderlyWellnessBanner: React.FC = () => {
  return (
    <div className="p-5 rounded-3xl bg-gradient-to-br from-rose-950/40 via-slate-900/90 to-[#181124] border border-rose-500/30 shadow-2xl relative overflow-hidden space-y-3">
      <div className="flex items-center gap-3">
        <div className="p-2.5 rounded-2xl bg-rose-500/20 border border-rose-500/40 text-rose-300">
          <Heart className="w-6 h-6 fill-rose-500" />
        </div>
        <div>
          <div className="flex items-center gap-2">
            <h3 className="text-lg font-bold font-heading text-white">Elderly Safe Mobility & Vitality Mode</h3>
            <span className="px-2 py-0.5 rounded-full bg-rose-500/20 text-rose-300 text-[10px] font-bold border border-rose-500/30">
              Active Protocol
            </span>
          </div>
          <p className="text-xs text-slate-300">
            Tailored specifically for senior citizens and low-impact active recovery with zero high-stress joint loads.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 pt-2 text-xs">
        <div className="p-2.5 rounded-xl bg-slate-900/70 border border-white/5 flex items-center gap-2 text-rose-200">
          <CheckCircle className="w-4 h-4 text-rose-400 shrink-0" />
          <span>Chair & Support Wall Exercises</span>
        </div>
        <div className="p-2.5 rounded-xl bg-slate-900/70 border border-white/5 flex items-center gap-2 text-rose-200">
          <CheckCircle className="w-4 h-4 text-rose-400 shrink-0" />
          <span>Heart Rate Zone 1-2 Pacing</span>
        </div>
        <div className="p-2.5 rounded-xl bg-slate-900/70 border border-white/5 flex items-center gap-2 text-rose-200">
          <CheckCircle className="w-4 h-4 text-rose-400 shrink-0" />
          <span>Joint Lubrication Routines</span>
        </div>
      </div>

      {/* Clear Medical Disclaimer */}
      <div className="p-3 rounded-2xl bg-amber-500/10 border border-amber-500/25 flex items-start gap-2.5 text-[11px] text-amber-200/90">
        <ShieldAlert className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
        <span>
          <strong>Important Medical Disclaimer:</strong> The Elderly Wellness recommendations provided by Healthify are for informational and vitality promotion purposes only. They do not constitute professional medical advice, diagnosis, or treatment. Always consult with a qualified physician before starting any new exercise routine.
        </span>
      </div>
    </div>
  );
};
