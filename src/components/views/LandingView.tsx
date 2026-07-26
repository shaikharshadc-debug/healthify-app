import React, { useState, useRef, Suspense, lazy, Component, ErrorInfo, ReactNode } from 'react';
import { Logo } from '../brand/Logo';
import { Button } from '../ui/Button';
import { Sparkles, Activity, Dumbbell, Flame, HeartPulse, ChevronRight, CheckCircle2, Shield, Trophy } from 'lucide-react';
import { motion } from 'framer-motion';

// Safe Error Boundary to catch any 3D WebGL or Spline runtime errors gracefully
interface ErrorBoundaryProps {
  children: ReactNode;
  fallback: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
}

class SafeErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  public state: ErrorBoundaryState = {
    hasError: false,
  };

  public static getDerivedStateFromError(_: Error): ErrorBoundaryState {
    return { hasError: true };
  }

  public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.warn('Spline 3D Scene safely caught runtime error, using 3D Visual fallback:', error);
  }

  public render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

// Lazy load Spline to ensure smooth initial load performance with fallback
const Spline = lazy(() =>
  import('@splinetool/react-spline').catch((err) => {
    console.warn('Failed to load Spline module, falling back to 3D visual graphics:', err);
    return { default: () => null } as any;
  })
);

interface LandingViewProps {
  onEnterApp: () => void;
  onOpenAuth: () => void;
}

