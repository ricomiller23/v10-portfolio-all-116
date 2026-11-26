import React, { useState } from 'react';
import { 
  Archive, 
  Search, 
  Download, 
  ExternalLink, 
  CheckCircle, 
  MessageSquare, 
  Copy, 
  Check,
  Plus
} from 'lucide-react';
import XIcon from './XIcon';

export default function ArchiveManager({ posts, setPosts }) {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [replyInput, setReplyInput] = useState({});
  const [copiedId, setCopiedId] = useState(null);

  const publishedPosts = posts.filter(p => p.status === 'published');

  const filteredPosts = publishedPosts.filter(post => {
    const matchesSearch = post.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          post.content.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCat = selectedCategory === 'all' || post.category === selectedCategory;
    return matchesSearch && matchesCat;
  });

  const handleCopy = (text, id) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const handleAddReply = (postId) => {
    const text = replyInput[postId];
    if (!text || !text.trim()) return;

    setPosts(posts.map(p => {
      if (p.id === postId) {
        const replies = p.replies || [];
        return {
          ...p,
          replies: [...replies, { id: Date.now(), text: text.trim(), date: new Date().toLocaleString() }]
        };
      }
      return p;
    }));

    setReplyInput({ ...replyInput, [postId]: '' });
  };

  const exportArchiveJSON = () => {
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(publishedPosts, null, 2));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute("href", dataStr);
    downloadAnchor.setAttribute("download", `X_EricRicomiller_Archive_${Date.now()}.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
  };

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 bg-slate-900 border border-slate-800 rounded-xl">
        <div>
          <div className="flex items-center gap-2">
            <h2 className="text-sm font-bold text-slate-100 uppercase tracking-wider">
              Published Disclosures & Reply Archive
            </h2>
            <span className="badge badge-emerald font-mono text-[10px]">
              {publishedPosts.length} Archived
            </span>
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Complete audit trail of published statements and public replies from <strong>@EricRicomiller</strong>.
          </p>
        </div>

        <button 
          onClick={exportArchiveJSON}
          disabled={publishedPosts.length === 0}
          className="btn-secondary text-xs flex items-center gap-2 self-start sm:self-auto disabled:opacity-50"
        >
          <Download className="w-3.5 h-3.5" />
          <span>Export Archive (JSON)</span>
        </button>
      </div>

      {/* Filters & Search */}
      <div className="flex flex-col sm:flex-row items-center gap-3">
        <div className="relative flex-1 w-full">
          <Search className="w-4 h-4 text-slate-500 absolute left-3 top-2.5" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search archived disclosures, citations, ticker symbols..."
            className="w-full bg-slate-950 border border-slate-800 rounded-lg pl-9 pr-3 py-2 text-xs text-slate-100 focus:outline-none focus:border-cyan-500"
          />
        </div>

        <div className="flex items-center gap-2 w-full sm:w-auto">
          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-xs text-slate-300 focus:outline-none focus:border-cyan-500"
          >
            <option value="all">All Categories</option>
            <option value="default">3-Month Default</option>
            <option value="money-laundering">Money Laundering</option>
            <option value="finra">FINRA Rule 6490</option>
            <option value="sec">SEC Rule 10b-5</option>
            <option value="tax-evasion">IRS Tax Evasion</option>
          </select>
        </div>
      </div>

      {/* Posts List */}
      <div className="space-y-4">
        {filteredPosts.length === 0 ? (
          <div className="p-12 glass-card text-center space-y-3">
            <Archive className="w-10 h-10 text-slate-600 mx-auto" />
            <p className="text-sm font-bold text-slate-300">No published posts found</p>
            <p className="text-xs text-slate-500">
              When posts from the queue are published or triggered, they will appear here in the permanent audit trail.
            </p>
          </div>
        ) : (
          filteredPosts.map((post) => (
            <div key={post.id} className="p-5 glass-card border-slate-800 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-850 pb-3">
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-emerald-400" />
                  <span className="text-xs font-bold text-slate-200">{post.title}</span>
                  <span className="badge badge-emerald text-[10px]">Published</span>
                  <span className="badge badge-purple text-[10px]">{post.categoryLabel}</span>
                </div>

                <div className="flex items-center gap-2">
                  <span className="text-[11px] font-mono text-slate-500">
                    {post.publishedAt || 'Logged Today'}
                  </span>
                  <a
                    href="https://x.com/EricRicomiller"
                    target="_blank"
                    rel="noreferrer"
                    className="btn-x text-[11px] py-1 px-2.5"
                  >
                    <XIcon className="w-3 h-3" />
                    <span>View on Profile</span>
                    <ExternalLink className="w-3 h-3 text-slate-400" />
                  </a>
                </div>
              </div>

              {/* Tweet Content */}
              <div className="p-3.5 bg-slate-950/80 border border-slate-850 rounded-lg">
                <p className="text-xs text-slate-200 whitespace-pre-wrap leading-relaxed">
                  {post.content}
                </p>
                <div className="mt-2.5 pt-2 border-t border-slate-900 flex items-center justify-between text-[10px] text-slate-500">
                  <span>Citations: {post.citations?.join(', ')}</span>
                  <button
                    onClick={() => handleCopy(post.content, post.id)}
                    className="text-cyan-400 hover:underline flex items-center gap-1"
                  >
                    {copiedId === post.id ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
                    <span>{copiedId === post.id ? 'Copied' : 'Copy Text'}</span>
                  </button>
                </div>
              </div>

              {/* Reply Logger Section */}
              <div className="pt-2 space-y-2">
                <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-400">
                  <MessageSquare className="w-3.5 h-3.5 text-cyan-400" />
                  <span>Logged Public Replies & Notes ({post.replies?.length || 0})</span>
                </div>

                {post.replies && post.replies.length > 0 && (
                  <div className="space-y-1.5 pl-4 border-l-2 border-slate-800">
                    {post.replies.map((rep) => (
                      <div key={rep.id} className="p-2 bg-slate-950 rounded border border-slate-850 text-xs">
                        <p className="text-slate-300">{rep.text}</p>
                        <span className="text-[10px] text-slate-500 font-mono mt-1 block">{rep.date}</span>
                      </div>
                    ))}
                  </div>
                )}

                <div className="flex items-center gap-2">
                  <input
                    type="text"
                    value={replyInput[post.id] || ''}
                    onChange={(e) => setReplyInput({ ...replyInput, [post.id]: e.target.value })}
                    placeholder="Log a reply received or interaction note..."
                    className="flex-1 bg-slate-950 border border-slate-800 rounded-lg px-3 py-1.5 text-xs text-slate-200 focus:outline-none focus:border-cyan-500"
                  />
                  <button
                    onClick={() => handleAddReply(post.id)}
                    className="btn-secondary text-xs py-1.5 px-3"
                  >
                    <Plus className="w-3 h-3" />
                    <span>Log Reply</span>
                  </button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
