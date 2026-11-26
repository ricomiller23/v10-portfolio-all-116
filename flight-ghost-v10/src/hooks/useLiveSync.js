import { useState, useEffect, useCallback } from 'react';

export function useLiveSync(intervalMs = 60000) {
  const [lastSync, setLastSync] = useState(new Date());
  const [isSyncing, setIsSyncing] = useState(false);
  const [secondsAgo, setSecondsAgo] = useState(0);

  const performSync = useCallback(() => {
    setIsSyncing(true);
    setTimeout(() => {
      setLastSync(new Date());
      setIsSyncing(false);
      setSecondsAgo(0);
    }, 450);
  }, []);

  useEffect(() => {
    const timer = setInterval(() => {
      setSecondsAgo(Math.floor((new Date() - lastSync) / 1000));
    }, 1000);
    return () => clearInterval(timer);
  }, [lastSync]);

  useEffect(() => {
    const interval = setInterval(() => {
      performSync();
    }, intervalMs);
    return () => clearInterval(interval);
  }, [performSync, intervalMs]);

  useEffect(() => {
    const handleVisibility = () => {
      if (document.visibilityState === 'visible') {
        performSync();
      }
    };
    const handleFocus = () => performSync();
    const handlePageShow = () => performSync();

    document.addEventListener('visibilitychange', handleVisibility);
    window.addEventListener('focus', handleFocus);
    window.addEventListener('pageshow', handlePageShow);

    return () => {
      document.removeEventListener('visibilitychange', handleVisibility);
      window.removeEventListener('focus', handleFocus);
      window.removeEventListener('pageshow', handlePageShow);
    };
  }, [performSync]);

  return { lastSync, isSyncing, secondsAgo, performSync };
}
