import React, { useState } from 'react';
import { X, Trash2, AlertTriangle } from 'lucide-react';

interface ClearDataModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirmClear: (options: { cookies: boolean; session: boolean; cache: boolean }) => void;
  onShowToast: (title: string, message?: string) => void;
}

export const ClearDataModal: React.FC<ClearDataModalProps> = ({
  isOpen,
  onClose,
  onConfirmClear,
  onShowToast,
}) => {
  const [clearCookies, setClearCookies] = useState(true);
  const [clearSession, setClearSession] = useState(true);
  const [clearCache, setClearCache] = useState(true);

  if (!isOpen) return null;

  const handleClear = () => {
    onConfirmClear({ cookies: clearCookies, session: clearSession, cache: clearCache });
    onShowToast('Data Cleared', 'All cookies, session data, and cache wiped successfully.');
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-xs p-4 animate-in fade-in"
      role="dialog"
      aria-modal="true"
      aria-label="Clear Browsing Data Modal"
    >
      <div className="bg-[#1c222d] border border-gray-700 text-gray-100 rounded-lg w-full max-w-sm shadow-2xl overflow-hidden flex flex-col">
        {/* Header */}
        <div className="px-4 py-3 bg-[#161a23] border-b border-gray-700 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 rounded-full bg-[#b71c1c]" />
            <h3 className="text-sm sm:text-base font-bold tracking-wide text-white uppercase">
              CLEAR BROWSING DATA
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="text-gray-400 hover:text-white p-1 rounded hover:bg-gray-800 cursor-pointer"
            aria-label="Close dialog"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-4 space-y-3 text-xs">
          <div className="flex items-start gap-2.5 p-2.5 bg-red-950/40 border border-red-800/60 rounded text-red-200">
            <AlertTriangle className="w-4 h-4 text-red-400 shrink-0 mt-0.5" />
            <p className="leading-relaxed">
              This will log out the active account, wipe Facebook cookies (c_user, xs), and reset
              webview cache.
            </p>
          </div>

          <div className="space-y-2 pt-1">
            <label className="flex items-center space-x-2 cursor-pointer">
              <input
                type="checkbox"
                checked={clearCookies}
                onChange={(e) => setClearCookies(e.target.checked)}
                className="rounded border-gray-700 text-red-600 focus:ring-red-500"
              />
              <span className="text-gray-300 font-medium">Clear All Cookies (c_user, xs, datr)</span>
            </label>

            <label className="flex items-center space-x-2 cursor-pointer">
              <input
                type="checkbox"
                checked={clearSession}
                onChange={(e) => setClearSession(e.target.checked)}
                className="rounded border-gray-700 text-red-600 focus:ring-red-500"
              />
              <span className="text-gray-300 font-medium">Clear Active Login Session</span>
            </label>

            <label className="flex items-center space-x-2 cursor-pointer">
              <input
                type="checkbox"
                checked={clearCache}
                onChange={(e) => setClearCache(e.target.checked)}
                className="rounded border-gray-700 text-red-600 focus:ring-red-500"
              />
              <span className="text-gray-300 font-medium">Clear Webview Cache & History</span>
            </label>
          </div>
        </div>

        {/* Footer */}
        <div className="px-4 py-3 bg-[#161a23] border-t border-gray-700 flex items-center justify-end space-x-2">
          <button
            type="button"
            onClick={onClose}
            className="px-3 py-1.5 bg-gray-800 hover:bg-gray-700 text-gray-300 text-xs font-bold rounded cursor-pointer"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={handleClear}
            className="px-4 py-1.5 bg-[#b71c1c] hover:bg-[#c62828] text-white text-xs font-bold rounded flex items-center gap-1.5 shadow-md cursor-pointer transition-colors"
          >
            <Trash2 className="w-3.5 h-3.5" />
            <span>CLEAR NOW</span>
          </button>
        </div>
      </div>
    </div>
  );
};
