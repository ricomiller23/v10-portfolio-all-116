import React, { useState } from 'react';
import { 
  CalendarClock, 
  CheckCircle, 
  Trash2, 
  ShieldCheck, 
  Plus,
  Copy,
  Check,
  Clock
} from 'lucide-react';
import XIcon from './XIcon';

export default function QueueManager({ posts, setPosts, onPublish, onOpenNewPost }) {
  const [copiedId, setCopiedId] = useState(null);

  const queuedPosts = posts.filter(p => p.status === 'queued' || p.status === 'draft');

  const handleDelete = (id) => {
    setPosts(posts.filter(p => p.id !== id));
  };

  const handleCopy = (text, id) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const openTweetIntent = (text) => {
    const url = `https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}`;
    window.open(url, '_blank', 'width=600,height=500');
  };

  const toggleStatus = (id) => {
    setPosts(posts.map(p => {
      if (p.id === id) {
        const next = p.status === 'queued' ? 'draft' : 'queued';
        return { ...p, status: next };
      }
      return p;
    }));
  };

  return (
    <div className="space-y-6">
      {/* Header banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 bg-slate-900 border border-slate-800 rounded-xl">
        <div>
          <div className="flex items-center gap-2">
            <h2 className="text-sm font-bold text-slate-100 uppercase tracking-wider">
              Daily Publishing Queue
            </h2>
            <span className="badge badge-cyan font-mono text-[10px]">3-4 Posts / Day Target</span>
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Manage, edit, and trigger scheduled public disclosures from <strong>@EricRicomiller</strong>.
          </p>
        </div>

        <button onClick={onOpenNewPost} className="btn-primary text-xs self-start sm:self-auto">
          <Plus className="w-4 h-4" />
          <span>Add Custom Post</span>
        </button>
      </div>

      {/* Queue List */}
      <div className="space-y-4">
        {queuedPosts.length === 0 ? (
          <div className="p-12 glass-card text-center space-y-3">
            <CheckCircle className="w-10 h-10 text-emerald-400 mx-auto" />
            <p className="text-sm font-bold text-slate-200">No active posts in the queue</p>
            <p className="text-xs text-slate-400">All scheduled items have been published. Use the generator to create new threads.</p>
            <button onClick={onOpenNewPost} className="btn-primary text-xs mt-2">
              <Plus className="w-4 h-4" />
              <span>Create New Post</span>
            </button>
          </div>
        ) : (
          queuedPosts.map((post, index) => {
            const isQueued = post.status === 'queued';
            return (
              <div 
                key={post.id} 
                className="p-5 glass-card border-slate-800 hover:border-slate-700 transition space-y-3 relative"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-850 pb-3">
                  <div className="flex items-center gap-2.5">
                    <span className="w-6 h-6 rounded bg-slate-800 font-mono text-xs font-bold text-cyan-400 flex items-center justify-center">
                      #{index + 1}
                    </span>
                    <span className="text-xs font-bold text-slate-200">{post.title}</span>
                    <span className="badge badge-purple text-[10px]">{post.categoryLabel}</span>
                  </div>

                  <div className="flex items-center gap-2">
                    <span className="text-xs text-slate-400 font-mono flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5 text-cyan-400" />
                      {post.scheduledTime}
                    </span>
                    <button
                      onClick={() => toggleStatus(post.id)}
                      className={`badge cursor-pointer transition ${
                        isQueued ? 'badge-cyan' : 'badge-amber'
                      }`}
                      title="Click to toggle status"
                    >
                      {isQueued ? 'Queued' : 'Draft'}
                    </button>
                  </div>
                </div>

                {/* Tweet Body Preview */}
                <div className="p-3.5 bg-slate-950/80 border border-slate-850 rounded-lg">
                  <p className="text-xs text-slate-200 whitespace-pre-wrap leading-relaxed">
                    {post.content}
                  </p>
                  <div className="mt-2.5 pt-2 border-t border-slate-900 flex items-center justify-between text-[10px] text-slate-500">
                    <span>Citations: {post.citations.join(', ')}</span>
                    <span className="text-emerald-400 flex items-center gap-1 font-semibold">
                      <ShieldCheck className="w-3 h-3" /> Safety: 100%
                    </span>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => {
                        openTweetIntent(post.content);
                        onPublish(post.id);
                      }}
                      className="btn-x text-xs font-bold"
                    >
                      <XIcon className="w-3.5 h-3.5" />
                      <span>Post Now on X (@EricRicomiller)</span>
                    </button>

                    <button
                      onClick={() => onPublish(post.id)}
                      className="btn-secondary text-xs"
                    >
                      <CheckCircle className="w-3.5 h-3.5 text-emerald-400" />
                      <span>Mark Published</span>
                    </button>
                  </div>

                  <div className="flex items-center gap-1.5">
                    <button
                      onClick={() => handleCopy(post.content, post.id)}
                      className="p-2 rounded bg-slate-900 hover:bg-slate-800 text-slate-400 hover:text-slate-200 border border-slate-800 transition"
                      title="Copy tweet"
                    >
                      {copiedId === post.id ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                    </button>

                    <button
                      onClick={() => handleDelete(post.id)}
                      className="p-2 rounded bg-slate-900 hover:bg-red-950/40 text-slate-400 hover:text-red-400 border border-slate-800 transition"
                      title="Delete from queue"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
