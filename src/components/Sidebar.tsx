import React, { useState } from 'react';
import { Network, Search, FileText, Database, GitBranch, Settings as SettingsIcon, Activity, ChevronDown, Check } from 'lucide-react';
import { useAppContext } from '../AppContext';
import { ViewState, RepositoryData } from '../types';

export function Sidebar() {
  const { currentView, setCurrentView, currentRepo, setCurrentRepo, showToast } = useAppContext();
  const [isRepoDropdownOpen, setIsRepoDropdownOpen] = useState(false);

  const repos: RepositoryData[] = [
    { id: '1', name: 'frontend-monorepo', branch: 'main', components: 142, services: 24, documented: 82, version: 'v1.2.0' },
    { id: '2', name: 'apollo-gateway', branch: 'master', components: 4, services: 3, documented: 95, version: 'v2.4.1' },
    { id: '3', name: 'auth-microservice', branch: 'dev', components: 12, services: 5, documented: 60, version: 'v0.9.0' },
  ];

  const handleRepoChange = (repo: RepositoryData) => {
    setCurrentRepo(repo);
    setIsRepoDropdownOpen(false);
    showToast(`Switched repository to ${repo.name}`, 'success');
  };

  const navItems: { id: ViewState; label: string; icon: React.ReactNode }[] = [
    { id: 'overview', label: 'Overview', icon: <Database className="w-4 h-4" /> },
    { id: 'architecture', label: 'Architecture', icon: <Network className="w-4 h-4" /> },
    { id: 'impact', label: 'Impact Analysis', icon: <Activity className="w-4 h-4" /> },
    { id: 'onboarding', label: 'Onboarding Guide', icon: <FileText className="w-4 h-4" /> },
  ];

  return (
    <div className="w-64 bg-[#FBFBFB] flex flex-col h-full border-r border-gray-200 relative z-20">
      <div className="p-5">
        <div className="flex items-center gap-2 mb-8">
          <div className="w-8 h-8 rounded-md bg-black flex items-center justify-center">
             <div className="w-4 h-4 border-2 border-white rotate-45"></div>
          </div>
          <div>
            <h1 className="font-bold tracking-tight text-lg text-black">Structora</h1>
            <p className="text-[10px] text-gray-500 font-mono">{currentRepo.version}</p>
          </div>
        </div>

        <div className="mb-6 relative">
          <div className="text-[10px] font-bold tracking-widest text-gray-400 uppercase mb-3 text-center">Target Repository</div>
          <button 
            onClick={() => setIsRepoDropdownOpen(!isRepoDropdownOpen)}
            className="w-full flex items-center justify-between bg-white border border-gray-200 rounded-md py-2 px-3 hover:border-gray-300 transition-colors shadow-sm"
          >
            <div className="flex items-center gap-2 overflow-hidden">
              <GitBranch className="w-4 h-4 text-gray-400 shrink-0" />
              <span className="text-sm text-gray-800 font-medium truncate">{currentRepo.name}</span>
            </div>
            <ChevronDown className={`w-4 h-4 text-gray-400 shrink-0 transition-transform ${isRepoDropdownOpen ? 'rotate-180' : ''}`} />
          </button>

          {isRepoDropdownOpen && (
            <>
              <div 
                className="fixed inset-0 z-40" 
                onClick={() => setIsRepoDropdownOpen(false)}
              ></div>
              <div className="absolute top-full left-0 right-0 mt-1 bg-white border border-gray-200 rounded-md shadow-lg z-50 overflow-hidden">
                {repos.map(repo => (
                  <button
                    key={repo.id}
                    onClick={() => handleRepoChange(repo)}
                    className="w-full text-left px-3 py-2 text-sm text-gray-700 hover:bg-gray-50 flex items-center justify-between"
                  >
                    <span className="truncate pr-2">{repo.name}</span>
                    {repo.id === currentRepo.id && <Check className="w-3.5 h-3.5 text-black shrink-0" />}
                  </button>
                ))}
              </div>
            </>
          )}
        </div>

        <div className="space-y-1">
          <div className="text-[10px] font-bold tracking-widest text-gray-400 uppercase mb-2 mt-4 text-center">Analysis Tools</div>
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setCurrentView(item.id)}
              className={`w-full flex items-center gap-3 px-3 py-2 rounded-md text-sm transition-colors ${
                currentView === item.id 
                  ? 'bg-gray-100 text-black font-medium border border-gray-200' 
                  : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
              }`}
            >
              {item.icon}
              {item.label}
            </button>
          ))}
        </div>
      </div>
      
      <div className="mt-auto p-5 border-t border-gray-200">
        <button 
          onClick={() => setCurrentView('settings')}
          className={`w-full flex items-center gap-3 px-3 py-2 text-sm rounded-md transition-colors ${
            currentView === 'settings' 
              ? 'bg-gray-100 text-black font-medium border border-gray-200' 
              : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
          }`}
        >
          <SettingsIcon className="w-4 h-4" />
          Settings
        </button>
      </div>
    </div>
  );
}
