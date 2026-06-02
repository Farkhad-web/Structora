import React from 'react';
import { Terminal, Lightbulb, Book, ArrowRight, ShieldCheck, PlayCircle } from 'lucide-react';
import { motion } from 'motion/react';
import { useAppContext } from '../AppContext';

export function OnboardingGuide() {
  const { currentRepo, showToast } = useAppContext();

  const handleTour = () => {
    showToast('Interactive Tour starting...', 'info');
  };

  return (
    <div className="p-8 max-w-4xl mx-auto h-full overflow-y-auto pb-20">
      <div className="mb-10 text-center">
        <div className="inline-flex items-center gap-2 px-3 py-1 bg-gray-100 text-gray-600 rounded-full text-[10px] font-bold uppercase tracking-widest mb-4 border border-gray-200">
          <ShieldCheck className="w-4 h-4" /> Auto-Generated
        </div>
        <h2 className="text-3xl font-medium mb-4 text-black">Project Onboarding</h2>
        <p className="text-gray-500 text-sm">
          Welcome to <span className="font-mono text-gray-800 bg-gray-100 px-1 rounded">{currentRepo.name}</span>. This guide is dynamically generated based on current codebase architecture and latest PRs.
        </p>
      </div>

      <div className="space-y-8 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-px before:bg-gradient-to-b before:from-transparent before:via-gray-200 before:to-transparent">
        
        {/* Step 1 */}
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active"
        >
          <div className="flex items-center justify-center w-10 h-10 rounded-full border border-gray-200 bg-white text-gray-400 group-[.is-active]:text-green-700 group-[.is-active]:border-green-200 group-[.is-active]:bg-green-50 z-10 shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2">
            <Terminal className="w-5 h-5" />
          </div>
          <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] p-6 rounded-xl border border-gray-200 bg-white shadow-sm">
            <h3 className="font-medium text-black mb-2">1. Local Setup</h3>
            <p className="text-sm text-gray-600 mb-4">
              The project uses Node 18+ and pnpm. Install dependencies and start the dev server.
            </p>
            <div className="bg-gray-50 rounded-md p-3 font-mono text-xs text-gray-700 border border-gray-200 group">
              <div className="flex justify-between items-center opacity-50 mb-2 font-sans text-[10px] uppercase font-bold tracking-widest">
                <span>bash</span>
                <span>Copied!</span>
              </div>
              <div className="text-black">$ pnpm install</div>
              <div className="text-black">$ cp .env.example .env</div>
              <div className="text-black">$ pnpm dev</div>
            </div>
          </div>
        </motion.div>

        {/* Step 2 */}
        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.1 }}
          className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group"
        >
          <div className="flex items-center justify-center w-10 h-10 rounded-full border border-gray-200 bg-white text-gray-400 z-10 shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2">
            <Book className="w-5 h-5" />
          </div>
          <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] p-6 rounded-xl border border-gray-200 bg-white shadow-sm">
            <h3 className="font-medium text-black mb-2">2. Architecture Core</h3>
            <p className="text-sm text-gray-600 mb-4">
              This app follows a strict Feature Slices design pattern. Global state is minimized in favor of component-level hooks and Server State (React Query).
            </p>
            <button onClick={handleTour} className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-black hover:text-gray-600 transition-colors">
              <PlayCircle className="w-4 h-4" /> Run Interactive Tour
            </button>
          </div>
        </motion.div>

        {/* Step 3 */}
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
          className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group"
        >
          <div className="flex items-center justify-center w-10 h-10 rounded-full border border-gray-200 bg-white text-gray-400 z-10 shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2">
            <Lightbulb className="w-5 h-5" />
          </div>
          <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] p-6 rounded-xl border border-gray-200 bg-white shadow-sm">
            <h3 className="font-medium text-black mb-2">3. Coding Conventions</h3>
            <ul className="space-y-3 text-sm text-gray-600">
              <li className="flex gap-2">
                <ArrowRight className="w-4 h-4 text-gray-400 shrink-0 mt-0.5" />
                <span>Components must use named exports, never default exports (except pages).</span>
              </li>
              <li className="flex gap-2">
                <ArrowRight className="w-4 h-4 text-gray-400 shrink-0 mt-0.5" />
                <span>Avoid `useEffect` for data fetching; use `useQuery` wrappers in `/services`.</span>
              </li>
              <li className="flex gap-2">
                <ArrowRight className="w-4 h-4 text-gray-400 shrink-0 mt-0.5" />
                <span>Styles are Tailwind CSS exclusively, composed via `cn()` utility.</span>
              </li>
            </ul>
          </div>
        </motion.div>

      </div>
    </div>
  );
}
