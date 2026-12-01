import React from 'react';

interface ActionToolbarProps {
  onBack: () => void;
  onReload: () => void;
  onClearData: () => void;
  onToggleDesktop: () => void;
  isDesktopMode: boolean;
  onSetCookie: () => void;
  onCookieLogin: () => void;
  onUidCopy: () => void;
  onCookieCopy: () => void;
  onLiveCheck: () => void;
  onSetProxy: () => void;
  onProxyOff: () => void;
  isProxyActive: boolean;
  onFbLanguage: () => void;
}

export const ActionToolbar: React.FC<ActionToolbarProps> = ({
  onBack,
  onReload,
  onClearData,
  onToggleDesktop,
  isDesktopMode,
  onSetCookie,
  onCookieLogin,
  onUidCopy,
  onCookieCopy,
  onLiveCheck,
  onSetProxy,
  onProxyOff,
  isProxyActive,
  onFbLanguage,
}) => {
  return (
    <div
      className="w-full bg-[#161a23] p-2 border-b border-gray-800 select-none shadow-md"
      aria-label="Browser Control Toolbar"
    >
      <div className="grid grid-cols-4 gap-1.5 sm:gap-2 max-w-5xl mx-auto">
        {/* ROW 1 */}
        {/* BACK */}
        <button
          type="button"
          onClick={onBack}
          aria-label="Back"
          className="h-8 sm:h-9 bg-[#233142] hover:bg-[#2c3d52] active:scale-[0.97] text-white font-bold text-[11px] sm:text-xs rounded-xs flex items-center justify-center tracking-wider transition-all shadow-xs cursor-pointer"
        >
          BACK
        </button>

        {/* RELOAD */}
        <button
          type="button"
          onClick={onReload}
          aria-label="Reload"
          className="h-8 sm:h-9 bg-[#237834] hover:bg-[#2b9240] active:scale-[0.97] text-white font-bold text-[11px] sm:text-xs rounded-xs flex items-center justify-center tracking-wider transition-all shadow-xs cursor-pointer"
        >
          RELOAD
        </button>

        {/* CLEAR DATA */}
        <button
          type="button"
          onClick={onClearData}
          aria-label="Clear Data"
          className="h-8 sm:h-9 bg-[#b71c1c] hover:bg-[#c62828] active:scale-[0.97] text-white font-bold text-[10px] sm:text-xs rounded-xs flex items-center justify-center tracking-wider transition-all shadow-xs cursor-pointer px-1 whitespace-nowrap"
        >
          CLEAR DATA
        </button>

        {/* DESKTOP */}
        <button
          type="button"
          onClick={onToggleDesktop}
          aria-label="Toggle Desktop Mode"
          className={`h-8 sm:h-9 ${
            isDesktopMode ? 'bg-[#475f77] ring-1 ring-sky-400' : 'bg-[#37474f] hover:bg-[#455a64]'
          } active:scale-[0.97] text-white font-bold text-[11px] sm:text-xs rounded-xs flex items-center justify-center tracking-wider transition-all shadow-xs cursor-pointer relative`}
        >
          <span>{isDesktopMode ? 'MOBILE' : 'DESKTOP'}</span>
          {isDesktopMode && (
            <span className="absolute top-1 right-1 w-1.5 h-1.5 rounded-full bg-sky-400"></span>
          )}
        </button>

        {/* ROW 2 */}
        {/* SET COOKIE */}
        <button
          type="button"
          onClick={onSetCookie}
          aria-label="Set Cookie"
          className="h-8 sm:h-9 bg-[#5e1d91] hover:bg-[#7223b2] active:scale-[0.97] text-white font-bold text-[10px] sm:text-xs rounded-xs flex items-center justify-center tracking-wider transition-all shadow-xs cursor-pointer px-1 whitespace-nowrap"
        >
          SET COOKIE
        </button>

        {/* COOKIE LOGIN */}
        <button
          type="button"
          onClick={onCookieLogin}
          aria-label="Cookie Login"
          className="h-8 sm:h-9 bg-[#8221a7] hover:bg-[#9a27c7] active:scale-[0.97] text-white font-bold text-[10px] sm:text-xs rounded-xs flex items-center justify-center tracking-wider transition-all shadow-xs cursor-pointer px-1 whitespace-nowrap"
        >
          COOKIE LOGIN
        </button>

        {/* UID COPY */}
        <button
          type="button"
          onClick={onUidCopy}
          aria-label="UID Copy"
          className="h-8 sm:h-9 bg-[#00bcd4] hover:bg-[#26c6da] active:scale-[0.97] text-[#0f172a] font-black text-[10px] sm:text-xs rounded-xs flex items-center justify-center tracking-wider transition-all shadow-xs cursor-pointer px-1 whitespace-nowrap"
        >
          UID COPY
        </button>

        {/* COOKIE COPY */}
        <button
          type="button"
          onClick={onCookieCopy}
          aria-label="Cookie Copy"
          className="h-8 sm:h-9 bg-[#00e676] hover:bg-[#69f0ae] active:scale-[0.97] text-[#0f172a] font-black text-[10px] sm:text-xs rounded-xs flex items-center justify-center tracking-wider transition-all shadow-xs cursor-pointer px-1 whitespace-nowrap"
        >
          COOKIE COPY
        </button>

        {/* ROW 3 */}
        {/* LIVE CHECK */}
        <button
          type="button"
          onClick={onLiveCheck}
          aria-label="Live Check"
          className="h-8 sm:h-9 bg-[#e65100] hover:bg-[#f57c00] active:scale-[0.97] text-white font-bold text-[10px] sm:text-xs rounded-xs flex items-center justify-center tracking-wider transition-all shadow-xs cursor-pointer px-1 whitespace-nowrap"
        >
          LIVE CHECK
        </button>

        {/* SET PROXY */}
        <button
          type="button"
          onClick={onSetProxy}
          aria-label="Set Proxy"
          className="h-8 sm:h-9 bg-[#d03b0d] hover:bg-[#e64a19] active:scale-[0.97] text-white font-bold text-[10px] sm:text-xs rounded-xs flex items-center justify-center tracking-wider transition-all shadow-xs cursor-pointer px-1 whitespace-nowrap"
        >
          SET PROXY
        </button>

        {/* PROXY OFF */}
        <button
          type="button"
          onClick={onProxyOff}
          aria-label="Proxy Off"
          className={`h-8 sm:h-9 ${
            !isProxyActive
              ? 'bg-[#394a56] hover:bg-[#475b6a]'
              : 'bg-[#546e7a] hover:bg-[#607d8b] ring-1 ring-amber-400'
          } active:scale-[0.97] text-white font-bold text-[10px] sm:text-xs rounded-xs flex items-center justify-center tracking-wider transition-all shadow-xs cursor-pointer px-1 whitespace-nowrap relative`}
        >
          <span>PROXY OFF</span>
          {isProxyActive && (
            <span
              className="absolute -top-1 -right-1 px-1 py-0.2 bg-emerald-500 text-black text-[8px] font-black rounded-xs"
              title="Proxy Active"
            >
              ON
            </span>
          )}
        </button>

        {/* FB LANGUAGE */}
        <button
          type="button"
          onClick={onFbLanguage}
          aria-label="Facebook Language"
          className="h-8 sm:h-9 bg-[#1976d2] hover:bg-[#2196f3] active:scale-[0.97] text-white font-bold text-[10px] sm:text-xs rounded-xs flex items-center justify-center tracking-wider transition-all shadow-xs cursor-pointer px-1 whitespace-nowrap"
        >
          FB LANGUAGE
        </button>
      </div>
    </div>
  );
};
