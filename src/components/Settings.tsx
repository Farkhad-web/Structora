import React from 'react';
import { useAppContext } from '../AppContext';

export function Settings() {
  const { showToast } = useAppContext();

  return (
    <div className="p-8 max-w-4xl mx-auto h-full overflow-y-auto">
      <h2 className="text-2xl font-semibold mb-6 text-black">Settings</h2>
      
      <div className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm mb-6">
        <h3 className="font-medium mb-4">Integrations</h3>
        <div className="space-y-4">
          <div className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gray-100 rounded-md flex items-center justify-center font-bold text-gray-700">GH</div>
              <div>
                <p className="font-medium text-sm">GitHub</p>
                <p className="text-xs text-gray-500">Connected to structora-eng</p>
              </div>
            </div>
            <button 
              onClick={() => showToast('GitHub settings copied to clipboard.', 'info')}
              className="px-3 py-1.5 text-xs font-medium border border-gray-200 rounded hover:bg-gray-50 transition-colors"
            >
              Manage
            </button>
          </div>
          <div className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gray-100 rounded-md flex items-center justify-center font-bold text-gray-700">GL</div>
              <div>
                <p className="font-medium text-sm">GitLab</p>
                <p className="text-xs text-gray-500">Not connected</p>
              </div>
            </div>
            <button 
              onClick={() => showToast('GitLab OAuth flow initiated.', 'info')}
              className="px-3 py-1.5 text-xs font-medium bg-black text-white hover:bg-gray-800 rounded flex items-center gap-2 transition-colors"
            >
              Connect
            </button>
          </div>
        </div>
      </div>

      <div className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm">
        <h3 className="font-medium mb-4">API Access</h3>
        <p className="text-sm text-gray-500 mb-4">Generate tokens for CI/CD integration to automatically map codebases on every PR.</p>
        <button 
          onClick={() => showToast('New API Token generated and saved securely.', 'success')}
          className="px-4 py-2 flex items-center gap-2 bg-gray-100 hover:bg-gray-200 text-black text-sm font-medium rounded-lg transition-colors border border-gray-200"
        >
          Generate New Token
        </button>
      </div>
    </div>
  );
}
