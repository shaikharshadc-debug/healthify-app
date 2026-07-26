import React from 'react';
import { useAuth } from '../../context/AuthContext';
import { UserPersona } from '../../types';
import { Sparkles, Shield, Heart, User, X, Code } from 'lucide-react';
import { motion } from 'framer-motion';

export const DevDemoModal: React.FC = () => {
  const { devDemoModalOpen, setDevDemoModalOpen, switchPersonaDev } = useAuth();

  if (!devDemoModalOpen) return null;

  const demoAccounts: { key: UserPersona; title: string; desc: string; icon: React.ReactNode; color: string }[] = [
    {
      key: 'standard',
      title: 'Alex Morgan (Standard Athlete)',
      desc: 'Standard Gym & Fitness DNA • 76.5 kg • Intermediate',
      icon: <User className="w-4 h-4 text-violet-400" />,
      color: 'border-violet-500/30 text-violet-300 bg-violet-500/10',
    },
    {
      key: 'warrior',
      title: 'Marcus Vance (Mythic Warlord)',
      desc: 'Gym Battles Leader • 88.0 kg • Advanced Strength',
      icon: <Shield className="w-4 h-4 text-emerald-400" />,
      color: 'border-emerald-500/30 text-emerald-300 bg-emerald-500/10',
    },
    {
      key: 'senior',
      title: 'Eleanor Vance (Senior Citizen)',
      desc: 'Elderly Wellness Mode • 62.0 kg • Joint Preservation',
      icon: <Heart className="w-4 h-4 text-rose-400" />,
      color: 'border-rose-500/30 text-rose-300 bg-rose-500/10',
    },
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-xl">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.95 }}
        className="w-full max-w-md glass-panel rounded-3xl border border-white/15 p-6 shadow-2xl relative"
      >
        <button
          onClick={() => setDevDemoModalOpen(false)}
          className="absolute top-4 right-4 p-2 rounded-xl bg-slate-800/80 text-slate-400 hover:text-white"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="flex items-center gap-2 mb-4">
          <div className="p-2 rounded-xl bg-amber-500/20 text-amber-300 border border-amber-500/40">
            <Code className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-base font-extrabold text-white">Developer Demo Accounts</h3>
            <p className="text-xs text-slate-400">Select a pre-configured account state for testing.</p>
          </div>
        </div>

        <div className="space-y-2">
          {demoAccounts.map((acc) => (
            <button
              key={acc.key}
              onClick={() => {
                switchPersonaDev(acc.key);
                setDevDemoModalOpen(false);
              }}
              className="w-full flex items-start gap-3 p-3 rounded-2xl bg-slate-900/80 border border-white/10 hover:border-violet-500/40 text-left transition-all"
            >
              <div className={`p-2 rounded-xl shrink-0 ${acc.color}`}>{acc.icon}</div>
              <div>
                <div className="text-xs font-bold text-slate-100">{acc.title}</div>
                <div className="text-[10px] text-slate-400 mt-0.5">{acc.desc}</div>
              </div>
            </button>
          ))}
        </div>
      </motion.div>
    </div>
  );
};
