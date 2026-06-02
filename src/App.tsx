/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Sidebar } from './components/Sidebar';
import { ArchitectureGraph } from './components/ArchitectureGraph';
import { ImpactAnalysis } from './components/ImpactAnalysis';
import { OnboardingGuide } from './components/OnboardingGuide';
import { Overview } from './components/Overview';
import { Settings } from './components/Settings';
import { Toast } from './components/Toast';
import { AppProvider, useAppContext } from './AppContext';

function AppContent() {
  const { currentView } = useAppContext();

  return (
    <div className="flex h-screen bg-[#F8F9FA] text-[#1A1A1A] overflow-hidden">
      <Sidebar />
      <main className="flex-1 overflow-y-auto bg-white border-l border-gray-200 relative">
        <div className="h-full">
          {currentView === 'overview' && <Overview />}
          {currentView === 'architecture' && <ArchitectureGraph />}
          {currentView === 'impact' && <ImpactAnalysis />}
          {currentView === 'onboarding' && <OnboardingGuide />}
          {currentView === 'settings' && <Settings />}
        </div>
        <Toast />
      </main>
    </div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}
