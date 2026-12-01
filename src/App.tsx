/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import {
  Smartphone,
  Monitor,
  Shield,
  Key,
  Globe,
  Database,
  CheckCircle2,
  Sliders,
  Sparkles,
} from 'lucide-react';
import { AndroidStatusBar } from './components/AndroidStatusBar';
import { ActionToolbar } from './components/ActionToolbar';
import { FacebookWebBar } from './components/FacebookWebBar';
import { WebviewContainer } from './components/WebviewContainer';
import { SetCookieModal } from './components/modals/SetCookieModal';
import { CookieLoginModal } from './components/modals/CookieLoginModal';
import { LiveCheckModal } from './components/modals/LiveCheckModal';
import { SetProxyModal } from './components/modals/SetProxyModal';
import { LanguageModal } from './components/modals/LanguageModal';
import { ClearDataModal } from './components/modals/ClearDataModal';
import { ToastContainer } from './components/Toast';
import {
  CookieData,
  ProxySettings,
  UserAccount,
  ActiveModal,
  ToastMessage,
} from './types';
import {
  FB_LANGUAGES,
  FbLanguage,
  stringifyCookies,
  extractUidFromCookie,
  applyFbLanguageToUrl,
  safeCopyToClipboard,
} from './utils/cookieUtils';

const DEFAULT_COOKIES: CookieData = {
  c_user: '100084920192841',
  xs: '42%3Atanvir_token_auth_99%3A2%3A1731000000',
  datr: 'x8_XZ4f9k7LMnOpQrStU',
  fr: '0z9y8x7w6v5u4t3s',
  sb: 'aB1cD2eF3gH4',
  locale: 'bn_BD',
};

const DEFAULT_ACCOUNT: UserAccount = {
  uid: '100084920192841',
  name: 'Tanvir Ahmed',
  avatarUrl:
    'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=120&h=120&fit=crop&crop=face',
  email: 'tanvir.user@fbmail.test',
  isLoggedIn: true,
  status: 'LIVE',
};

