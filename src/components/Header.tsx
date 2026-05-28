import React from 'react';
import { Sparkles, Heart } from 'lucide-react';

interface HeaderProps {
  activeTab: 'photo' | 'video';
  setActiveTab: (tab: 'photo' | 'video') => void;
  developerEmail: string;
}

export function Header({ activeTab, setActiveTab, developerEmail }: HeaderProps) {
  return (
    <header className="border-b border-white/10 bg-black/60 backdrop-blur-md sticky top-0 z-50 px-6 py-3.5 flex items-center justify-between gap-4">
      {/* Elegantly Polished Simple Logo */}
      <div className="flex items-center gap-3">
        <div className="h-9 w-9 rounded-xl bg-gradient-to-tr from-violet-600 to-indigo-500 flex items-center justify-center shadow-lg shadow-indigo-600/20 border border-white/15">
          <Sparkles className="h-4 w-4 text-white" />
        </div>
        <div>
          <h1 className="text-base font-bold tracking-tight text-white flex items-center gap-2">
            Bilal AI Photo & Video Enhance
          </h1>
          <p className="text-[10px] text-zinc-400 font-normal">
            Clean & Beautiful Studio • Custom Wallpaper Filter Tools
          </p>
        </div>
      </div>

      {/* Developer Account Badge */}
      <div className="flex items-center gap-2">
        <div className="text-right hidden sm:block">
          <div className="text-[10.5px] text-zinc-300 font-medium">بلال ملک</div>
          <div className="text-[9.5px] text-zinc-500 font-mono">{developerEmail}</div>
        </div>
        <div className="h-8 w-8 rounded-full bg-violet-600/15 border border-violet-500/30 text-xs font-bold text-violet-300 flex items-center justify-center">
          BM
        </div>
      </div>
    </header>
  );
}

