'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import type { Target, Application, ApplicationMethod, MarketSnapshot } from '@/lib/types';
import { targets as initialTargets, applications as initialApplications } from '@/lib/data';
import type { ExtractedSkill } from '@/lib/resumeParser';

export type TabType =
  | 'command-center'
  | 'active-targets'
  | 'application-log'
  | 'resume-intel'
  | 'market-radar'
  | 'skill-gaps';

interface Toast {
  message: string;
  type: 'success' | 'info';
}

interface NavContextType {
  activeTab: TabType;
  setActiveTab: (tab: TabType) => void;
  targets: Target[];
  setTargets: React.Dispatch<React.SetStateAction<Target[]>>;
  applications: Application[];
  applyToTarget: (target: Target, method: ApplicationMethod, notes?: string) => void;
  isApplied: (targetId: string) => boolean;
  getApplication: (targetId: string) => Application | undefined;
  stats: MarketSnapshot;
  outreachTarget: Target | null;
  setOutreachTarget: (target: Target | null) => void;
  toast: Toast | null;
  showToast: (message: string, type?: 'success' | 'info') => void;
  handleTargetsFound: (newTargets: Target[], skills: ExtractedSkill[], title: string) => void;
  mobileDrawerOpen: boolean;
  setMobileDrawerOpen: (open: boolean) => void;
  toggleMobileDrawer: () => void;
}

const NavContext = createContext<NavContextType | undefined>(undefined);

export function NavProvider({ children }: { children: React.ReactNode }) {
  const [activeTab, setActiveTab] = useState<TabType>('command-center');
  const [targets, setTargets] = useState<Target[]>(initialTargets);
  const [applications, setApplications] = useState<Application[]>(initialApplications);
  const [outreachTarget, setOutreachTarget] = useState<Target | null>(null);
  const [toast, setToast] = useState<Toast | null>(null);
  const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false);
  const toggleMobileDrawer = () => setMobileDrawerOpen((prev) => !prev);

  const computeStats = (tgts: Target[], apps: Application[]): MarketSnapshot => {
    const totalScore = tgts.reduce((sum, t) => sum + t.scores.strikeScore, 0);
    const avgScore = tgts.length > 0 ? Math.round(totalScore / tgts.length) : 75;
    return {
      activeRoles30mi: tgts.length,
      primeTargets: tgts.filter((t) => t.priority === 'HIGH_VALUE').length,
      appsSubmitted: apps.length,
      strikeRate: avgScore,
      remoteOpportunities: tgts.filter((t) => t.isRemote).length,
      avgSalaryRange: '$165K – $240K',
      hotStacks: Array.from(new Set(tgts.flatMap((t) => t.techStack))).slice(0, 8),
      topCompanyStages: Array.from(new Set(tgts.map((t) => t.companyStage))).slice(0, 4),
    };
  };

  const [stats, setStats] = useState<MarketSnapshot>(() => computeStats(initialTargets, initialApplications));

  useEffect(() => {
    try {
      const savedApps = localStorage.getItem('acq_applications');
      if (savedApps) {
        const parsed = JSON.parse(savedApps);
        if (Array.isArray(parsed) && parsed.length > 0) {
          setApplications(parsed);
          setStats(computeStats(targets, parsed));
        }
      }
    } catch {
      // Keep defaults
    }
  }, []);

  const showToast = (message: string, type: 'success' | 'info' = 'success') => {
    setToast({ message, type });
    setTimeout(() => {
      setToast(null);
    }, 4500);
  };

  const isApplied = (targetId: string) => {
    return applications.some((a) => a.targetId === targetId);
  };

  const getApplication = (targetId: string) => {
    return applications.find((a) => a.targetId === targetId);
  };

  const applyToTarget = (target: Target, method: ApplicationMethod = 'MANUAL', notes?: string) => {
    const existingIndex = applications.findIndex((a) => a.targetId === target.id);
    let updatedApps: Application[];

    const todayStr = new Date().toISOString().split('T')[0];

    if (existingIndex >= 0) {
      updatedApps = [...applications];
      updatedApps[existingIndex] = {
        ...updatedApps[existingIndex],
        status: 'SUBMITTED',
        method,
        dateApplied: todayStr,
        notes: notes || updatedApps[existingIndex].notes,
      };
    } else {
      const newApp: Application = {
        id: `APP-${Date.now().toString().slice(-4)}`,
        targetId: target.id,
        company: target.company,
        role: target.role,
        method,
        status: 'SUBMITTED',
        dateApplied: todayStr,
        contactName: target.hiringManager,
        contactEmail: target.hiringManagerEmail,
        strikeScore: target.scores.strikeScore,
        notes: notes || `Direct submission to ${target.company}`,
      };
      updatedApps = [newApp, ...applications];
    }

    setApplications(updatedApps);
    try {
      localStorage.setItem('acq_applications', JSON.stringify(updatedApps));
    } catch {}

    setTargets((prev) =>
      prev.map((t) => {
        if (t.id === target.id) {
          const updatedActions = t.actions.map((act) => {
            if (act.type === 'APPLIED' || act.type === 'DIRECT_EMAIL') {
              return { ...act, completed: true, timestamp: new Date().toISOString() };
            }
            return act;
          });
          const hasAppliedAction = updatedActions.some((a) => a.type === 'APPLIED');
          if (!hasAppliedAction) {
            updatedActions.push({
              type: 'APPLIED',
              completed: true,
              detail: `Application submitted via ${method}`,
              timestamp: new Date().toISOString(),
            });
          }
          return { ...t, actions: updatedActions };
        }
        return t;
      })
    );

    setStats(computeStats(targets, updatedApps));
    showToast(`Application tracked for ${target.role} at ${target.company}!`, 'success');
  };

  const handleTargetsFound = (newTargets: Target[], skills: ExtractedSkill[], _title: string) => {
    setTargets(newTargets);
    setStats(computeStats(newTargets, applications));
    showToast(`Extracted ${skills.length} skills and refreshed ${newTargets.length} matched targets.`, 'info');
  };

  return (
    <NavContext.Provider
      value={{
        activeTab,
        setActiveTab,
        targets,
        setTargets,
        applications,
        applyToTarget,
        isApplied,
        getApplication,
        stats,
        outreachTarget,
        setOutreachTarget,
        toast,
        showToast,
        handleTargetsFound,
        mobileDrawerOpen,
        setMobileDrawerOpen,
        toggleMobileDrawer,
      }}
    >
      {children}
    </NavContext.Provider>
  );
}

export function useNav() {
  const context = useContext(NavContext);
  if (!context) {
    throw new Error('useNav must be used within a NavProvider');
  }
  return context;
}
