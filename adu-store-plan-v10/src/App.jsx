import React, { useState } from 'react';
import Navbar from './components/Navbar';
import QuizModal from './components/QuizModal';
import LeadDrawer from './components/LeadDrawer';
import ProfitCalculator from './components/ProfitCalculator';

import DashboardView from './views/DashboardView';
import LeadsView from './views/LeadsView';
import PipelineView from './views/PipelineView';
import NurtureView from './views/NurtureView';
import CampaignsView from './views/CampaignsView';

import { INITIAL_LEADS } from './data/initialLeads';

export default function App() {
  const [currentTab, setCurrentTab] = useState('dashboard');
  const [leads, setLeads] = useState(INITIAL_LEADS);
  const [selectedLead, setSelectedLead] = useState(null);
  const [isQuizOpen, setIsQuizOpen] = useState(false);

  const handleAddLead = (newLead) => {
    setLeads(prev => [newLead, ...prev]);
    setSelectedLead(newLead);
  };

  const handleUpdateLeadStage = (leadId, newStage) => {
    setLeads(prev => prev.map(l => {
      if (l.id === leadId) {
        const updatedActivities = [
          ...(l.activities || []),
          {
            id: `act-${Date.now()}`,
            kind: 'stage_change',
            summary: `Pipeline stage updated to ${newStage}`,
            createdAt: new Date().toISOString()
          }
        ];
        return { ...l, stage: newStage, activities: updatedActivities, updatedAt: new Date().toISOString() };
      }
      return l;
    }));

    if (selectedLead && selectedLead.id === leadId) {
      setSelectedLead(prev => ({ ...prev, stage: newStage }));
    }
  };

  const handleAddActivity = (leadId, newActivity) => {
    setLeads(prev => prev.map(l => {
      if (l.id === leadId) {
        const updatedActivities = [...(l.activities || []), newActivity];
        return { ...l, activities: updatedActivities, updatedAt: new Date().toISOString() };
      }
      return l;
    }));

    if (selectedLead && selectedLead.id === leadId) {
      setSelectedLead(prev => ({
        ...prev,
        activities: [...(prev.activities || []), newActivity]
      }));
    }
  };

  return (
    <div className="min-h-screen bg-paper text-slate-800 font-sans flex flex-col md:flex-row pb-16 md:pb-0">
      
      {/* Navigation Sidebar & Header */}
      <Navbar
        currentTab={currentTab}
        setCurrentTab={setCurrentTab}
        onOpenQuiz={() => setIsQuizOpen(true)}
        leadsCount={leads.length}
      />

      {/* Main Content Area */}
      <main className="flex-1 md:ml-64 p-4 sm:p-6 md:p-8 max-w-7xl mx-auto w-full">
        {currentTab === 'dashboard' && (
          <DashboardView
            leads={leads}
            onSelectLead={setSelectedLead}
            onOpenQuiz={() => setIsQuizOpen(true)}
            setCurrentTab={setCurrentTab}
          />
        )}

        {currentTab === 'leads' && (
          <LeadsView
            leads={leads}
            onSelectLead={setSelectedLead}
            onOpenQuiz={() => setIsQuizOpen(true)}
          />
        )}

        {currentTab === 'pipeline' && (
          <PipelineView
            leads={leads}
            onSelectLead={setSelectedLead}
            onUpdateLeadStage={handleUpdateLeadStage}
          />
        )}

        {currentTab === 'nurture' && (
          <NurtureView leads={leads} />
        )}

        {currentTab === 'campaigns' && (
          <CampaignsView />
        )}

        {currentTab === 'calculator' && (
          <ProfitCalculator />
        )}
      </main>

      {/* Modals & Slide-Over Drawers */}
      <QuizModal
        isOpen={isQuizOpen}
        onClose={() => setIsQuizOpen(false)}
        onAddLead={handleAddLead}
      />

      <LeadDrawer
        lead={selectedLead}
        onClose={() => setSelectedLead(null)}
        onUpdateLeadStage={handleUpdateLeadStage}
        onAddActivity={handleAddActivity}
      />

    </div>
  );
}
