import React, { useState } from 'react';
import { X, Check, Copy, AlertCircle, FileText, CheckCircle2 } from 'lucide-react';
import {
  parseCookies,
  stringifyCookies,
  validateFacebookCookie,
  extractUidFromCookie,
} from '../../utils/cookieUtils';

interface SetCookieModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentCookies: Record<string, string>;
  onSaveCookies: (cookies: Record<string, string>) => void;
  onShowToast: (title: string, message?: string) => void;
}

const SAMPLE_COOKIE = `c_user=100084920192841; xs=42%3Asome_auth_token_99%3A2%3A1731000000; datr=x8_XZ4f9k7LMnOpQrStU; fr=0z9y8x7w6v5u4t3s; sb=aB1cD2eF3gH4; locale=en_US`;

export const SetCookieModal: React.FC<SetCookieModalProps> = ({
  isOpen,
  onClose,
  currentCookies,
  onSaveCookies,
  onShowToast,
}) => {
  const [cookieInput, setCookieInput] = useState(() => stringifyCookies(currentCookies));

  if (!isOpen) return null;

  const validation = validateFacebookCookie(cookieInput);
  const detectedUid = extractUidFromCookie(cookieInput);

  const handleSave = () => {
    const parsed = parseCookies(cookieInput);
    if (Object.keys(parsed).length === 0) {
      onShowToast('Warning', 'No valid cookies found to save.');
      return;
    }
    onSaveCookies(parsed);
    onShowToast('Cookies Saved', `Saved ${Object.keys(parsed).length} cookies successfully.`);
    onClose();
  };

  const handleLoadSample = () => {
    setCookieInput(SAMPLE_COOKIE);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-xs p-4 animate-in fade-in"
      role="dialog"
      aria-modal="true"
      aria-label="Set Cookie Modal"
    >
      <div className="bg-[#1c222d] border border-gray-700 text-gray-100 rounded-lg w-full max-w-lg shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
        {/* Header */}
        <div className="px-4 py-3 bg-[#161a23] border-b border-gray-700 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 rounded-full bg-purple-500" />
            <h3 className="text-sm sm:text-base font-bold tracking-wide text-white uppercase">
              SET COOKIE MANAGER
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
        <div className="p-4 space-y-3 overflow-y-auto">
          <div>
            <div className="flex items-center justify-between mb-1.5">
              <label htmlFor="cookie-input" className="text-xs font-semibold text-gray-300">
                Paste Facebook Cookies (Raw string or JSON format):
              </label>
              <button
                type="button"
                onClick={handleLoadSample}
                className="text-[11px] text-purple-400 hover:text-purple-300 underline font-medium cursor-pointer"
              >
                Load Sample Cookie
              </button>
            </div>
            <textarea
              id="cookie-input"
              value={cookieInput}
              onChange={(e) => setCookieInput(e.target.value)}
              placeholder="e.g. c_user=100084920192841; xs=42%3Asome_token%3A2; datr=...; OR JSON array"
              className="w-full h-36 bg-[#0e121a] border border-gray-700 rounded p-2.5 text-xs font-mono text-gray-200 outline-none focus:border-purple-500 resize-none leading-relaxed"
            />
          </div>

          {/* Validation & Detected UID info */}
          <div className="p-2.5 rounded bg-[#131720] border border-gray-800 text-xs space-y-1.5">
            <div className="flex items-center justify-between">
              <span className="text-gray-400">Detected Facebook UID:</span>
              <span className="font-mono font-bold text-cyan-400">
                {detectedUid || 'None detected'}
              </span>
            </div>

            <div className="flex items-center justify-between">
              <span className="text-gray-400">Cookie Status:</span>
              {validation.isValid ? (
                <span className="text-emerald-400 font-semibold flex items-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5" /> Valid FB Session (c_user + xs)
                </span>
              ) : (
                <span className="text-amber-400 flex items-center gap-1">
                  <AlertCircle className="w-3.5 h-3.5" /> Missing critical keys
                </span>
              )}
            </div>

            <div className="text-[11px] text-gray-500">
              Keys found: {validation.presentKeys.join(', ') || 'none'}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="px-4 py-3 bg-[#161a23] border-t border-gray-700 flex items-center justify-end space-x-2">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 bg-gray-800 hover:bg-gray-700 text-gray-300 text-xs font-bold rounded cursor-pointer"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={handleSave}
            className="px-4 py-2 bg-[#5e1d91] hover:bg-[#7223b2] text-white text-xs font-bold rounded flex items-center gap-1.5 shadow-md cursor-pointer"
          >
            <Check className="w-4 h-4" />
            <span>SAVE & APPLY</span>
          </button>
        </div>
      </div>
    </div>
  );
};
