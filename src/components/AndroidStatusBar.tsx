import React from 'react';
import { Send, AlertTriangle, Wifi } from 'lucide-react';

interface AndroidStatusBarProps {
  currentTime?: string;
  batteryLevel?: number;
  networkSpeed?: string;
}

export const AndroidStatusBar: React.FC<AndroidStatusBarProps> = ({
  currentTime = '12:14',
  batteryLevel = 5,
  networkSpeed = '8.00 KB/s',
}) => {
  return (
    <div
      className="w-full bg-[#0a0d14] text-gray-300 px-3 py-1 flex items-center justify-between text-xs font-mono select-none border-b border-gray-800"
      aria-label="Android Status Bar"
    >
      {/* Left side: Time & Notification Icons */}
      <div className="flex items-center space-x-2">
        <span className="font-semibold text-white tracking-tight">{currentTime}</span>
        <div className="flex items-center space-x-1.5 text-gray-400">
          <Send className="w-3 h-3 text-sky-400 rotate-[-25deg]" aria-label="Telegram" />
          <AlertTriangle className="w-3 h-3 text-amber-400" aria-label="Warning" />
        </div>
      </div>

      {/* Right side: Speed, 4G, Signal, Battery */}
      <div className="flex items-center space-x-2">
        <span className="text-[10px] text-gray-300 font-sans tracking-tighter">
          {networkSpeed}
        </span>
        <span className="text-[10px] font-bold text-gray-300 font-sans">4G</span>
        <Wifi className="w-3 h-3 text-gray-300" />
        <div className="flex items-end space-x-0.5 h-3" title="Signal Strength">
          <div className="w-0.5 h-1 bg-white"></div>
          <div className="w-0.5 h-1.5 bg-white"></div>
          <div className="w-0.5 h-2 bg-white"></div>
          <div className="w-0.5 h-2.5 bg-white"></div>
        </div>
        {/* Battery with percentage */}
        <div className="flex items-center space-x-0.5 border border-gray-400 rounded-xs px-1 py-0.2 text-[9px] text-white bg-red-950/40">
          <span className="text-[9px] font-bold text-red-400">{batteryLevel}</span>
        </div>
      </div>
    </div>
  );
};
