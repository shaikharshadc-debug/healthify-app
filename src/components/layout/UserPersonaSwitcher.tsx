import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { UserPersona } from '../../types';
import { User, Shield, Heart, Sparkles, ChevronDown } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export const UserPersonaSwitcher: React.FC = () => {
  const { user, switchPersonaDev } = useAuth();
  const [isOpen, setIsOpen] = useState(false);

  const personas: { key: UserPersona; title: string; desc: string; icon: React.ReactNode; color: string }[] = [
    {
      key: 'standard',
      title: 'Alex Morgan (Athlete)',
      desc: 'Standard Gym & Fitness DNA',
      icon: <User className="w-4 h-4 text-violet-400" />,
      color: 'border-violet-500/30 text-violet-300 bg-violet-500/10',
    },
    {
      key: 'warrior',
      title: 'Marcus Vance (Warlord)',
      desc: 'Gym Battles & High XP Competitor',
      icon: <Shield className="w-4 h-4 text-emerald-400" />,
      color: 'border-emerald-500/30 text-emerald-300 bg-emerald-500/10',
    },
    {
      key: 'senior',
      title: 'Eleanor Vance (Senior)',
      desc: 'Elderly Wellness & Joint Safety',
      icon: <Heart className="w-4 h-4 text-rose-400" />,
      color: 'border-rose-500/30 text-rose-300 bg-rose-500/10',
    },
  ];

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-slate-900/80 border border-white/10 hover:border-violet-500/40 transition-all text-xs font-medium text-slate-300"
        title="Switch test persona"
      >
        <Sparkles className="w-3.5 h-3.5 text-violet-400 animate-pulse" />
        <span className="hidden sm:inline">Persona:</span>
        <span className="font-semibold text-white">{user.name.split(' ')[0]}</span>
        <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`} />
      </button>

      <AnimatePresence>
        {isOpen && (
          <>
            <div className="fixed inset-0 z-40" onClick={() => setIsOpen(false)} />
            <motion.div
              initial={{ opacity: 0, y: 8, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 8, scale: 0.95 }}
              className="absolute right-0 mt-2 w-64 p-2 rounded-2xl bg-[#111827] border border-white/10 shadow-2xl z-50 backdrop-blur-xl"
            >
              <div className="px-3 py-2 text-[10px] font-semibold text-slate-400 uppercase tracking-wider">
                Dev Test Persona
              </div>
              <div className="space-y-1">
                {personas.map((p) => (
                  <button
                    key={p.key}
                    onClick={() => {
                      switchPersonaDev(p.key);
                      setIsOpen(false);
                    }}
                    className={`w-full flex items-start gap-2.5 p-2.5 rounded-xl text-left transition-all ${
                      user.persona === p.key ? 'bg-violet-600/20 border border-violet-500/30' : 'hover:bg-white/5'
                    }`}
                  >
                    <div className={`p-1.5 rounded-lg ${p.color}`}>{p.icon}</div>
                    <div>
                      <div className="text-xs font-bold text-slate-100">{p.title}</div>
                      <div className="text-[10px] text-slate-400">{p.desc}</div>
                    </div>
                  </button>
                ))}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
};
