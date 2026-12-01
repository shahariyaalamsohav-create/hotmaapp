import React, { useState } from 'react';
import {
  ThumbsUp,
  MessageCircle,
  Share2,
  Search,
  Bell,
  Menu,
  Image,
  Video,
  Smile,
  MoreHorizontal,
  Globe,
  ShieldCheck,
  CheckCircle2,
  ExternalLink,
  KeyRound,
  RotateCw,
} from 'lucide-react';
import { UserAccount, CookieData } from '../types';
import { FbLanguage } from '../utils/cookieUtils';

interface WebviewContainerProps {
  currentUrl: string;
  isDesktopMode: boolean;
  isLoading: boolean;
  userAccount: UserAccount;
  cookies: CookieData;
  activeLanguage: FbLanguage;
  onQuickCookieLogin: () => void;
  onClearData: () => void;
}

export const WebviewContainer: React.FC<WebviewContainerProps> = ({
  currentUrl,
  isDesktopMode,
  isLoading,
  userAccount,
  cookies,
  activeLanguage,
  onQuickCookieLogin,
}) => {
  const [likes, setLikes] = useState<Record<number, boolean>>({ 1: true, 2: false });
  const [likeCounts, setLikeCounts] = useState<Record<number, number>>({ 1: 42, 2: 128 });
  const [activeTab, setActiveTab] = useState<'feed' | 'friends' | 'notifications' | 'menu'>('feed');

  const handleLike = (id: number) => {
    setLikes((prev) => {
      const isLiked = !prev[id];
      setLikeCounts((c) => ({
        ...c,
        [id]: (c[id] || 0) + (isLiked ? 1 : -1),
      }));
      return { ...prev, [id]: isLiked };
    });
  };

  const isFacebookUrl = currentUrl.toLowerCase().includes('facebook.com');

  if (isLoading) {
    return (
      <div className="w-full h-full min-h-[500px] flex flex-col items-center justify-center bg-gray-900 text-gray-300">
        <RotateCw className="w-8 h-8 text-blue-500 animate-spin mb-3" />
        <p className="text-sm font-medium tracking-wide">Loading {currentUrl}...</p>
        <span className="text-xs text-gray-500 mt-1">Connecting via Webview engine</span>
      </div>
    );
  }

  // If navigating a non-Facebook URL, display standard iframe with fallback
  if (!isFacebookUrl) {
    return (
      <div className="w-full h-full min-h-[550px] bg-white flex flex-col">
        <div className="p-2 bg-gray-100 border-b border-gray-300 text-xs text-gray-600 flex items-center justify-between">
          <div className="flex items-center gap-1.5 truncate">
            <Globe className="w-3.5 h-3.5 text-blue-600" />
            <span className="truncate">{currentUrl}</span>
          </div>
          <a
            href={currentUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1 text-blue-600 hover:underline shrink-0"
          >
            <span>Open Tab</span>
            <ExternalLink className="w-3 h-3" />
          </a>
        </div>
        <iframe
          src={currentUrl}
          title="Webview Frame"
          className="w-full flex-1 border-0 min-h-[500px]"
          sandbox="allow-scripts allow-same-origin allow-forms allow-popups"
        />
      </div>
    );
  }

  // --- FACEBOOK WEB EXPERIENCE ---

  // State A: NOT Logged In (Landing / Login Screen)
  if (!userAccount.isLoggedIn) {
    return (
      <div className="w-full h-full min-h-[550px] bg-[#f0f2f5] text-gray-900 flex flex-col justify-between p-4 overflow-y-auto">
        <div className="max-w-md mx-auto w-full my-auto py-6">
          {/* Facebook Header */}
          <div className="text-center mb-6">
            <h1 className="text-3xl sm:text-4xl font-extrabold text-[#1877f2] tracking-tight">
              facebook
            </h1>
            <p className="text-sm text-gray-600 mt-1">
              Connect with friends and the world around you on Facebook.
            </p>
          </div>

          {/* Login Card */}
          <div className="bg-white p-5 rounded-lg shadow-sm border border-gray-200">
            <div className="space-y-3">
              <div>
                <input
                  type="text"
                  placeholder="Mobile number or email address"
                  className="w-full px-3 py-2.5 text-sm border border-gray-300 rounded focus:border-[#1877f2] focus:ring-1 focus:ring-[#1877f2] outline-none"
                />
              </div>
              <div>
                <input
                  type="password"
                  placeholder="Password"
                  className="w-full px-3 py-2.5 text-sm border border-gray-300 rounded focus:border-[#1877f2] focus:ring-1 focus:ring-[#1877f2] outline-none"
                />
              </div>
              <button
                type="button"
                className="w-full py-2.5 bg-[#1877f2] hover:bg-[#166fe5] text-white font-bold rounded text-sm transition-colors cursor-pointer"
              >
                Log In
              </button>

              <div className="text-center py-1">
                <a href="#forgot" className="text-xs text-[#1877f2] hover:underline">
                  Forgotten password?
                </a>
              </div>

              <div className="relative my-2">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-gray-200" />
                </div>
                <div className="relative flex justify-center text-xs uppercase">
                  <span className="bg-white px-2 text-gray-500 font-semibold">Or use Cookie Login</span>
                </div>
              </div>

              {/* Quick Cookie Login CTA button */}
              <button
                type="button"
                onClick={onQuickCookieLogin}
                className="w-full py-2.5 bg-[#42b72a] hover:bg-[#36a420] text-white font-bold rounded text-sm flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                <KeyRound className="w-4 h-4" />
                <span>Instant Cookie Login (1-Click)</span>
              </button>
            </div>
          </div>

          {/* Quick Notice about Toolbar */}
          <div className="mt-4 p-3 bg-blue-50 border border-blue-200 rounded text-xs text-blue-900 leading-relaxed">
            <span className="font-bold flex items-center gap-1 mb-1">
              <ShieldCheck className="w-4 h-4 text-blue-600" />
              Webview Automation Controls Active
            </span>
            Use the top toolbar buttons: <strong>COOKIE LOGIN</strong> to inject cookies,{' '}
            <strong>UID COPY</strong> to extract account UID, and <strong>LIVE CHECK</strong> to test
            session health.
          </div>
        </div>

        {/* Footer Language strip */}
        <div className="text-center text-xs text-gray-500 py-3 border-t border-gray-300">
          <p>
            Language: <span className="font-semibold">{activeLanguage.name}</span> ({activeLanguage.flag})
          </p>
          <p className="text-[10px] text-gray-400 mt-1">Meta © 2026 • Facebook Webview Engine</p>
        </div>
      </div>
    );
  }

  // State B: LOGGED IN (Authentic Facebook Mobile / Desktop Experience)
  return (
    <div
      className={`w-full min-h-[600px] bg-[#f0f2f5] text-gray-900 flex flex-col ${
        isDesktopMode ? 'max-w-6xl mx-auto' : 'max-w-xl mx-auto'
      }`}
    >
      {/* Facebook App Header Bar */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-10 px-3 py-2 flex items-center justify-between shadow-xs">
        <div className="flex items-center space-x-2">
          <span className="text-2xl font-black text-[#1877f2] tracking-tighter">facebook</span>
          {isDesktopMode && (
            <div className="hidden sm:flex items-center bg-gray-100 rounded-full px-3 py-1.5 text-xs text-gray-600 ml-2">
              <Search className="w-3.5 h-3.5 mr-1.5 text-gray-400" />
              <span>Search Facebook</span>
            </div>
          )}
        </div>

        <div className="flex items-center space-x-1.5">
          <button
            type="button"
            className="w-8 h-8 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center text-gray-700 cursor-pointer"
            aria-label="Search"
          >
            <Search className="w-4 h-4" />
          </button>
          <button
            type="button"
            className="w-8 h-8 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center text-gray-700 relative cursor-pointer"
            aria-label="Messenger"
          >
            <MessageCircle className="w-4 h-4" />
            <span className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 text-white text-[9px] font-bold rounded-full flex items-center justify-center">
              2
            </span>
          </button>
          <button
            type="button"
            className="w-8 h-8 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center text-gray-700 relative cursor-pointer"
            aria-label="Notifications"
          >
            <Bell className="w-4 h-4" />
            <span className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 text-white text-[9px] font-bold rounded-full flex items-center justify-center">
              5
            </span>
          </button>
          <button
            type="button"
            className="w-8 h-8 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center text-gray-700 cursor-pointer"
            aria-label="Menu"
          >
            <Menu className="w-4 h-4" />
          </button>
        </div>
      </header>

      {/* Navigation tabs */}
      <div className="bg-white border-b border-gray-200 flex text-gray-600 text-xs font-semibold">
        <button
          type="button"
          onClick={() => setActiveTab('feed')}
          className={`flex-1 py-2 text-center border-b-2 cursor-pointer transition-colors ${
            activeTab === 'feed'
              ? 'border-[#1877f2] text-[#1877f2]'
              : 'border-transparent hover:text-gray-900'
          }`}
        >
          News Feed
        </button>
        <button
          type="button"
          onClick={() => setActiveTab('friends')}
          className={`flex-1 py-2 text-center border-b-2 cursor-pointer transition-colors ${
            activeTab === 'friends'
              ? 'border-[#1877f2] text-[#1877f2]'
              : 'border-transparent hover:text-gray-900'
          }`}
        >
          Friends
        </button>
        <button
          type="button"
          onClick={() => setActiveTab('notifications')}
          className={`flex-1 py-2 text-center border-b-2 cursor-pointer transition-colors ${
            activeTab === 'notifications'
              ? 'border-[#1877f2] text-[#1877f2]'
              : 'border-transparent hover:text-gray-900'
          }`}
        >
          Notifications
        </button>
      </div>

      {/* Account Info Banner */}
      <div className="bg-white mx-2 mt-2 p-2.5 rounded-lg border border-gray-200 flex items-center justify-between shadow-2xs">
        <div className="flex items-center space-x-2.5">
          <div className="relative">
            <img
              src={userAccount.avatarUrl}
              alt={userAccount.name}
              className="w-10 h-10 rounded-full object-cover border border-gray-300"
              onError={(e) => {
                // Fallback avatar
                (e.target as HTMLImageElement).src =
                  'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&h=100&fit=crop&crop=face';
              }}
            />
            <span
              className="absolute bottom-0 right-0 w-3 h-3 bg-emerald-500 border-2 border-white rounded-full"
              title="Active Now"
            />
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <span className="font-bold text-sm text-gray-900">{userAccount.name}</span>
              <CheckCircle2 className="w-3.5 h-3.5 text-blue-500 fill-blue-500 text-white" />
            </div>
            <div className="text-[11px] text-gray-500 font-mono">
              UID: <span className="text-gray-800 font-semibold">{userAccount.uid}</span>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-1.5">
          <span className="text-[11px] px-2 py-0.5 bg-emerald-50 text-emerald-700 border border-emerald-300 rounded-full font-medium">
            LIVE 🟢
          </span>
        </div>
      </div>

      {/* Feed Content */}
      <main className="p-2 space-y-2 flex-1">
        {/* Post Creator */}
        <div className="bg-white p-3 rounded-lg border border-gray-200 shadow-2xs">
          <div className="flex items-center space-x-2 pb-2 border-b border-gray-100">
            <img
              src={userAccount.avatarUrl}
              alt={userAccount.name}
              className="w-8 h-8 rounded-full object-cover"
            />
            <input
              type="text"
              placeholder={`What's on your mind, ${userAccount.name.split(' ')[0]}?`}
              className="w-full bg-gray-100 hover:bg-gray-200 px-3 py-1.5 rounded-full text-xs text-gray-800 outline-none"
            />
          </div>
          <div className="flex items-center justify-around pt-2 text-xs text-gray-600 font-medium">
            <button
              type="button"
              className="flex items-center gap-1.5 hover:bg-gray-50 px-2 py-1 rounded cursor-pointer"
            >
              <Video className="w-4 h-4 text-red-500" />
              <span>Live video</span>
            </button>
            <button
              type="button"
              className="flex items-center gap-1.5 hover:bg-gray-50 px-2 py-1 rounded cursor-pointer"
            >
              <Image className="w-4 h-4 text-emerald-500" />
              <span>Photo/video</span>
            </button>
            <button
              type="button"
              className="flex items-center gap-1.5 hover:bg-gray-50 px-2 py-1 rounded cursor-pointer"
            >
              <Smile className="w-4 h-4 text-amber-500" />
              <span>Feeling</span>
            </button>
          </div>
        </div>

        {/* Stories Strip */}
        <div className="flex space-x-2 overflow-x-auto pb-1 select-none">
          <div className="min-w-[85px] h-[120px] rounded-lg bg-gray-200 relative overflow-hidden border border-gray-300 flex flex-col justify-end p-1.5 shrink-0">
            <img
              src={userAccount.avatarUrl}
              alt="Story"
              className="absolute inset-0 w-full h-full object-cover opacity-80"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
            <span className="relative text-[10px] font-bold text-white leading-tight">Create story</span>
          </div>

          {[
            {
              name: 'Shakib Hasan',
              img: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=120&h=180&fit=crop',
            },
            {
              name: 'Fatima Noor',
              img: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=120&h=180&fit=crop',
            },
            {
              name: 'Rahim Khan',
              img: 'https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?w=120&h=180&fit=crop',
            },
          ].map((story, i) => (
            <div
              key={i}
              className="min-w-[85px] h-[120px] rounded-lg bg-gray-800 relative overflow-hidden border border-blue-400 shrink-0 flex flex-col justify-between p-1.5"
            >
              <img
                src={story.img}
                alt={story.name}
                className="absolute inset-0 w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/30" />
              <div className="relative w-6 h-6 rounded-full border-2 border-blue-500 overflow-hidden">
                <img src={story.img} alt="" className="w-full h-full object-cover" />
              </div>
              <span className="relative text-[10px] font-bold text-white truncate">{story.name}</span>
            </div>
          ))}
        </div>

        {/* Feed Post 1 */}
        <article className="bg-white rounded-lg border border-gray-200 shadow-2xs overflow-hidden">
          <div className="p-3 flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <img
                src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=80&h=80&fit=crop"
                alt="Tech News BD"
                className="w-9 h-9 rounded-full object-cover"
              />
              <div>
                <h4 className="font-bold text-xs text-gray-900">Tech & Social Hub</h4>
                <div className="text-[10px] text-gray-500 flex items-center gap-1">
                  <span>2 hrs ago</span>
                  <span>•</span>
                  <Globe className="w-2.5 h-2.5 text-gray-400" />
                </div>
              </div>
            </div>
            <button type="button" className="text-gray-400 hover:text-gray-600 p-1">
              <MoreHorizontal className="w-4 h-4" />
            </button>
          </div>

          <p className="px-3 pb-2 text-xs text-gray-800 leading-relaxed">
            Welcome to the Facebook Webview browser! You can manage cookies, check live accounts, copy
            UIDs, and switch proxies directly from the toolbar above. 🚀🔥
          </p>

          <div className="bg-gray-100 max-h-72 overflow-hidden">
            <img
              src="https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=800&h=450&fit=crop"
              alt="Post media"
              className="w-full object-cover max-h-72"
            />
          </div>

          <div className="px-3 py-1.5 flex items-center justify-between text-[11px] text-gray-500 border-b border-gray-100">
            <div className="flex items-center space-x-1">
              <span className="w-4 h-4 rounded-full bg-[#1877f2] text-white flex items-center justify-center text-[9px]">
                👍
              </span>
              <span>{likeCounts[1]}</span>
            </div>
            <span>14 comments • 3 shares</span>
          </div>

          <div className="px-2 py-1 flex items-center justify-around text-xs font-semibold text-gray-600">
            <button
              type="button"
              onClick={() => handleLike(1)}
              className={`flex-1 py-1.5 flex items-center justify-center gap-1 rounded hover:bg-gray-100 cursor-pointer ${
                likes[1] ? 'text-[#1877f2]' : ''
              }`}
            >
              <ThumbsUp className="w-3.5 h-3.5" />
              <span>Like</span>
            </button>
            <button
              type="button"
              className="flex-1 py-1.5 flex items-center justify-center gap-1 rounded hover:bg-gray-100 cursor-pointer"
            >
              <MessageCircle className="w-3.5 h-3.5" />
              <span>Comment</span>
            </button>
            <button
              type="button"
              className="flex-1 py-1.5 flex items-center justify-center gap-1 rounded hover:bg-gray-100 cursor-pointer"
            >
              <Share2 className="w-3.5 h-3.5" />
              <span>Share</span>
            </button>
          </div>
        </article>

        {/* Feed Post 2 */}
        <article className="bg-white rounded-lg border border-gray-200 shadow-2xs overflow-hidden">
          <div className="p-3 flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <img
                src={userAccount.avatarUrl}
                alt={userAccount.name}
                className="w-9 h-9 rounded-full object-cover"
              />
              <div>
                <h4 className="font-bold text-xs text-gray-900">{userAccount.name}</h4>
                <div className="text-[10px] text-gray-500 flex items-center gap-1">
                  <span>Just now</span>
                  <span>•</span>
                  <Globe className="w-2.5 h-2.5 text-gray-400" />
                </div>
              </div>
            </div>
            <button type="button" className="text-gray-400 hover:text-gray-600 p-1">
              <MoreHorizontal className="w-4 h-4" />
            </button>
          </div>

          <p className="px-3 pb-2 text-xs text-gray-800 leading-relaxed">
            Logged in via Cookie Automation! Active session tokens: c_user (
            <span className="font-mono text-blue-600 font-bold">{userAccount.uid}</span>), xs, datr.
          </p>

          <div className="px-3 py-1.5 flex items-center justify-between text-[11px] text-gray-500 border-b border-gray-100">
            <div className="flex items-center space-x-1">
              <span className="w-4 h-4 rounded-full bg-[#1877f2] text-white flex items-center justify-center text-[9px]">
                ❤️
              </span>
              <span>{likeCounts[2]}</span>
            </div>
            <span>8 comments</span>
          </div>

          <div className="px-2 py-1 flex items-center justify-around text-xs font-semibold text-gray-600">
            <button
              type="button"
              onClick={() => handleLike(2)}
              className={`flex-1 py-1.5 flex items-center justify-center gap-1 rounded hover:bg-gray-100 cursor-pointer ${
                likes[2] ? 'text-[#1877f2]' : ''
              }`}
            >
              <ThumbsUp className="w-3.5 h-3.5" />
              <span>Like</span>
            </button>
            <button
              type="button"
              className="flex-1 py-1.5 flex items-center justify-center gap-1 rounded hover:bg-gray-100 cursor-pointer"
            >
              <MessageCircle className="w-3.5 h-3.5" />
              <span>Comment</span>
            </button>
            <button
              type="button"
              className="flex-1 py-1.5 flex items-center justify-center gap-1 rounded hover:bg-gray-100 cursor-pointer"
            >
              <Share2 className="w-3.5 h-3.5" />
              <span>Share</span>
            </button>
          </div>
        </article>
      </main>

      {/* Footer Info */}
      <footer className="p-3 text-center text-[10px] text-gray-400 border-t border-gray-200">
        Facebook Webview v3.2 • Cookie Authentication Active • Meta Platforms
      </footer>
    </div>
  );
};
