import React, { useState } from 'react';
import { X, LogIn, Key, Sparkles, CheckCircle2, AlertTriangle } from 'lucide-react';
import {
  parseCookies,
  extractUidFromCookie,
  validateFacebookCookie,
} from '../../utils/cookieUtils';

interface CookieLoginModalProps {
  isOpen: boolean;
  onClose: () => void;
  onLoginWithCookies: (cookies: Record<string, string>, uid: string) => void;
  onShowToast: (title: string, message?: string) => void;
}

const DEMO_COOKIES = [
  {
    name: 'Tanvir Ahmed (BD)',
    uid: '100084920192841',
    cookie: `c_user=100084920192841; xs=42%3Atanvir_token_auth_99%3A2%3A1731000000; datr=x8_XZ4f9k7LMnOpQrStU; fr=0z9y8x7w6v5u4t3s; sb=aB1cD2eF3gH4; locale=bn_BD`,
  },
  {
    name: 'Shahariya Alam (Global)',
    uid: '100092837461520',
    cookie: `c_user=100092837461520; xs=38%3Ashahariya_token_12%3A2%3A1731000000; datr=p9_Yab3zK9LMnOpQrStU; fr=1a2b3c4d5e6f; sb=zY9xW8vU7; locale=en_US`,
  },
];

export const CookieLoginModal: React.FC<CookieLoginModalProps> = ({
  isOpen,
  onClose,
  onLoginWithCookies,
  onShowToast,
}) => {
  const [cookieText, setCookieText] = useState(DEMO_COOKIES[0].cookie);

  if (!isOpen) return null;

  const detectedUid = extractUidFromCookie(cookieText);
  const validation = validateFacebookCookie(cookieText);

  const handlePerformLogin = () => {
    const parsed = parseCookies(cookieText);
    const uid = extractUidFromCookie(parsed);

    if (!uid) {
      onShowToast('Login Failed', 'Could not extract Facebook UID (c_user) from cookie.');
      return;
    }

    onLoginWithCookies(parsed, uid);
    onShowToast('Cookie Login Success', `Logged in as UID: ${uid}`);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-xs p-4 animate-in fade-in"
      role="dialog"
      aria-modal="true"
      aria-label="Cookie Login Modal"
    >
      <div className="bg-[#1c222d] border border-gray-700 text-gray-100 rounded-lg w-full max-w-lg shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
        {/* Header */}
        <div className="px-4 py-3 bg-[#161a23] border-b border-gray-700 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 rounded-full bg-[#8221a7]" />
            <h3 className="text-sm sm:text-base font-bold tracking-wide text-white uppercase">
              COOKIE LOGIN (1-CLICK)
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
          {/* Quick Presets */}
          <div>
            <span className="text-xs text-gray-400 block mb-1 font-medium">
              Quick Test Accounts:
            </span>
            <div className="grid grid-cols-2 gap-2">
              {DEMO_COOKIES.map((demo) => (
                <button
                  key={demo.uid}
                  type="button"
                  onClick={() => setCookieText(demo.cookie)}
                  className={`p-2 rounded text-left border text-xs cursor-pointer transition-colors ${
                    detectedUid === demo.uid
                      ? 'bg-purple-950/60 border-purple-500 text-purple-200'
                      : 'bg-[#12161f] border-gray-700 hover:border-gray-600 text-gray-300'
                  }`}
                >
                  <div className="font-bold flex items-center gap-1">
                    <Sparkles className="w-3 h-3 text-purple-400" />
                    <span>{demo.name}</span>
                  </div>
                  <div className="text-[10px] text-gray-500 font-mono mt-0.5 truncate">
                    UID: {demo.uid}
                  </div>
                </button>
              ))}
            </div>
          </div>

          <div>
            <label htmlFor="login-cookie-input" className="text-xs font-semibold text-gray-300 block mb-1">
              Paste Cookie String / JSON:
            </label>
            <textarea
              id="login-cookie-input"
              value={cookieText}
              onChange={(e) => setCookieText(e.target.value)}
              placeholder="Paste raw cookies here containing c_user and xs..."
              className="w-full h-28 bg-[#0e121a] border border-gray-700 rounded p-2.5 text-xs font-mono text-gray-200 outline-none focus:border-[#8221a7] resize-none leading-relaxed"
            />
          </div>

          {/* UID Card preview */}
          <div className="p-3 rounded-lg bg-[#121620] border border-gray-800 flex items-center justify-between">
            <div>
              <div className="text-[11px] text-gray-400">Target Facebook UID:</div>
              <div className="text-sm font-mono font-bold text-cyan-400 flex items-center gap-1 mt-0.5">
                <Key className="w-3.5 h-3.5 text-cyan-400" />
                <span>{detectedUid || 'Not detected in cookie'}</span>
              </div>
            </div>

            {validation.isValid ? (
              <span className="text-xs px-2.5 py-1 bg-emerald-950/70 text-emerald-400 border border-emerald-700 rounded font-semibold flex items-center gap-1">
                <CheckCircle2 className="w-3.5 h-3.5" /> Ready
              </span>
            ) : (
              <span className="text-xs px-2.5 py-1 bg-amber-950/70 text-amber-400 border border-amber-700 rounded flex items-center gap-1">
                <AlertTriangle className="w-3.5 h-3.5" /> Need c_user & xs
              </span>
            )}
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
            onClick={handlePerformLogin}
            disabled={!detectedUid}
            className="px-5 py-2 bg-[#8221a7] hover:bg-[#9a27c7] disabled:opacity-50 text-white text-xs font-bold rounded flex items-center gap-1.5 shadow-md cursor-pointer transition-colors"
          >
            <LogIn className="w-4 h-4" />
            <span>LOGIN TO FACEBOOK WEB</span>
          </button>
        </div>
      </div>
    </div>
  );
};
