import React, { useState, useRef, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useTheme } from '../../context/ThemeContext';
import { Sparkles, Bot, Send, X, Shield, Dumbbell, HeartPulse, Flame, Trophy, ChevronDown, Minimize2, RefreshCw } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface Message {
  id: string;
  sender: 'user' | 'coach';
  text: string;
  timestamp: string;
  mode?: 'training' | 'recovery' | 'warrior';
}

export const AICoachWidget: React.FC = () => {
  const { user } = useAuth();
  const { setTheme } = useTheme();

  const [isOpen, setIsOpen] = useState<boolean>(false);
  const [personalityMode, setPersonalityMode] = useState<'training' | 'recovery' | 'warrior'>('training');

  const [inputMessage, setInputMessage] = useState<string>('');
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 'msg_welcome',
      sender: 'coach',
      text: `Greetings, ${user.name.split(' ')[0]}! I am your Healthify AI Coach. Based on your current recovery score of ${user.metrics.recoveryScorePercent}% and ${user.streakDays}-day streak, how can I optimize your training today?`,
      timestamp: 'Just now',
      mode: 'training',
    },
  ]);

  const [isTyping, setIsTyping] = useState<boolean>(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  // Context-aware AI response engine
  const generateAIResponse = (query: string): { responseText: string; mode: 'training' | 'recovery' | 'warrior' } => {
    const q = query.toLowerCase();

    if (q.includes('battle') || q.includes('pr') || q.includes('challenge') || q.includes('record') || q.includes('warrior')) {
      return {
        responseText: `Prepare for victory, ${user.name.split(' ')[0]}! You are a ${user.rankTitle} on a ${user.streakDays}-day streak. Your next record is waiting—push every rep with maximum force! 🛡️⚡`,
        mode: 'warrior',
      };
    }

    if (q.includes('recovery') || q.includes('sleep') || q.includes('rest') || q.includes('sore') || q.includes('fatigue')) {
      return {
        responseText: `Your recovery score is currently ${user.metrics.recoveryScorePercent}%. Your nervous system efficiency requires adequate sleep (7.5+ hours) and low-impact active recovery. Prioritize hydration and joint mobility today.`,
        mode: 'recovery',
      };
    }

    if (q.includes('protein') || q.includes('food') || q.includes('meal') || q.includes('nutrition') || q.includes('calorie')) {
      return {
        responseText: `Targeting ${user.metrics.targetProteinGrams}g of protein daily supports your goal of ${user.healthAssessment.primaryGoal}. I recommend a lean protein meal like Paneer Tikka, Chicken Biryani, or a Whey Protein shake with complex carbs post-workout.`,
        mode: 'training',
      };
    }

    if (q.includes('chest') || q.includes('bench') || q.includes('workout') || q.includes('train')) {
      return {
        responseText: `You have completed ${user.metrics.activeMinutesToday} active minutes today. Based on your ${user.healthAssessment.workoutExperience} experience, I recommend 4 sets of Barbell Bench Press followed by Incline Dumbbell Press focusing on controlled eccentric tempo.`,
        mode: 'training',
      };
    }

    return {
      responseText: `As your personal AI Coach, I recommend staying aligned with your primary goal of ${user.healthAssessment.primaryGoal}. You are Level ${user.level} with ${user.xp} XP. Consistency is your greatest strength!`,
      mode: 'training',
    };
  };

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputMessage.trim()) return;

    const userText = inputMessage.trim();
    const userMsg: Message = {
      id: `usr_${Date.now()}`,
      sender: 'user',
      text: userText,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputMessage('');
    setIsTyping(true);

    setTimeout(() => {
      const { responseText, mode } = generateAIResponse(userText);
      setPersonalityMode(mode);
      if (mode === 'warrior') setTheme('warrior');

      const coachMsg: Message = {
        id: `ai_${Date.now()}`,
        sender: 'coach',
        text: responseText,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        mode,
      };

      setMessages((prev) => [...prev, coachMsg]);
      setIsTyping(false);
    }, 800);
  };

  return (
    <>
      {/* Floating Trigger Button (Bottom-Right) */}
      <AnimatePresence>
        {!isOpen && (
          <motion.button
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            onClick={() => setIsOpen(true)}
            className="fixed bottom-6 right-6 z-50 flex items-center gap-3 p-3.5 rounded-full bg-gradient-to-r from-violet-600 via-purple-600 to-indigo-600 text-white shadow-[0_0_30px_rgba(139,92,246,0.5)] border border-white/20 hover:scale-105 transition-transform group cursor-pointer"
          >
            {/* Animated Avatar Icon */}
            <div className="relative">
              <div className="w-10 h-10 rounded-full bg-slate-950 border-2 border-violet-400 flex items-center justify-center overflow-hidden">
                <span className="text-xl">🤖</span>
              </div>
              <span className="absolute -top-1 -right-1 w-3.5 h-3.5 rounded-full bg-emerald-400 border-2 border-slate-950 animate-ping" />
              <span className="absolute -top-1 -right-1 w-3.5 h-3.5 rounded-full bg-emerald-400 border-2 border-slate-950" />
            </div>

            <div className="hidden sm:flex flex-col text-left pr-1">
              <span className="text-xs font-black uppercase tracking-wider text-white">AI Fitness Coach</span>
              <span className="text-[10px] text-violet-200">Online • Ask Anything</span>
            </div>
          </motion.button>
        )}
      </AnimatePresence>

      {/* Expandable Chat Panel */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 40, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 40, scale: 0.95 }}
            className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-50 w-[calc(100vw-2rem)] sm:w-[420px] h-[580px] max-h-[85vh] glass-panel rounded-3xl border border-white/15 shadow-2xl flex flex-col overflow-hidden backdrop-blur-2xl"
          >
            {/* Panel Top Header with Futuristic Avatar */}
            <div className="p-4 bg-gradient-to-r from-slate-950 via-[#131927] to-[#1a233a] border-b border-white/10 flex items-center justify-between relative overflow-hidden">
              <div className="flex items-center gap-3 relative z-10">
                {/* Athletic Cyber Avatar Visual */}
                <motion.div
                  animate={{
                    boxShadow:
                      personalityMode === 'warrior'
                        ? ['0 0 10px #00F5D4', '0 0 25px #FF2E63', '0 0 10px #00F5D4']
                        : personalityMode === 'recovery'
                        ? ['0 0 10px #34D399', '0 0 20px #10B981', '0 0 10px #34D399']
                        : ['0 0 10px #8B5CF6', '0 0 20px #3B82F6', '0 0 10px #8B5CF6'],
                  }}
                  transition={{ duration: 3, repeat: Infinity }}
                  className="w-12 h-12 rounded-2xl bg-slate-900 border-2 border-white/20 flex items-center justify-center text-2xl relative overflow-hidden"
                >
                  {personalityMode === 'warrior' ? '⚔️' : personalityMode === 'recovery' ? '🌿' : '⚡'}
                </motion.div>

                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="text-sm font-extrabold text-white">Healthify AI Coach</h3>
                    <span
                      className={`px-2 py-0.5 rounded-full text-[9px] font-black uppercase tracking-wider border ${
                        personalityMode === 'warrior'
                          ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40'
                          : personalityMode === 'recovery'
                          ? 'bg-teal-500/20 text-teal-300 border-teal-500/40'
                          : 'bg-violet-500/20 text-violet-300 border-violet-500/40'
                      }`}
                    >
                      {personalityMode} Mode
                    </span>
                  </div>
                  <p className="text-[10px] text-slate-400">Personalized Trainer • Available 24/7</p>
                </div>
              </div>

              <button
                onClick={() => setIsOpen(false)}
                className="p-2 rounded-xl bg-slate-800/80 text-slate-400 hover:text-white transition-colors relative z-10"
              >
                <Minimize2 className="w-4 h-4" />
              </button>
            </div>

            {/* Quick Suggestion Pills */}
            <div className="px-3 py-2 bg-slate-950/60 border-b border-white/5 flex gap-1.5 overflow-x-auto text-[10px] font-semibold text-slate-300 scrollbar-none">
              <button
                onClick={() => setInputMessage('Should I train today based on my recovery?')}
                className="px-2.5 py-1 rounded-full bg-slate-900 border border-white/10 hover:border-violet-500/40 whitespace-nowrap"
              >
                Should I train today?
              </button>
              <button
                onClick={() => setInputMessage('Suggest a high protein meal.')}
                className="px-2.5 py-1 rounded-full bg-slate-900 border border-white/10 hover:border-violet-500/40 whitespace-nowrap"
              >
                High protein meal?
              </button>
              <button
                onClick={() => setInputMessage('Prepare me for my next Gym Battle!')}
                className="px-2.5 py-1 rounded-full bg-slate-900 border border-white/10 hover:border-violet-500/40 whitespace-nowrap text-emerald-400"
              >
                Prepare for Battle 🛡️
              </button>
            </div>

            {/* Messages Stream */}
            <div className="flex-1 p-4 overflow-y-auto space-y-3.5 text-xs">
              {messages.map((m) => (
                <div
                  key={m.id}
                  className={`flex flex-col ${m.sender === 'user' ? 'items-end' : 'items-start'}`}
                >
                  <div
                    className={`max-w-[85%] p-3 rounded-2xl leading-relaxed ${
                      m.sender === 'user'
                        ? 'bg-violet-600 text-white rounded-br-xs'
                        : 'bg-slate-900/90 border border-white/10 text-slate-200 rounded-bl-xs'
                    }`}
                  >
                    {m.text}
                  </div>
                  <span className="text-[9px] text-slate-500 mt-1 px-1">{m.timestamp}</span>
                </div>
              ))}

              {isTyping && (
                <div className="flex items-center gap-2 p-3 rounded-2xl bg-slate-900/90 border border-white/10 w-fit text-slate-400 text-xs">
                  <span className="w-2 h-2 rounded-full bg-violet-400 animate-bounce" />
                  <span className="w-2 h-2 rounded-full bg-violet-400 animate-bounce [animation-delay:0.2s]" />
                  <span className="w-2 h-2 rounded-full bg-violet-400 animate-bounce [animation-delay:0.4s]" />
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Chat Input Bar */}
            <form onSubmit={handleSendMessage} className="p-3 bg-slate-950 border-t border-white/10 flex items-center gap-2">
              <input
                type="text"
                value={inputMessage}
                onChange={(e) => setInputMessage(e.target.value)}
                placeholder="Ask workout, nutrition, recovery..."
                className="flex-1 px-3.5 py-2.5 rounded-xl bg-slate-900 border border-white/10 text-xs text-white placeholder-slate-500 focus:border-violet-500 outline-none"
              />
              <button
                type="submit"
                className="p-2.5 rounded-xl logo-gradient-bg text-white font-bold shadow-lg hover:scale-105 transition-transform"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
