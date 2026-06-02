import React, { useState, useEffect } from 'react';
import { Search, AlertTriangle, GitCommit, FileCode, CheckCircle2, RefreshCw, Terminal } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useAppContext } from '../AppContext';

export function ImpactAnalysis() {
  const { impactQuery, setImpactQuery, showToast } = useAppContext();
  const [searchQuery, setSearchQuery] = useState(impactQuery || '');
  const [analyzedFile, setAnalyzedFile] = useState<string | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [showTerminal, setShowTerminal] = useState(false);
  const [testsPassed, setTestsPassed] = useState(false);

  useEffect(() => {
    if (impactQuery) {
      setSearchQuery(impactQuery);
      handleAnalysis(impactQuery);
      setImpactQuery('');
    }
  }, [impactQuery, setImpactQuery]);

  const handleAnalysis = (query: string) => {
    setIsAnalyzing(true);
    setAnalyzedFile(null);
    setShowTerminal(false);
    setTestsPassed(false);
    
    setTimeout(() => {
      setIsAnalyzing(false);
      setAnalyzedFile(query);
    }, 1200);
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;
    handleAnalysis(searchQuery);
  };

  const runTests = () => {
    setShowTerminal(true);
    setTestsPassed(false);
    setTimeout(() => {
      setTestsPassed(true);
      showToast('E2E Test Suite passed.', 'success');
    }, 2500);
  };

  const requestReview = () => {
    showToast('Review requested from @sarah-connor.', 'info');
  };

  const getImpactData = () => {
    return [
      {
        category: 'Dependent Components',
        count: 12,
        level: 'high',
        items: ['UserProfile.tsx', 'DashboardLayout.tsx', 'SettingsPage.tsx', '+9 more']
      },
      {
        category: 'API Routes',
        count: 3,
        level: 'medium',
        items: ['/api/user/profile', '/api/auth/session', '/api/settings']
      },
      {
        category: 'E2E Tests',
        count: 8,
        level: 'medium',
        items: ['auth.spec.ts', 'user-journey.spec.ts']
      }
    ];
  };

  return (
    <div className="p-8 max-w-5xl mx-auto h-full overflow-y-auto pb-24">
      <div className="mb-10 text-center max-w-2xl mx-auto">
        <h2 className="text-3xl font-medium mb-4 text-black">Impact Analysis</h2>
        <p className="text-gray-500 text-sm">
          Simulate changes to a specific file or module to understand the blast radius before you open a PR.
        </p>
      </div>

      <div className="max-w-2xl mx-auto mb-12">
        <form onSubmit={handleSearch} className="relative">
          <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
            <Search className="h-5 w-5 text-gray-400" />
          </div>
          <input
            type="text"
            className="block w-full pl-11 pr-32 py-4 bg-white border border-gray-200 rounded-xl text-black placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent transition-all shadow-sm"
            placeholder="Search file, component, or service (e.g. AuthContext.tsx)"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
          <div className="absolute inset-y-2 right-2 flex items-center">
            <button
              type="submit"
              disabled={isAnalyzing || !searchQuery.trim()}
              className="px-4 py-2 bg-black hover:bg-gray-800 disabled:opacity-50 disabled:cursor-not-allowed text-white text-sm font-medium rounded-lg transition-colors flex items-center gap-2"
            >
              {isAnalyzing ? (
                <><RefreshCw className="w-4 h-4 animate-spin" /> Analyzing...</>
              ) : (
                'Analyze'
              )}
            </button>
          </div>
        </form>
      </div>

      {isAnalyzing && (
        <div className="flex flex-col items-center justify-center py-20 opacity-50">
          <div className="w-16 h-16 border-4 border-gray-200 border-t-black rounded-full animate-spin mb-4" />
          <p className="text-gray-500 font-mono text-[10px] uppercase font-bold tracking-widest animate-pulse">Computing Dependency Graph...</p>
        </div>
      )}

      {analyzedFile && !isAnalyzing && (
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-8"
        >
          <div className="flex items-center gap-4 p-5 bg-red-50 border border-red-100 rounded-xl shadow-sm">
            <div className="p-3 bg-white border border-red-100 rounded-lg">
              <AlertTriangle className="w-6 h-6 text-red-600" />
            </div>
            <div>
              <h3 className="text-lg font-medium text-red-900">High Impact Warning</h3>
              <p className="text-sm text-red-700 mt-1">
                Modifying <span className="text-black font-mono bg-white border border-red-100 px-1.5 py-0.5 rounded">{analyzedFile}</span> will affect <strong>23 files</strong> across <strong>3 domains</strong>. 
                Consider writing a migration script or ensuring backwards compatibility.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {getImpactData().map((data, i) => (
              <div key={i} className="bg-white border border-gray-200 rounded-xl overflow-hidden shadow-sm">
                <div className={`p-4 border-b border-gray-200 flex justify-between items-center ${
                  data.level === 'high' ? 'bg-red-50' : 'bg-amber-50'
                }`}>
                  <h4 className="font-medium text-black">{data.category}</h4>
                  <span className={`text-[10px] uppercase tracking-widest font-bold px-2 py-1 rounded-full border ${
                    data.level === 'high' ? 'bg-red-50 text-red-700 border-red-100' : 'bg-amber-50 text-amber-700 border-amber-100'
                  }`}>
                    {data.count} Files
                  </span>
                </div>
                <ul className="p-4 space-y-3">
                  {data.items.map((item, j) => (
                    <li key={j} className="flex gap-3 text-sm">
                      <FileCode className="w-4 h-4 text-gray-400 flex-shrink-0 mt-0.5" />
                      <span className={`font-mono ${item.startsWith('+') ? 'text-gray-400 italic' : 'text-gray-700'}`}>
                        {item}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="mt-8">
            <h4 className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-4">Recommended Actions</h4>
            <div className="bg-white border border-gray-200 rounded-xl divide-y divide-gray-200 shadow-sm">
              <div className="p-4 flex gap-4 items-start hover:bg-gray-50 transition-colors">
                <CheckCircle2 className="w-5 h-5 text-green-600 mt-0.5 shrink-0" />
                <div className="flex-1">
                  <h5 className="font-medium text-black">Run End-to-End Suite</h5>
                  <p className="text-xs text-gray-600 mt-1 font-mono bg-gray-50 border border-gray-200 inline-block px-2 py-1 rounded">npm run test:e2e -- --grep "Auth"</p>
                </div>
                <button 
                  onClick={runTests}
                  className="px-4 py-2 bg-black hover:bg-gray-800 text-white rounded text-xs font-medium transition-colors disabled:opacity-50"
                  disabled={showTerminal && !testsPassed}
                >
                  {showTerminal && !testsPassed ? 'Running...' : 'Run Now'}
                </button>
              </div>
              <div className="p-4 flex gap-4 items-start hover:bg-gray-50 transition-colors">
                <GitCommit className="w-5 h-5 text-black mt-0.5 shrink-0" />
                <div className="flex-1">
                  <h5 className="font-medium text-black">Request Review From</h5>
                  <p className="text-sm text-gray-600 mt-1">
                    <span className="text-black font-medium">@sarah-connor</span> (Auth Domain Lead)
                  </p>
                </div>
                <button 
                  onClick={requestReview}
                  className="px-4 py-2 bg-white border border-gray-200 hover:bg-gray-100 text-black rounded text-xs font-medium transition-colors"
                >
                  Request
                </button>
              </div>
            </div>
            
            <AnimatePresence>
              {showTerminal && (
                <motion.div 
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  className="mt-4 bg-black rounded-xl p-4 overflow-hidden border border-gray-800 shadow-xl"
                >
                  <div className="flex items-center gap-2 mb-3 bg-gray-900 -m-4 p-3 border-b border-gray-800">
                    <Terminal className="w-4 h-4 text-gray-400" />
                    <span className="text-xs font-mono text-gray-400 font-bold uppercase tracking-widest">Test Runner</span>
                  </div>
                  <div className="space-y-2 mt-6 font-mono text-[11px] leading-relaxed">
                    <div className="text-gray-400">$ vitest run e2e/auth.spec.ts</div>
                    <div className="text-blue-400 pr-2">RUN v2.4.1 /frontend-monorepo</div>
                    <div className="text-gray-300">✓ auth.spec.ts (8)</div>
                    <div className="text-gray-500 pl-4">✓ user login flow</div>
                    <div className="text-gray-500 pl-4">✓ session expiry</div>
                    {!testsPassed && <div className="text-yellow-400 pl-4 flex items-center gap-2"><div className="w-1.5 h-1.5 bg-yellow-400 rounded-full animate-ping"></div> running api integration checks...</div>}
                    {testsPassed && (
                      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-green-400 mt-4 font-bold border-t border-gray-800 pt-2">
                        Test Files  1 passed (1)
                        <br />Tests  8 passed (8)
                        <br />Time  2.41s
                      </motion.div>
                    )}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </motion.div>
      )}
    </div>
  );
}