export const LandingView: React.FC<LandingViewProps> = ({ onEnterApp, onOpenAuth }) => {
  const [mousePosition, setMousePosition] = useState({ x: 150, y: 150 });
  const animFrameRef = useRef<number | null>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const target = e.currentTarget;
    const clientX = e.clientX;
    const clientY = e.clientY;

    if (animFrameRef.current) cancelAnimationFrame(animFrameRef.current);

    animFrameRef.current = requestAnimationFrame(() => {
      if (!target) return;
      const rect = target.getBoundingClientRect();
      setMousePosition({
        x: Math.max(0, Math.round(clientX - rect.left)),
        y: Math.max(0, Math.round(clientY - rect.top)),
      });
    });
  };

  const Visual3DFallback = (
    <div className="w-full h-full flex flex-col items-center justify-center text-center p-6 relative">
      <motion.div
        animate={{ y: [0, -10, 0] }}
        transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
        className="w-32 h-32 rounded-full bg-gradient-to-tr from-slate-900 via-slate-800 to-indigo-950 border-2 border-violet-500/50 flex items-center justify-center text-6xl shadow-[0_0_60px_rgba(139,92,246,0.4)] mb-4 relative"
      >
        <span>🏋️</span>
        <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-emerald-400 border-2 border-slate-950 animate-ping" />
      </motion.div>
      <div className="text-base font-black text-white uppercase tracking-wider">Healthify AI Fitness Coach</div>
      <div className="text-xs text-violet-300 mt-1 font-medium max-w-xs">
        Interactive Biometric Readiness & Personalized Training Engine
      </div>
    </div>
  );

  return (
    <div className="space-y-16 pb-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 selection:bg-rose-500 selection:text-white">
      {/* Premium Split Hero Section */}
      <section className="relative pt-6 sm:pt-12 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
        {/* Glow backdrop */}
        <div className="absolute top-1/3 left-1/4 -translate-x-1/2 -translate-y-1/2 w-[550px] h-[550px] logo-gradient-bg opacity-15 rounded-full blur-[130px] pointer-events-none" />

        {/* LEFT COLUMN: Content & Value Proposition */}
        <div className="lg:col-span-6 space-y-6 text-left relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-violet-500/15 border border-violet-500/30 text-violet-300 text-xs font-semibold"
          >
            <Sparkles className="w-4 h-4 text-violet-400 animate-pulse" />
            <span>Next-Generation AI Fitness Platform</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-4xl sm:text-6xl font-black font-heading text-white tracking-tight leading-[1.08]"
          >
            Train Smarter. <br />
            Recover Better. <br />
            <span className="logo-gradient-text">Become Stronger.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-base sm:text-lg text-slate-300 max-w-xl leading-relaxed"
          >
            AI-powered fitness coaching that adapts to your body, goals, and lifestyle.
          </motion.p>

          {/* Animated Statistics Badges */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.25 }}
            className="flex flex-wrap gap-2 pt-1"
          >
            <span className="px-3.5 py-1.5 rounded-xl bg-slate-900/90 border border-white/10 text-xs font-bold text-slate-200 flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-violet-400" /> 95% Personalized
            </span>
            <span className="px-3.5 py-1.5 rounded-xl bg-slate-900/90 border border-white/10 text-xs font-bold text-slate-200 flex items-center gap-1.5">
              <Sparkles className="w-4 h-4 text-emerald-400" /> 24/7 AI Coach
            </span>
            <span className="px-3.5 py-1.5 rounded-xl bg-slate-900/90 border border-white/10 text-xs font-bold text-slate-200 flex items-center gap-1.5">
              <Dumbbell className="w-4 h-4 text-amber-400" /> 500+ Workouts
            </span>
          </motion.div>

          {/* Call to Action Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-2"
          >
            <Button size="lg" onClick={onEnterApp} rightIcon={<ChevronRight className="w-5 h-5" />}>
              Start Your Journey
            </Button>
            <Button size="lg" variant="outline" onClick={onOpenAuth} leftIcon={<Sparkles className="w-5 h-5" />}>
              Explore Features
            </Button>
          </motion.div>
        </div>

        {/* RIGHT COLUMN: Interactive 3D Fitness Coach & Floating Glass Cards */}
        <div className="lg:col-span-6 relative z-10">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3 }}
            onMouseMove={handleMouseMove}
            className="relative glass-panel rounded-3xl p-2 sm:p-4 border border-white/15 shadow-2xl overflow-hidden min-h-[460px] sm:min-h-[520px] flex items-center justify-center group"
          >
            {/* Interactive Cursor Spotlight Glow */}
            <div
              className="pointer-events-none absolute -inset-px transition-opacity duration-300 opacity-0 group-hover:opacity-100 rounded-3xl z-0"
              style={{
                background: `radial-gradient(500px circle at ${mousePosition.x}px ${mousePosition.y}px, rgba(139, 92, 246, 0.2), transparent 80%)`,
              }}
            />

            {/* Interactive 3D Scene Container */}
            <div className="w-full h-[440px] sm:h-[480px] rounded-2xl overflow-hidden relative flex items-center justify-center bg-gradient-to-b from-slate-950/80 via-slate-900/60 to-slate-950/90 z-10">
              <SafeErrorBoundary fallback={Visual3DFallback}>
                <Suspense fallback={Visual3DFallback}>
                  <Spline
                    scene="https://prod.spline.design/6W5W0HL7Y3wW-v4p/scene.splinecode"
                    className="w-full h-full object-cover pointer-events-auto"
                  />
                </Suspense>
              </SafeErrorBoundary>

              {/* Graphic Ambient Overlay */}
              <div className="absolute inset-0 pointer-events-none bg-gradient-to-t from-slate-950/80 via-transparent to-slate-950/30" />
            </div>

            {/* FLOATING GLASS CARD 1 (Top-Left): Recovery Score */}
            <motion.div
              animate={{ y: [0, -6, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute top-6 left-6 glass-panel px-3.5 py-2.5 rounded-2xl border border-white/20 shadow-xl backdrop-blur-xl flex items-center gap-3 z-20 pointer-events-none"
            >
              <div className="w-8 h-8 rounded-xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center text-xs font-bold border border-emerald-500/30">
                <Activity className="w-4 h-4 animate-pulse" />
              </div>
              <div className="text-left">
                <div className="text-[10px] text-slate-400 uppercase font-semibold">Recovery Score</div>
                <div className="text-xs font-extrabold text-white flex items-center gap-1">
                  <span>92%</span> • <span className="text-emerald-400">Ready To Train</span>
                </div>
              </div>
            </motion.div>

            {/* FLOATING GLASS CARD 2 (Bottom-Right): Today's Workout */}
            <motion.div
              animate={{ y: [0, 6, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
              className="absolute bottom-6 right-6 glass-panel px-3.5 py-2.5 rounded-2xl border border-white/20 shadow-xl backdrop-blur-xl flex items-center gap-3 z-20 pointer-events-none"
            >
              <div className="w-8 h-8 rounded-xl bg-violet-500/20 text-violet-300 flex items-center justify-center text-xs font-bold border border-violet-500/30">
                <Dumbbell className="w-4 h-4 text-violet-400" />
              </div>
              <div className="text-left">
                <div className="text-[10px] text-slate-400 uppercase font-semibold">Today's Workout</div>
                <div className="text-xs font-extrabold text-white">Push Strength • 45m</div>
              </div>
            </motion.div>

            {/* FLOATING GLASS CARD 3 (Top-Right): AI Coach Status */}
            <motion.div
              animate={{ y: [0, -5, 0] }}
              transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
              className="absolute top-6 right-6 hidden sm:flex glass-panel px-3.5 py-2.5 rounded-2xl border border-white/20 shadow-xl backdrop-blur-xl items-center gap-2.5 z-20 pointer-events-none"
            >
              <div className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-ping" />
              <div className="text-left">
                <div className="text-[10px] text-slate-400 uppercase font-semibold">AI Coach</div>
                <div className="text-xs font-bold text-violet-300">Workout Optimized ⚡</div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};
