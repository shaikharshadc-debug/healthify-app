import React, { useState } from 'react';
import { MOCK_FEED_POSTS } from '../../data/mockData';
import { FeedPost } from '../../types';
import { useAuth } from '../../context/AuthContext';
import { Users, Heart, MessageSquare, Share2, Flame, Award, Dumbbell, Send, PlusCircle } from 'lucide-react';
import { motion } from 'framer-motion';

export const CommunityView: React.FC = () => {
  const { user } = useAuth();
  const [posts, setPosts] = useState<FeedPost[]>(MOCK_FEED_POSTS);
  const [selectedGroup, setSelectedGroup] = useState<'all' | 'gym' | 'college' | 'city'>('all');
  const [newPostText, setNewPostText] = useState('');
  const [activeCommentsPostId, setActiveCommentsPostId] = useState<string | null>(null);
  const [commentInput, setCommentInput] = useState('');

  const groups = [
    { id: 'all', label: 'All Activity' },
    { id: 'gym', label: 'My Gym Squad' },
    { id: 'city', label: 'City Marathoners' },
    { id: 'college', label: 'University Arena' },
  ];

  const handleLike = (id: string) => {
    setPosts(
      posts.map((p) => {
        if (p.id === id) {
          const isLiked = p.isLiked;
          return {
            ...p,
            isLiked: !isLiked,
            likesCount: isLiked ? p.likesCount - 1 : p.likesCount + 1,
          };
        }
        return p;
      })
    );
  };

  const handleAddPost = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newPostText.trim()) return;

    const newPost: FeedPost = {
      id: `post_${Date.now()}`,
      user: {
        name: user.name,
        avatar: user.avatar,
        rankBadge: user.rankTitle,
      },
      content: newPostText,
      timestamp: 'Just now',
      likesCount: 0,
      commentsCount: 0,
      sharesCount: 0,
      isLiked: false,
      groupCategory: selectedGroup === 'all' ? 'gym' : selectedGroup,
    };

    setPosts([newPost, ...posts]);
    setNewPostText('');
  };

  const handleAddComment = (postId: string) => {
    if (!commentInput.trim()) return;

    setPosts(
      posts.map((p) => {
        if (p.id === postId) {
          return {
            ...p,
            commentsCount: p.commentsCount + 1,
          };
        }
        return p;
      })
    );

    setCommentInput('');
  };

  const filteredPosts = posts.filter((p) =>
    selectedGroup === 'all' ? true : p.groupCategory === selectedGroup
  );

  return (
    <div className="space-y-6 pb-16 max-w-4xl mx-auto">
      {/* Header Banner */}
      <div className="glass-panel p-6 rounded-3xl border border-white/10 relative overflow-hidden shadow-2xl">
        <div className="flex items-center gap-3">
          <div className="p-3 rounded-2xl bg-violet-500/20 text-violet-300 border border-violet-500/30">
            <Users className="w-6 h-6" />
          </div>
          <div>
            <h1 className="text-2xl font-extrabold font-heading text-white">Social Community & Squad Hub</h1>
            <p className="text-xs text-slate-300">
              Share progress photos, post workout PRs, engage with gym squads, college teams, and city runners.
            </p>
          </div>
        </div>
      </div>

      {/* Group Selectors */}
      <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-none">
        {groups.map((g) => (
          <button
            key={g.id}
            onClick={() => setSelectedGroup(g.id as any)}
            className={`px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all ${
              selectedGroup === g.id
                ? 'bg-violet-600 text-white shadow-lg shadow-violet-500/20'
                : 'bg-slate-900/80 border border-white/10 text-slate-400 hover:text-slate-200'
            }`}
          >
            {g.label}
          </button>
        ))}
      </div>

      {/* Create New Post Composer */}
      <form onSubmit={handleAddPost} className="glass-panel p-4 rounded-3xl border border-white/10 space-y-3">
        <textarea
          id="postComposer"
          value={newPostText}
          onChange={(e) => setNewPostText(e.target.value)}
          placeholder="Share your workout PR, nutrition meal, or victory update..."
          rows={3}
          className="w-full p-3 rounded-2xl bg-slate-900/80 border border-white/10 text-xs text-white placeholder-slate-500 outline-none resize-none focus:border-violet-500"
        />
        <div className="flex justify-between items-center pt-1">
          <div className="flex gap-2 text-xs text-slate-400">
            <span className="flex items-center gap-1 bg-slate-900 px-2.5 py-1 rounded-xl border border-white/5">📷 Photo</span>
            <span className="flex items-center gap-1 bg-slate-900 px-2.5 py-1 rounded-xl border border-white/5">🏆 Achievement</span>
          </div>

          <button
            type="submit"
            className="px-5 py-2 rounded-xl logo-gradient-bg text-white font-bold text-xs shadow-lg hover:scale-105 transition-transform"
          >
            Post Update
          </button>
        </div>
      </form>

      {/* Activity Feed Stream */}
      <div className="space-y-4">
        {filteredPosts.length === 0 ? (
          <div className="glass-panel p-10 rounded-3xl border border-white/10 text-center space-y-3">
            <div className="w-12 h-12 rounded-2xl bg-violet-500/20 text-violet-300 border border-violet-500/30 flex items-center justify-center mx-auto">
              <Users className="w-6 h-6" />
            </div>
            <h3 className="text-base font-bold text-white">No posts in this category yet</h3>
            <p className="text-xs text-slate-400 max-w-sm mx-auto">
              Share your latest training milestone with your gym squad!
            </p>
            <button
              onClick={() => document.getElementById('postComposer')?.focus()}
              className="px-4 py-2 rounded-xl logo-gradient-bg text-white font-bold text-xs shadow-lg"
            >
              Create Post
            </button>
          </div>
        ) : (
          filteredPosts.map((post) => (
            <motion.div
              key={post.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="glass-panel p-5 rounded-3xl border border-white/10 space-y-4"
            >
              {/* User info */}
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <img src={post.user.avatar} className="w-10 h-10 rounded-xl object-cover ring-2 ring-violet-500/30" alt="" />
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-bold text-white">{post.user.name}</span>
                      {post.user.rankBadge && (
                        <span className="px-2 py-0.5 rounded-full bg-violet-500/20 border border-violet-500/30 text-violet-300 text-[10px] font-bold">
                          {post.user.rankBadge}
                        </span>
                      )}
                    </div>
                    <div className="text-[11px] text-slate-400">{post.timestamp}</div>
                  </div>
                </div>

                {post.workoutType && (
                  <span className="px-2.5 py-1 rounded-xl bg-slate-900 border border-white/5 text-[11px] font-medium text-slate-300">
                    {post.workoutType}
                  </span>
                )}
              </div>

              {/* Post Content */}
              <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">{post.content}</p>

              {/* Media Attachment if available */}
              {post.mediaUrl && (
                <div className="rounded-2xl overflow-hidden border border-white/10 max-h-80">
                  <img src={post.mediaUrl} className="w-full h-full object-cover" alt="" />
                </div>
              )}

              {/* Actions Footer */}
              <div className="flex items-center gap-6 pt-2 border-t border-white/5 text-xs font-semibold text-slate-400">
                <button
                  onClick={() => handleLike(post.id)}
                  className={`flex items-center gap-1.5 transition-colors ${
                    post.isLiked ? 'text-rose-400 font-bold' : 'hover:text-slate-200'
                  }`}
                >
                  <Heart className={`w-4 h-4 ${post.isLiked ? 'fill-rose-500 text-rose-500' : ''}`} />
                  <span>{post.likesCount}</span>
                </button>

                <button
                  onClick={() => setActiveCommentsPostId(activeCommentsPostId === post.id ? null : post.id)}
                  className="flex items-center gap-1.5 hover:text-slate-200 transition-colors"
                >
                  <MessageSquare className="w-4 h-4 text-violet-400" />
                  <span>{post.commentsCount} Comments</span>
                </button>

                <button className="flex items-center gap-1.5 hover:text-slate-200 transition-colors ml-auto">
                  <Share2 className="w-4 h-4" />
                  <span>Share</span>
                </button>
              </div>

              {/* Comments Input Drawer */}
              {activeCommentsPostId === post.id && (
                <div className="pt-3 border-t border-white/5 space-y-3">
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={commentInput}
                      onChange={(e) => setCommentInput(e.target.value)}
                      placeholder="Write a comment..."
                      className="flex-1 px-3 py-2 rounded-xl bg-slate-900 border border-white/10 text-xs text-white outline-none"
                    />
                    <button
                      onClick={() => handleAddComment(post.id)}
                      className="px-4 py-2 rounded-xl logo-gradient-bg text-white font-bold text-xs"
                    >
                      Send
                    </button>
                  </div>
                </div>
              )}
            </motion.div>
          ))
        )}
      </div>
    </div>
  );
};
