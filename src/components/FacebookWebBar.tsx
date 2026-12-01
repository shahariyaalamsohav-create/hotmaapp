import React, { useState } from 'react';
import { Lock, Globe, ChevronDown, ChevronUp, ArrowRight, ShieldCheck } from 'lucide-react';
import { FbLanguage } from '../utils/cookieUtils';

interface FacebookWebBarProps {
  currentUrl: string;
  onNavigate: (newUrl: string) => void;
  isLoading: boolean;
  activeLanguage: FbLanguage;
  uid?: string | null;
  isDesktopMode: boolean;
  proxyActive: boolean;
  onOpenQuickInfo?: () => void;
}

export const FacebookWebBar: React.FC<FacebookWebBarProps> = ({
  currentUrl,
  onNavigate,
  isLoading,
  activeLanguage,
  uid,
  isDesktopMode,
  proxyActive,
}) => {
  const [isUrlExpanded, setIsUrlExpanded] = useState(false);
  const [inputUrl, setInputUrl] = useState(currentUrl);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputUrl) return;
    let formatted = inputUrl.trim();
    if (!/^https?:\/\//i.test(formatted)) {
      formatted = 'https://' + formatted;
    }
    onNavigate(formatted);
  };

  const quickLinks = [
    { label: 'm.facebook.com', url: 'https://m.facebook.com' },
    { label: 'web.facebook.com', url: 'https://web.facebook.com' },
    { label: 'mbasic.facebook.com', url: 'https://mbasic.facebook.com' },
    { label: 'free.facebook.com', url: 'https://free.facebook.com' },
  ];

  return (
    <div className="w-full bg-[#d8dce2] border-b border-gray-300 select-none shadow-xs">
      {/* Primary Bar: Matches the screenshot's 'Facebook Web' gray bar */}
      <div className="px-3 py-1.5 flex items-center justify-between text-gray-800">
        <div className="flex items-center space-x-2">
          <div className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" title="Connected" />
          <h1 className="text-sm sm:text-base font-semibold text-gray-900 tracking-tight flex items-center gap-1.5">
            Facebook Web
          </h1>
          {uid && (
            <span
              className="text-[10px] bg-sky-100 text-sky-800 border border-sky-300 font-mono px-1.5 py-0.5 rounded-xs"
              title={`Active UID: ${uid}`}
            >
              UID: {uid.length > 8 ? `${uid.slice(0, 5)}...${uid.slice(-3)}` : uid}
            </span>
          )}
        </div>

        {/* Right side indicators & URL bar toggle */}
        <div className="flex items-center space-x-1.5 sm:space-x-2">
          <span
            className="text-xs flex items-center gap-1 font-medium bg-white/70 px-1.5 py-0.5 rounded text-gray-700 border border-gray-300"
            title={`Active Language: ${activeLanguage.name}`}
          >
            <span>{activeLanguage.flag}</span>
            <span className="hidden sm:inline text-[11px]">{activeLanguage.code}</span>
          </span>

          <span
            className="text-[10px] font-mono px-1 py-0.5 rounded uppercase font-bold bg-gray-200 text-gray-700 border border-gray-300"
            title={isDesktopMode ? 'Desktop User Agent' : 'Mobile User Agent'}
          >
            {isDesktopMode ? 'PC' : 'MOB'}
          </span>

          {proxyActive && (
            <span
              className="text-[10px] bg-amber-100 text-amber-800 border border-amber-300 font-bold px-1 py-0.5 rounded"
              title="Proxy enabled"
            >
              PRX
            </span>
          )}

          <button
            type="button"
            onClick={() => setIsUrlExpanded(!isUrlExpanded)}
            className="text-gray-600 hover:text-black p-0.5 rounded hover:bg-gray-300 cursor-pointer"
            aria-label="Toggle URL address bar"
            title="Edit Webview URL"
          >
            {isUrlExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Loading bar */}
      {isLoading && (
        <div className="w-full h-0.5 bg-gray-300 overflow-hidden">
          <div className="h-full bg-blue-600 animate-pulse w-full" />
        </div>
      )}

      {/* Collapsible Address Bar */}
      {isUrlExpanded && (
        <div className="p-2 bg-gray-200 border-t border-gray-300 text-xs animate-in fade-in duration-150">
          <form onSubmit={handleSubmit} className="flex items-center gap-1.5">
            <div className="flex items-center flex-1 bg-white rounded border border-gray-400 px-2 py-1 shadow-inner">
              <Lock className="w-3.5 h-3.5 text-emerald-600 mr-1.5 shrink-0" />
              <input
                type="text"
                value={inputUrl}
                onChange={(e) => setInputUrl(e.target.value)}
                placeholder="Enter URL (e.g. https://m.facebook.com)"
                className="w-full bg-transparent text-gray-900 outline-none text-xs font-mono"
                aria-label="Webview URL Input"
              />
            </div>
            <button
              type="submit"
              className="px-3 py-1 bg-blue-600 hover:bg-blue-700 text-white rounded font-medium flex items-center gap-1 cursor-pointer"
            >
              <span>Go</span>
              <ArrowRight className="w-3 h-3" />
            </button>
          </form>

          {/* Quick preset links */}
          <div className="flex items-center gap-1.5 mt-2 flex-wrap">
            <span className="text-[11px] text-gray-600 font-medium">Quick:</span>
            {quickLinks.map((item) => (
              <button
                key={item.label}
                type="button"
                onClick={() => {
                  setInputUrl(item.url);
                  onNavigate(item.url);
                }}
                className={`text-[11px] px-2 py-0.5 rounded border transition-colors cursor-pointer ${
                  currentUrl === item.url
                    ? 'bg-blue-100 text-blue-800 border-blue-400 font-semibold'
                    : 'bg-white text-gray-700 border-gray-300 hover:bg-gray-100'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
