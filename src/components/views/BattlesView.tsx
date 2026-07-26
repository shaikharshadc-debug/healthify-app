import React, { useState } from 'react';
import { MOCK_GYM_GROUPS, MOCK_TEAM_CHAT } from '../../data/mockData';
import { TeamChatMessage, GymGroup } from '../../types';
import { Swords, Trophy, Shield, Zap, Users, Flame, Award, Plus, Check, Crown, Send, MessageSquare, Clock } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';

export const BattlesView: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'leaderboard' | 'matchup' | 'chat' | 'trophies'>('matchup');
  const [matchmakingState, setMatchmakingState] = useState<'idle' | 'searching' | 'found'>('idle');
  const [createGymOpen, setCreateGymOpen] = useState(false);
  const [newGymName, setNewGymName] = useState('');
  const [newGymLocation, setNewGymLocation] = useState('');

  // Team Chat state
  const [chatMessages, setChatMessages] = useState<TeamChatMessage[]>(MOCK_TEAM_CHAT);
  const [chatInput, setChatInput] = useState('');

  const activeGym = MOCK_GYM_GROUPS[0];
  const activeBattle = activeGym.activeBattle;

  const handleStartMatchmaking = () => {
    setMatchmakingState('searching');
    setTimeout(() => {
      setMatchmakingState('found');
      try {
        confetti({
          particleCount: 150,
          spread: 90,
          origin: { y: 0.5 },
          colors: ['#00F5D4', '#FF2E63', '#FFD700', '#A855F7'],
        });
      } catch (e) {
        console.log('Battle match confetti');
      }
    }, 2500);
  };

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!chatInput.trim()) return;

    const newMsg: TeamChatMessage = {
      id: `chat_${Date.now()}`,
      senderName: 'Alex Morgan',
      senderAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
      senderRank: 'Silver Gladiator',
      message: chatInput,
      timestamp: 'Just now',
    };

    setChatMessages([...chatMessages, newMsg]);
    setChatInput('');
  };

  return (
    <div className="space-y-6 pb-16">
      {/* Warrior Arena Banner */}
      <div className="warrior-card p-6 sm:p-8 rounded-3xl relative overflow-hidden shadow-2xl">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 relative z-10">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 text-xs font-black uppercase tracking-wider mb-2">
              <Swords className="w-4 h-4 text-emerald-400" />
              <span>Season 4 Gym Battles Arena</span>
            </div>
            <h1 className="text-3xl sm:text-4xl font-black font-heading text-white tracking-wide uppercase">
              Gym vs Gym Dominance
            </h1>
            <p className="text-xs sm:text-sm text-slate-300 mt-1 max-w-xl">
              Unite your gym squad, stack daily volume, auto-match against rival clubs, and climb the Season Leaderboards.
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <button
              onClick={() => setCreateGymOpen(true)}
              className="flex items-center gap-2 px-5 py-3 rounded-2xl bg-gradient-to-r from-emerald-500 via-teal-400 to-cyan-500 text-slate-950 font-black text-xs uppercase tracking-wider shadow-[0_0_20px_rgba(0,245,212,0.3)] hover:scale-105 transition-transform"
            >
              <Plus className="w-4 h-4 stroke-[3]" />
              <span>Create Gym Squad</span>
            </button>
          </div>
        </div>
      </div>

      {/* Sub-Navigation Tabs */}
      <div className="flex gap-2 border-b border-white/10 pb-3 overflow-x-auto">
        {[
          { id: 'matchup', label: 'Live Battle Matchup', icon: Swords },
          { id: 'leaderboard', label: 'Season Leaderboard', icon: Trophy },
          { id: 'chat', label: 'Team Chat Prototype', icon: MessageSquare },
          { id: 'trophies', label: 'Trophy Cabinet', icon: Crown },
        ].map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-2xl text-xs font-bold whitespace-nowrap transition-all ${
                isActive
                  ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 shadow-[0_0_15px_rgba(0,245,212,0.2)]'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <Icon className={`w-4 h-4 ${isActive ? 'text-emerald-400' : ''}`} />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Tab 1: Live Battle Matchup */}
      {activeTab === 'matchup' && activeBattle && (
        <div className="space-y-6">
          <div className="warrior-card p-6 rounded-3xl space-y-5">
            <div className="flex items-center justify-between">
              <span className="px-3 py-1 rounded-full bg-rose-500/20 border border-rose-500/40 text-rose-300 text-xs font-extrabold uppercase animate-pulse flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5" />
                <span>Battle Active • {activeBattle.hoursRemaining} Hours Left</span>
              </span>
              <span className="text-xs text-slate-400">Target Volume: <strong className="text-white">{activeBattle.targetVolumeKg.toLocaleString()} kg</strong></span>
            </div>

            {/* Battle VS Header */}
            <div className="grid grid-cols-5 items-center text-center py-4 bg-slate-950/80 rounded-2xl border border-emerald-500/30">
              <div className="col-span-2 space-y-1">
                <div className="text-4xl">{activeBattle.gym1Logo}</div>
                <div className="text-sm font-black text-white">{activeBattle.gym1Name}</div>
                <div className="text-xs text-emerald-400 font-extrabold">{activeBattle.gym1VolumeKg.toLocaleString()} kg</div>
              </div>

              <div className="col-span-1">
                <div className="text-3xl font-black font-heading text-rose-500">VS</div>
              </div>

              <div className="col-span-2 space-y-1">
                <div className="text-4xl">{activeBattle.gym2Logo}</div>
                <div className="text-sm font-black text-white">{activeBattle.gym2Name}</div>
                <div className="text-xs text-rose-400 font-extrabold">{activeBattle.gym2VolumeKg.toLocaleString()} kg</div>
              </div>
            </div>

            {/* Volume Comparison Progress Bar */}
            <div className="space-y-2">
              <div className="flex justify-between text-xs font-bold">
                <span className="text-emerald-400">Spartan Iron: {Math.round((activeBattle.gym1VolumeKg / activeBattle.targetVolumeKg) * 100)}%</span>
                <span className="text-rose-400">Metro Gym: {Math.round((activeBattle.gym2VolumeKg / activeBattle.targetVolumeKg) * 100)}%</span>
              </div>
              <div className="w-full h-3 rounded-full bg-slate-900 overflow-hidden flex border border-white/10">
                <div className="h-full bg-emerald-500 transition-all duration-500" style={{ width: `${(activeBattle.gym1VolumeKg / activeBattle.targetVolumeKg) * 50}%` }} />
                <div className="h-full bg-rose-500 transition-all duration-500 ml-auto" style={{ width: `${(activeBattle.gym2VolumeKg / activeBattle.targetVolumeKg) * 50}%` }} />
              </div>
            </div>
          </div>

          {/* Auto Matchmaker Scanner Trigger */}
          <div className="warrior-card p-6 rounded-3xl text-center space-y-4">
            <h3 className="text-lg font-extrabold text-white">Rival Matchmaker Radar</h3>
            {matchmakingState === 'idle' && (
              <button
                onClick={handleStartMatchmaking}
                className="px-6 py-3 rounded-2xl bg-emerald-500 text-slate-950 font-black text-xs uppercase tracking-wider shadow-lg hover:scale-105 transition-transform"
              >
                Scan for Next Match
              </button>
            )}

            {matchmakingState === 'searching' && (
              <div className="space-y-2">
                <div className="inline-block w-8 h-8 border-4 border-emerald-400 border-t-transparent rounded-full animate-spin" />
                <div className="text-xs font-bold text-emerald-300 animate-pulse">Scanning Global Gym Network...</div>
              </div>
            )}

            {matchmakingState === 'found' && (
              <div className="p-4 rounded-2xl bg-slate-950 border border-emerald-500/50 text-xs text-emerald-300 font-bold">
                Next Match Scheduled: Spartan Iron vs Titan Powerhouse (Starts Tomorrow 08:00 AM)
              </div>
            )}
          </div>
        </div>
      )}

      {/* Tab 2: Season Leaderboard */}
      {activeTab === 'leaderboard' && (
        <div className="space-y-3">
          {MOCK_GYM_GROUPS.map((gym) => (
            <motion.div
              key={gym.id}
              whileHover={{ scale: 1.01 }}
              className="warrior-card p-5 rounded-3xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
            >
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-2xl bg-emerald-500/20 border border-emerald-500/40 flex items-center justify-center text-2xl font-black shrink-0">
                  {gym.logo}
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-extrabold text-emerald-400">#Rank {gym.rank}</span>
                    <span className="text-[10px] text-slate-400">• {gym.location}</span>
                  </div>
                  <h3 className="text-lg font-black text-white">{gym.name}</h3>
                  <div className="text-xs text-slate-400 flex items-center gap-3 mt-0.5">
                    <span>Members: {gym.membersCount}</span>
                    <span>MVP: <strong className="text-amber-400">{gym.mvpMemberName}</strong></span>
                  </div>
                </div>
              </div>

              <div className="flex sm:flex-col items-center sm:items-end justify-between w-full sm:w-auto pt-3 sm:pt-0 border-t sm:border-t-0 border-white/5">
                <div className="text-xl font-black text-amber-400 font-heading">
                  {gym.battlePoints.toLocaleString()} <span className="text-xs text-slate-400 font-normal">PTS</span>
                </div>
                <div className="text-xs text-emerald-400 font-semibold">
                  {gym.wins} Wins / {gym.losses} Losses
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      )}

      {/* Tab 3: Team Chat Prototype */}
      {activeTab === 'chat' && (
        <div className="warrior-card p-5 rounded-3xl space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-white/10">
            <div className="flex items-center gap-2">
              <MessageSquare className="w-5 h-5 text-emerald-400" />
              <h3 className="text-base font-extrabold text-white">Spartan Iron Club Squad Chat</h3>
            </div>
            <span className="text-xs text-slate-400">142 Members Online</span>
          </div>

          {/* Chat Messages Stream */}
          <div className="space-y-3 max-h-80 overflow-y-auto pr-1">
            {chatMessages.map((msg) => (
              <div key={msg.id} className="p-3 rounded-2xl bg-slate-950/80 border border-white/5 space-y-1 text-xs">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <img src={msg.senderAvatar} className="w-6 h-6 rounded-lg object-cover" alt="" />
                    <span className="font-bold text-white">{msg.senderName}</span>
                    <span className="px-1.5 py-0.2 rounded bg-emerald-500/20 text-emerald-300 text-[9px] font-bold">
                      {msg.senderRank}
                    </span>
                  </div>
                  <span className="text-[10px] text-slate-500">{msg.timestamp}</span>
                </div>
                <p className="text-slate-300 pl-8">{msg.message}</p>
              </div>
            ))}
          </div>

          {/* Chat Input */}
          <form onSubmit={handleSendMessage} className="flex gap-2 pt-2">
            <input
              type="text"
              value={chatInput}
              onChange={(e) => setChatInput(e.target.value)}
              placeholder="Send hype message to squad..."
              className="flex-1 px-4 py-2.5 rounded-xl bg-slate-950 border border-emerald-500/30 text-xs text-white outline-none"
            />
            <button
              type="submit"
              className="px-5 py-2.5 rounded-xl bg-emerald-500 text-slate-950 font-extrabold text-xs flex items-center gap-1.5"
            >
              <Send className="w-3.5 h-3.5" />
              <span>Send</span>
            </button>
          </form>
        </div>
      )}

      {/* Tab 4: Trophy Cabinet */}
      {activeTab === 'trophies' && (
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {[
            { title: 'Season 3 Championship', rank: 'Gold Trophy', icon: '🏆', desc: '1st Place Global League' },
            { title: 'Iron Wall Defense', rank: 'Mythic Shield', icon: '🛡️', desc: '10 Consecutive Battle Wins' },
            { title: 'Volumetric Destroyer', rank: 'Crown of Steel', icon: '👑', desc: '500,000kg Total Volume Stacked' },
          ].map((tr, i) => (
            <div key={i} className="warrior-card p-6 rounded-3xl text-center space-y-3">
              <div className="text-5xl mb-2">{tr.icon}</div>
              <h4 className="text-base font-extrabold text-white">{tr.title}</h4>
              <div className="text-xs text-amber-400 font-bold">{tr.rank}</div>
              <p className="text-[11px] text-slate-400">{tr.desc}</p>
            </div>
          ))}
        </div>
      )}

      {/* Create Gym Squad Modal */}
      {createGymOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-xl">
          <div className="w-full max-w-md warrior-card rounded-3xl p-6 space-y-4">
            <h3 className="text-xl font-extrabold font-heading text-white">Register New Gym Squad</h3>
            <div className="space-y-3 text-xs">
              <div>
                <label className="text-slate-300 font-semibold block mb-1">Gym Squad Name</label>
                <input
                  type="text"
                  value={newGymName}
                  onChange={(e) => setNewGymName(e.target.value)}
                  placeholder="e.g. Iron Fortress Gym"
                  className="w-full py-2.5 px-4 rounded-xl bg-slate-950 border border-emerald-500/30 text-white outline-none"
                />
              </div>

              <div>
                <label className="text-slate-300 font-semibold block mb-1">City Location</label>
                <input
                  type="text"
                  value={newGymLocation}
                  onChange={(e) => setNewGymLocation(e.target.value)}
                  placeholder="e.g. Austin, TX"
                  className="w-full py-2.5 px-4 rounded-xl bg-slate-950 border border-emerald-500/30 text-white outline-none"
                />
              </div>
            </div>

            <div className="flex gap-2 pt-2">
              <button
                onClick={() => setCreateGymOpen(false)}
                className="flex-1 py-2.5 rounded-xl bg-slate-800 text-xs font-semibold text-slate-300"
              >
                Cancel
              </button>
              <button
                onClick={() => setCreateGymOpen(false)}
                className="flex-1 py-2.5 rounded-xl bg-emerald-500 text-xs font-bold text-slate-950"
              >
                Register Gym Squad
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