export default function App() {
  // Navigation & Browser State
  const [currentUrl, setCurrentUrl] = useState('https://m.facebook.com');
  const [history, setHistory] = useState<string[]>(['https://m.facebook.com']);
  const [historyIndex, setHistoryIndex] = useState(0);
  const [isLoading, setIsLoading] = useState(false);
  const [isDesktopMode, setIsDesktopMode] = useState(false);
  const [viewLayout, setViewLayout] = useState<'phone' | 'wide'>('phone');

  // Cookies & Account State
  const [cookies, setCookies] = useState<CookieData>(DEFAULT_COOKIES);
  const [userAccount, setUserAccount] = useState<UserAccount>(DEFAULT_ACCOUNT);
  const [activeLanguage, setActiveLanguage] = useState<FbLanguage>(() => {
    return FB_LANGUAGES.find((l) => l.code === 'bn_BD') || FB_LANGUAGES[0];
  });

  // Proxy State
  const [proxySettings, setProxySettings] = useState<ProxySettings>({
    enabled: false,
    host: '104.28.19.42',
    port: 8080,
    protocol: 'http',
  });

  // Modals & Toasts
  const [activeModal, setActiveModal] = useState<ActiveModal>(null);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);
  const [showInspector, setShowInspector] = useState(false);

  // Helper: Trigger Toast
  const showToast = (
    title: string,
    message?: string,
    type: 'success' | 'info' | 'warning' | 'error' = 'success'
  ) => {
    const id = Math.random().toString(36).substring(2, 9);
    setToasts((prev) => [...prev, { id, title, message, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3500);
  };

  const dismissToast = (id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  // 1. BACK BUTTON
  const handleBack = () => {
    if (historyIndex > 0) {
      const prevIdx = historyIndex - 1;
      setHistoryIndex(prevIdx);
      setCurrentUrl(history[prevIdx]);
      showToast('Navigation', 'Went back to previous page', 'info');
    } else {
      showToast('Navigation', 'Already at initial page', 'info');
    }
  };

  // 2. RELOAD BUTTON
  const handleReload = () => {
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      showToast('Reloaded', 'Page refreshed with current session cookies', 'success');
    }, 600);
  };

  // 3. CLEAR DATA BUTTON
  const handleOpenClearData = () => {
    setActiveModal('CLEAR_DATA');
  };

  const handleConfirmClearData = (options: {
    cookies: boolean;
    session: boolean;
    cache: boolean;
  }) => {
    if (options.cookies) {
      setCookies({});
    }
    if (options.session) {
      setUserAccount({
        uid: '',
        name: 'Guest User',
        avatarUrl: '',
        isLoggedIn: false,
        status: 'UNKNOWN',
      });
    }
    handleReload();
  };

  // 4. DESKTOP BUTTON
  const handleToggleDesktop = () => {
    setIsDesktopMode((prev) => {
      const next = !prev;
      showToast(
        next ? 'Desktop Mode ON' : 'Mobile Mode ON',
        next
          ? 'Switched User-Agent to Windows Chrome Desktop'
          : 'Switched User-Agent to Android Mobile Webview',
        'info'
      );
      return next;
    });
  };

  // 5. SET COOKIE BUTTON
  const handleSetCookie = () => {
    setActiveModal('SET_COOKIE');
  };

  const handleSaveCookies = (newCookies: Record<string, string>) => {
    setCookies(newCookies);
    const extractedUid = extractUidFromCookie(newCookies);
    if (extractedUid) {
      setUserAccount((prev) => ({
        ...prev,
        uid: extractedUid,
        isLoggedIn: true,
        status: 'LIVE',
      }));
    }
    handleReload();
  };

  // 6. COOKIE LOGIN BUTTON
  const handleCookieLogin = () => {
    setActiveModal('COOKIE_LOGIN');
  };

  const handlePerformCookieLogin = (
    newCookies: Record<string, string>,
    uid: string
  ) => {
    setCookies(newCookies);
    setUserAccount({
      uid,
      name: uid === '100084920192841' ? 'Tanvir Ahmed' : 'Shahariya Alam',
      avatarUrl: `https://graph.facebook.com/${uid}/picture?type=normal`,
      isLoggedIn: true,
      status: 'LIVE',
    });
    handleReload();
  };

  // 7. UID COPY BUTTON
  const handleUidCopy = async () => {
    const activeUid = userAccount.uid || cookies.c_user || extractUidFromCookie(cookies);
    if (!activeUid) {
      showToast('UID Copy Failed', 'No active Facebook UID found in cookies', 'warning');
      return;
    }

    await safeCopyToClipboard(activeUid);
    showToast('UID Copied! 📋', `Copied: ${activeUid}`, 'success');
  };

  // 8. COOKIE COPY BUTTON
  const handleCookieCopy = async () => {
    const rawString = stringifyCookies(cookies);
    if (!rawString) {
      showToast('Cookie Copy Failed', 'No cookies present to copy', 'warning');
      return;
    }

    await safeCopyToClipboard(rawString);
    showToast('Cookie Copied! 📋', `Full cookie string copied to clipboard`, 'success');
  };

  // 9. LIVE CHECK BUTTON
  const handleLiveCheck = () => {
    setActiveModal('LIVE_CHECK');
  };

  // 10. SET PROXY BUTTON
  const handleSetProxy = () => {
    setActiveModal('SET_PROXY');
  };

  const handleSaveProxy = (newProxy: ProxySettings) => {
    setProxySettings(newProxy);
  };

  // 11. PROXY OFF BUTTON
  const handleProxyOff = () => {
    setProxySettings((prev) => ({ ...prev, enabled: false }));
    showToast('Proxy OFF', 'Switched to Direct Connection', 'info');
  };

  // 12. FB LANGUAGE BUTTON
  const handleFbLanguage = () => {
    setActiveModal('FB_LANGUAGE');
  };

  const handleSelectLanguage = (lang: FbLanguage) => {
    setActiveLanguage(lang);
    setCookies((prev) => ({ ...prev, locale: lang.localeParam }));
    setCurrentUrl((prevUrl) => applyFbLanguageToUrl(prevUrl, lang.localeParam));
  };

  // URL Navigation
  const handleNavigate = (newUrl: string) => {
    setIsLoading(true);
    setCurrentUrl(newUrl);
    setHistory((prev) => [...prev.slice(0, historyIndex + 1), newUrl]);
    setHistoryIndex((prev) => prev + 1);
    setTimeout(() => {
      setIsLoading(false);
    }, 400);
  };

  return (
    <div className="min-h-screen bg-[#0d1117] text-gray-100 flex flex-col font-sans selection:bg-blue-600 selection:text-white">
      {/* Top Application Workspace Bar */}
      <header className="bg-[#161b22] border-b border-gray-800 px-3 py-2 flex items-center justify-between text-xs z-30 select-none">
        <div className="flex items-center space-x-2.5">
          <div className="w-2.5 h-2.5 rounded-full bg-blue-500 shadow-sm" />
          <span className="font-bold text-gray-200 tracking-wide">FB Webview Browser</span>
          <span className="text-[10px] bg-blue-950 text-blue-300 border border-blue-800 px-1.5 py-0.2 rounded font-mono">
            v3.2
          </span>
        </div>

        {/* Device Frame View Switcher & Quick stats */}
        <div className="flex items-center space-x-2">
          {/* Active UID pill */}
          {userAccount.isLoggedIn && (
            <div
              onClick={handleUidCopy}
              className="hidden md:flex items-center space-x-1.5 bg-[#0e121a] hover:bg-[#1a2230] border border-cyan-800/60 px-2 py-0.5 rounded cursor-pointer transition-colors text-cyan-300"
              title="Click to copy UID"
            >
              <Key className="w-3 h-3 text-cyan-400" />
              <span className="font-mono text-[11px] font-bold">UID: {userAccount.uid}</span>
            </div>
          )}

          {/* Proxy indicator pill */}
          <div
            onClick={proxySettings.enabled ? handleProxyOff : handleSetProxy}
            className={`hidden sm:flex items-center space-x-1 px-2 py-0.5 rounded text-[11px] font-semibold cursor-pointer border ${
              proxySettings.enabled
                ? 'bg-amber-950/70 border-amber-600 text-amber-300'
                : 'bg-gray-800 border-gray-700 text-gray-400 hover:text-gray-200'
            }`}
            title="Proxy status (Click to toggle)"
          >
            <Shield className="w-3 h-3" />
            <span>Proxy: {proxySettings.enabled ? 'ACTIVE' : 'OFF'}</span>
          </div>

          {/* Layout Toggle: Mobile Frame vs Wide Screen */}
          <div className="flex items-center bg-gray-900 border border-gray-700 rounded p-0.5">
            <button
              type="button"
              onClick={() => setViewLayout('phone')}
              className={`flex items-center gap-1 px-2 py-0.5 rounded text-[11px] font-semibold cursor-pointer transition-colors ${
                viewLayout === 'phone'
                  ? 'bg-blue-600 text-white shadow-xs'
                  : 'text-gray-400 hover:text-white'
              }`}
              title="Phone Frame (Matching Screenshot)"
            >
              <Smartphone className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Phone Frame</span>
            </button>
            <button
              type="button"
              onClick={() => setViewLayout('wide')}
              className={`flex items-center gap-1 px-2 py-0.5 rounded text-[11px] font-semibold cursor-pointer transition-colors ${
                viewLayout === 'wide'
                  ? 'bg-blue-600 text-white shadow-xs'
                  : 'text-gray-400 hover:text-white'
              }`}
              title="Wide Webview Screen"
            >
              <Monitor className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Full Width</span>
            </button>
          </div>

          {/* Inspector Drawer Toggle */}
          <button
            type="button"
            onClick={() => setShowInspector(!showInspector)}
            className={`p-1 rounded border cursor-pointer transition-colors ${
              showInspector
                ? 'bg-purple-900/60 border-purple-500 text-purple-300'
                : 'bg-gray-800 border-gray-700 text-gray-400 hover:text-white'
            }`}
            title="Toggle Cookie & Session Inspector"
          >
            <Sliders className="w-3.5 h-3.5" />
          </button>
        </div>
      </header>

      {/* Main App Content Area */}
      <main className="flex-1 flex flex-col items-center justify-start p-1 sm:p-4 overflow-y-auto">
        {/* Container: Adapts to either Phone Frame (matches user screenshot) or Wide Browser */}
        <div
          className={`w-full transition-all duration-200 ${
            viewLayout === 'phone'
              ? 'max-w-[420px] rounded-2xl sm:rounded-3xl border-4 sm:border-8 border-gray-800 shadow-2xl bg-black overflow-hidden my-auto'
              : 'max-w-6xl rounded-lg border border-gray-800 shadow-xl bg-black overflow-hidden'
          }`}
        >
          {/* 1. Android Status Bar (Shown in screenshot: 12:14, 4G, 5% battery, etc.) */}
          <AndroidStatusBar
            currentTime="12:14"
            batteryLevel={5}
            networkSpeed="8.00 KB/s"
          />

          {/* 2. THE 12 ACTION BUTTONS IN 3 ROWS x 4 COLUMNS (EXACT MATCH WITH SCREENSHOT) */}
          <ActionToolbar
            onBack={handleBack}
            onReload={handleReload}
            onClearData={handleOpenClearData}
            onToggleDesktop={handleToggleDesktop}
            isDesktopMode={isDesktopMode}
            onSetCookie={handleSetCookie}
            onCookieLogin={handleCookieLogin}
            onUidCopy={handleUidCopy}
            onCookieCopy={handleCookieCopy}
            onLiveCheck={handleLiveCheck}
            onSetProxy={handleSetProxy}
            onProxyOff={handleProxyOff}
            isProxyActive={proxySettings.enabled}
            onFbLanguage={handleFbLanguage}
          />

          {/* 3. Facebook Web gray bar (EXACT MATCH WITH SCREENSHOT) */}
          <FacebookWebBar
            currentUrl={currentUrl}
            onNavigate={handleNavigate}
            isLoading={isLoading}
            activeLanguage={activeLanguage}
            uid={userAccount.isLoggedIn ? userAccount.uid : null}
            isDesktopMode={isDesktopMode}
            proxyActive={proxySettings.enabled}
          />

          {/* 4. Full Webview Viewport Area */}
          <div className="relative w-full bg-black min-h-[560px]">
            <WebviewContainer
              currentUrl={currentUrl}
              isDesktopMode={isDesktopMode}
              isLoading={isLoading}
              userAccount={userAccount}
              cookies={cookies}
              activeLanguage={activeLanguage}
              onQuickCookieLogin={handleCookieLogin}
              onClearData={handleOpenClearData}
            />
          </div>
        </div>

        {/* Collapsible Cookie Inspector & Automation Summary */}
        {showInspector && (
          <aside className="w-full max-w-4xl mt-4 bg-[#161b22] border border-gray-800 rounded-lg p-3 text-xs shadow-lg animate-in slide-in-from-top-2">
            <div className="flex items-center justify-between border-b border-gray-700 pb-2 mb-2">
              <div className="flex items-center space-x-2">
                <Database className="w-4 h-4 text-purple-400" />
                <h4 className="font-bold text-gray-200">
                  Active Session & Cookie Inspector
                </h4>
              </div>
              <span className="text-[11px] text-gray-400 font-mono">
                {Object.keys(cookies).length} Active Tokens
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
              <div className="p-2 bg-[#0d1117] border border-gray-800 rounded font-mono">
                <span className="text-gray-500 block text-[10px]">Active UID (c_user):</span>
                <span className="text-cyan-400 font-bold">
                  {userAccount.uid || 'None (Logged out)'}
                </span>
              </div>
              <div className="p-2 bg-[#0d1117] border border-gray-800 rounded font-mono">
                <span className="text-gray-500 block text-[10px]">Session Status:</span>
                <span className="text-emerald-400 font-bold">
                  {userAccount.isLoggedIn ? 'ACTIVE / LIVE 🟢' : 'GUEST / EXPIRED 🔴'}
                </span>
              </div>
              <div className="p-2 bg-[#0d1117] border border-gray-800 rounded font-mono">
                <span className="text-gray-500 block text-[10px]">Proxy Tunnel:</span>
                <span
                  className={
                    proxySettings.enabled ? 'text-amber-400 font-bold' : 'text-gray-400'
                  }
                >
                  {proxySettings.enabled
                    ? `${proxySettings.host}:${proxySettings.port}`
                    : 'DIRECT (OFF)'}
                </span>
              </div>
            </div>

            <div className="mt-2">
              <span className="text-gray-400 text-[10px] block mb-1">
                Raw Injected Cookie String:
              </span>
              <div className="p-2 bg-[#0d1117] border border-gray-800 rounded font-mono text-[11px] text-gray-300 break-all select-all">
                {stringifyCookies(cookies) || '(No cookies configured)'}
              </div>
            </div>
          </aside>
        )}
      </main>

      {/* MODALS */}
      <SetCookieModal
        isOpen={activeModal === 'SET_COOKIE'}
        onClose={() => setActiveModal(null)}
        currentCookies={cookies}
        onSaveCookies={handleSaveCookies}
        onShowToast={showToast}
      />

      <CookieLoginModal
        isOpen={activeModal === 'COOKIE_LOGIN'}
        onClose={() => setActiveModal(null)}
        onLoginWithCookies={handlePerformCookieLogin}
        onShowToast={showToast}
      />

      <LiveCheckModal
        isOpen={activeModal === 'LIVE_CHECK'}
        onClose={() => setActiveModal(null)}
        currentUid={userAccount.uid || cookies.c_user}
        onShowToast={showToast}
      />

      <SetProxyModal
        isOpen={activeModal === 'SET_PROXY'}
        onClose={() => setActiveModal(null)}
        currentProxy={proxySettings}
        onSaveProxy={handleSaveProxy}
        onShowToast={showToast}
      />

      <LanguageModal
        isOpen={activeModal === 'FB_LANGUAGE'}
        onClose={() => setActiveModal(null)}
        activeLanguage={activeLanguage}
        onSelectLanguage={handleSelectLanguage}
        onShowToast={showToast}
      />

      <ClearDataModal
        isOpen={activeModal === 'CLEAR_DATA'}
        onClose={() => setActiveModal(null)}
        onConfirmClear={handleConfirmClearData}
        onShowToast={showToast}
      />

      {/* TOAST NOTIFICATIONS */}
      <ToastContainer toasts={toasts} onDismiss={dismissToast} />
    </div>
  );
}
