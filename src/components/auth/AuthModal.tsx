import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { Logo } from '../brand/Logo';
import { X, Lock, Mail, User, Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';

export const AuthModal: React.FC = () => {
  const { loginModalOpen, setLoginModalOpen, loginUser, registerUser } = useAuth();
  const [isRegister, setIsRegister] = useState(false);
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  if (!loginModalOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    setTimeout(() => {
      setIsLoading(false);
      if (isRegister) {
        registerUser(fullName || 'New Athlete', email, password);
      } else {
        loginUser(email, password);
      }
    }, 600);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-xl">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.95 }}
        className="w-full max-w-md glass-panel rounded-3xl border border-white/10 p-6 sm:p-8 shadow-2xl relative"
      >
        <button
          onClick={() => setLoginModalOpen(false)}
          className="absolute top-4 right-4 p-2 rounded-xl bg-slate-800/80 text-slate-400 hover:text-white"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="text-center mb-6">
          <Logo size="lg" className="justify-center mb-3" />
          <h3 className="text-xl font-extrabold font-heading text-white">
            {isRegister ? 'Create Your Healthify Account' : 'Sign In to Healthify'}
          </h3>
          <p className="text-xs text-slate-400 mt-1">
            {isRegister
              ? 'Join thousands of athletes and gym warriors competing daily.'
              : 'Sign in to access your adaptive workouts and fitness command center.'}
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {isRegister && (
            <div>
              <label className="text-xs font-semibold text-slate-300 block mb-1">Full Name</label>
              <div className="relative">
                <User className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
                <input
                  type="text"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="e.g. Alex Morgan"
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-900/80 border border-white/10 text-xs text-white placeholder-slate-500 focus:border-violet-500 outline-none"
                  required
                />
              </div>
            </div>
          )}

          <div>
            <label className="text-xs font-semibold text-slate-300 block mb-1">Email Address</label>
            <div className="relative">
              <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="athlete@healthify.app"
                className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-900/80 border border-white/10 text-xs text-white placeholder-slate-500 focus:border-violet-500 outline-none"
                required
              />
            </div>
          </div>

          <div>
            <label className="text-xs font-semibold text-slate-300 block mb-1">Password</label>
            <div className="relative">
              <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••••••"
                className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-900/80 border border-white/10 text-xs text-white placeholder-slate-500 focus:border-violet-500 outline-none"
                required
              />
            </div>
          </div>

          {/* Social Sign In Simulation */}
          <div className="pt-1">
            <button
              type="button"
              onClick={() => loginUser('google_user@healthify.app', 'social')}
              className="w-full py-2.5 rounded-xl bg-slate-900 border border-white/10 text-slate-200 text-xs font-semibold hover:bg-slate-800 transition-all flex items-center justify-center gap-2"
            >
              <span>Continue with Google</span>
            </button>
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className="w-full py-3 rounded-xl logo-gradient-bg text-white font-extrabold text-xs shadow-lg hover:opacity-95 transition-opacity flex items-center justify-center gap-2"
          >
            {isLoading ? (
              <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
            ) : isRegister ? (
              'Create Account & Start Setup'
            ) : (
              'Sign In'
            )}
          </button>
        </form>

        <div className="mt-4 pt-4 border-t border-white/10 text-center">
          <button
            onClick={() => setIsRegister(!isRegister)}
            className="text-xs text-violet-400 font-semibold hover:underline"
          >
            {isRegister ? 'Already have an account? Sign In' : "Don't have an account? Sign Up"}
          </button>
        </div>
      </motion.div>
    </div>
  );
};
