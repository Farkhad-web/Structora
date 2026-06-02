import React, { createContext, useContext, useState } from 'react';
import { ViewState, RepositoryData } from './types';

interface AppContextType {
  currentView: ViewState;
  setCurrentView: (view: ViewState) => void;
  currentRepo: RepositoryData;
  setCurrentRepo: (repo: RepositoryData) => void;
  targetNodeId: string | null;
  setTargetNodeId: (id: string | null) => void;
  impactQuery: string;
  setImpactQuery: (query: string) => void;
  toast: { message: string; type: 'success' | 'info' | 'error' } | null;
  showToast: (message: string, type?: 'success' | 'info' | 'error') => void;
}

const defaultRepo: RepositoryData = { 
  id: '1', 
  name: 'frontend-monorepo', 
  branch: 'main', 
  components: 142,
  services: 24,
  documented: 82,
  version: 'v1.2.0' 
};

const AppContext = createContext<AppContextType | null>(null);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [currentView, setCurrentView] = useState<ViewState>('overview');
  const [currentRepo, setCurrentRepo] = useState<RepositoryData>(defaultRepo);
  const [targetNodeId, setTargetNodeId] = useState<string | null>(null);
  const [impactQuery, setImpactQuery] = useState('');
  const [toast, setToast] = useState<AppContextType['toast']>(null);

  const showToast = (message: string, type: 'success' | 'info' | 'error' = 'info') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 4000);
  };

  return (
    <AppContext.Provider 
      value={{ 
        currentView, setCurrentView, 
        currentRepo, setCurrentRepo, 
        targetNodeId, setTargetNodeId, 
        impactQuery, setImpactQuery, 
        toast, showToast 
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export const useAppContext = () => {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useAppContext must be used within AppProvider');
  return ctx;
};
