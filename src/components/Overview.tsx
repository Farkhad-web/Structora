import React, { useState } from 'react';
import { ShieldAlert, BookOpen, GitPullRequest, Code2, Users, ArrowUpRight, RefreshCw } from 'lucide-react';
import { motion } from 'motion/react';
import { useAppContext } from '../AppContext';

export function Overview() {
  const { currentRepo, setCurrentView, setTargetNodeId, setImpactQuery, showToast } = useAppContext();
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  // Dynamic stats based on repo
  const stats = [
    { label: 'Total Components', value: currentRepo.components, icon: <Code2 />, trend: '+12 this week' },
    { label: 'API Services', value: currentRepo.services, icon: <ArrowUpRight />, trend: 'Stable' },
    { label: 'Documentation Cover', value: `${currentRepo.documented}%`, icon: <BookOpen />, trend: '+4% since last PR' },
    { label: 'Active Contributors', value: '8', icon: <Users />, trend: '2 new' },
  ];

  const handleReAnalyze = () => {
    setIsAnalyzing(true);
    setTimeout(() => {
      setIsAnalyzing(false);
      showToast('Repository analysis complete. Index up to date.', 'success');
    }, 2000);
  };

  const handleRiskClick = (nodeId: string) => {
    setTargetNodeId(nodeId);
    setCurrentView('architecture');
  };

  const handlePrClick = (query: string) => {
    setImpactQuery(query);
    setCurrentView('impact');
  };

  return (
    <div className="p-8 max-w-6xl mx-auto h-full overflow-y-auto">
      <div className="mb-8 flex justify-between items-end">
        <div>
          <h2 className="text-2xl font-semibold mb-2 text-black">Repository Overview</h2>
          <p className="text-gray-500">{currentRepo.name} analyzed at {currentRepo.branch} (a1b2c3d)</p>
        </div>
        <button 
          onClick={handleReAnalyze}
          disabled={isAnalyzing}
          className="bg-black hover:bg-gray-800 text-white px-4 py-2 rounded-md font-medium text-sm transition-colors flex items-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed"
        >
          {isAnalyzing && <RefreshCw className="w-4 h-4 animate-spin shrink-0" />}
          {isAnalyzing ? 'Analyzing...' : 'Re-Analyze Repo'}
        </button>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {stats.map((stat, i) => (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            key={stat.label} 
            className="bg-white p-5 rounded-xl border border-gray-200 shadow-sm"
          >
            <div className="flex justify-between items-start mb-4">
              <div className="p-2 bg-gray-100 rounded-lg text-gray-600 flex items-center justify-center">
                {React.cloneElement(stat.icon as React.ReactElement, { className: 'w-5 h-5' })}
              </div>
              <span className="text-[10px] font-bold tracking-widest text-green-700 bg-green-50 uppercase px-2 py-1 rounded-full border border-green-200/50">
                {stat.trend}
              </span>
            </div>
            <h3 className="text-3xl font-bold text-black mb-1">{stat.value}</h3>
            <p className="text-sm text-gray-500 font-medium">{stat.label}</p>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Issues & Warnings */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white border border-gray-200 rounded-xl overflow-hidden shadow-sm">
            <div className="p-5 border-b border-gray-200 flex items-center justify-between">
              <h3 className="font-semibold flex items-center gap-2 text-black">
                <ShieldAlert className="w-5 h-5 text-red-600" />
                Architectural Risk Areas
              </h3>
              <span className="text-[10px] font-bold text-gray-400 tracking-widest uppercase">Click to inspect</span>
            </div>
            
            <div className="divide-y divide-gray-200">
              {[
                { nodeId: 'store', title: 'Circular Dependency', desc: 'AuthContext -> UserStore -> ApiService -> AuthContext', severity: 'high' },
                { nodeId: 'dash', title: 'God Component', desc: 'Dashboard.tsx imports 42 distinct local modules and is 1,200 lines.', severity: 'medium' },
                { nodeId: 'db', title: 'Missing Documentation', desc: 'PaymentFlow component has no generated docs or README.', severity: 'low' },
              ].map((issue, i) => (
                <div 
                  key={i} 
                  onClick={() => handleRiskClick(issue.nodeId)} 
                  className="p-5 hover:bg-gray-50 transition-colors cursor-pointer group"
                >
                  <div className="flex items-start justify-between">
                    <div>
                      <h4 className="font-medium text-gray-800 mb-1 group-hover:text-black transition-colors">{issue.title}</h4>
                      <p className="text-xs text-gray-600 font-mono bg-gray-100 px-2 py-1 rounded border border-gray-200 inline-block">
                        {issue.desc}
                      </p>
                    </div>
                    <span className={`text-[10px] px-2 py-1 rounded font-bold uppercase tracking-widest shrink-0
                      ${issue.severity === 'high' ? 'bg-red-50 text-red-700 border border-red-100' : 
                        issue.severity === 'medium' ? 'bg-amber-50 text-amber-700 border border-amber-100' : 
                        'bg-gray-100 text-gray-600 border border-gray-200'}`}
                    >
                      {issue.severity}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Recent Pull Requests */}
        <div className="space-y-6">
          <div className="bg-white border border-gray-200 rounded-xl overflow-hidden shadow-sm">
            <div className="p-5 border-b border-gray-200 flex items-center gap-2">
              <GitPullRequest className="w-5 h-5 text-gray-400" />
              <h3 className="font-semibold text-black">Recent Pull Requests</h3>
            </div>
            <div className="p-5 space-y-4">
              {[
                { pr: '#123', label: 'feat: add OAuth google provider', time: '2h ago', status: 'merged', query: 'OAuthProvider.tsx' },
                { pr: '#122', label: 'fix: circular dependency in store', time: '5h ago', status: 'pending', query: 'StateStore' },
                { pr: '#121', label: 'docs: auto-update for payment API', time: '1d ago', status: 'merged', query: '/api/payment' },
              ].map((item, i) => (
                <div 
                  key={i} 
                  onClick={() => handlePrClick(item.query)}
                  className="flex gap-3 p-2 -mx-2 rounded hover:bg-gray-50 cursor-pointer group transition-colors"
                >
                  <div className={`mt-1 flex-shrink-0 w-2 h-2 rounded-full ${item.status === 'merged' ? 'bg-black' : 'bg-gray-300'}`} />
                  <div>
                    <h4 className="text-sm font-medium text-gray-800 truncate pr-4 group-hover:text-black transition-colors">{item.label}</h4>
                    <div className="flex gap-2 items-center mt-1">
                      <span className="text-xs font-mono text-gray-500">{item.pr}</span>
                      <span className="text-xs text-gray-400">{item.time}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
