import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Sidebar from './components/Sidebar';
import Dashboard from './components/Dashboard';
import QueueManager from './components/QueueManager';
import PostGenerator from './components/PostGenerator';
import ArchiveManager from './components/ArchiveManager';
import LegalCitations from './components/LegalCitations';
import DailyBriefing from './components/DailyBriefing';
import SettingsModal from './components/SettingsModal';
import { INITIAL_POSTS } from './lib/initialData';

export default function App() {
  const [activeTab, setActiveTab] = useState('briefing'); // Default to the daily 8 AM action briefing!
  const [posts, setPosts] = useState(() => {
    try {
      const saved = localStorage.getItem('x_posts_data_v5');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length >= 30) return parsed;
      }
    } catch (e) {
      console.error(e);
    }
    return INITIAL_POSTS;
  });
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);

  useEffect(() => {
    localStorage.setItem('x_posts_data_v5', JSON.stringify(posts));
  }, [posts]);

  const handlePublish = (postId) => {
    setPosts(prev => prev.map(p => {
      if (p.id === postId) {
        return {
          ...p,
          status: 'published',
          publishedAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) + ' Today'
        };
      }
      return p;
    }));
  };

  const handleAddToQueue = (newPost) => {
    setPosts(prev => [newPost, ...prev]);
    setActiveTab('queue');
  };

  const handleLogManualReply = (newArchivedItem) => {
    setPosts(prev => [newArchivedItem, ...prev]);
  };

  const queueCount = posts.filter(p => p.status === 'queued' || p.status === 'draft').length;
  const archiveCount = posts.filter(p => p.status === 'published').length;

  return (
    <div className="min-h-screen bg-slate-950 flex flex-col font-sans">
      <Header
        onOpenSettings={() => setIsSettingsOpen(true)}
        onOpenNewPost={() => setActiveTab('generator')}
        activeTab={activeTab}
        queueCount={queueCount}
      />

      <div className="flex-1 flex flex-col md:flex-row">
        <Sidebar
          activeTab={activeTab}
          setActiveTab={setActiveTab}
          queueCount={queueCount}
          archiveCount={archiveCount}
        />

        <main className="flex-1 p-6 max-w-7xl mx-auto w-full overflow-y-auto">
          {activeTab === 'briefing' && (
            <DailyBriefing
              onLogToArchive={handleLogManualReply}
            />
          )}

          {activeTab === 'dashboard' && (
            <Dashboard
              posts={posts}
              onPublish={handlePublish}
              onScheduleTab={() => setActiveTab('queue')}
              onGeneratorTab={() => setActiveTab('generator')}
            />
          )}

          {activeTab === 'queue' && (
            <QueueManager
              posts={posts}
              setPosts={setPosts}
              onPublish={handlePublish}
              onOpenNewPost={() => setActiveTab('generator')}
            />
          )}

          {activeTab === 'generator' && (
            <PostGenerator
              onAddToQueue={handleAddToQueue}
            />
          )}

          {activeTab === 'archive' && (
            <ArchiveManager
              posts={posts}
              setPosts={setPosts}
            />
          )}

          {activeTab === 'legal' && (
            <LegalCitations />
          )}
        </main>
      </div>

      <SettingsModal
        isOpen={isSettingsOpen}
        onClose={() => setIsSettingsOpen(false)}
      />
    </div>
  );
}
