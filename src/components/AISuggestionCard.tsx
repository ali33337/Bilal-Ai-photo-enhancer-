import React from 'react';
import { AISuggestions } from '../types';
import { Sparkles, BarChart, Tag, ShieldCheck, HelpCircle, FileText } from 'lucide-react';

interface AISuggestionCardProps {
  suggestions: AISuggestions | null;
  isLoading: boolean;
  onApply: () => void;
  onTriggerAnalyze: () => void;
}

export function AISuggestionCard({
  suggestions,
  isLoading,
  onApply,
  onTriggerAnalyze
}: AISuggestionCardProps) {
  if (isLoading) {
    return (
      <div className="bg-[#09090e]/80 border border-violet-500/20 rounded-xl p-6 flex flex-col items-center justify-center text-center gap-4 animate-pulse shadow-xl shadow-violet-950/20">
        <div className="h-10 w-10 rounded-full bg-violet-500/10 flex items-center justify-center text-violet-400 border border-violet-500/20">
          <Sparkles className="h-5 w-5 animate-spin" />
        </div>
        <div>
          <h3 className="text-sm font-bold text-zinc-100 uppercase tracking-wider text-xs">AI Studio Core Analyzing...</h3>
          <p className="text-[10px] text-zinc-500 mt-2 max-w-[280px] font-mono leading-relaxed">
            Measuring luminance thresholds, shadow matrices, detail texture levels, and composition coordinates.
          </p>
        </div>
      </div>
    );
  }

  if (!suggestions) {
    return (
      <div className="bg-[#08080c]/90 border border-zinc-800/80 rounded-xl p-6 text-center shadow-xl">
        <div className="h-12 w-12 rounded-xl bg-gradient-to-tr from-violet-900/30 to-indigo-900/30 flex items-center justify-center text-violet-400 mx-auto mb-4 border border-violet-500/25 shadow-inner">
          <Sparkles className="h-5 w-5" />
        </div>
        <h3 className="text-xs font-bold uppercase tracking-wider text-zinc-200">AI Deep Analyzer</h3>
        <p className="text-[11px] text-zinc-500 mt-2.5 mb-4 leading-relaxed max-w-xs mx-auto font-sans">
          Trigger deep visual introspection. Analyze contrast distributions, detail integrity, and dynamic color vectors.
        </p>
        <button
          onClick={onTriggerAnalyze}
          className="w-full py-2.5 px-4 bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-505 text-white text-xs font-bold tracking-wider rounded-lg shadow-lg shadow-violet-500/15 active:scale-97 transition-all flex items-center justify-center gap-2 cursor-pointer border border-violet-400/25"
        >
          <Sparkles className="h-3.5 w-3.5 text-zinc-200" />
          AI ANALYZE & AUTO-TUNE
        </button>
      </div>
    );
  }

  // Determine aesthetic ring color
  const getScoreColor = (score: number) => {
    if (score >= 80) return 'text-indigo-400 border-indigo-500/20';
    if (score >= 60) return 'text-indigo-300 border-indigo-500/20';
    if (score >= 40) return 'text-amber-400 border-amber-500/20';
    return 'text-rose-400 border-rose-500/20';
  };

  return (
    <div className="bg-[#08080c]/90 border border-zinc-805/90 border-zinc-800 rounded-xl p-5 flex flex-col gap-4 shadow-xl">
      {/* Aesthetic Score Circle & Preset recommendation */}
      <div className="flex items-center justify-between gap-4 border-b border-zinc-800/80 pb-4">
        <div className="flex items-center gap-3">
          <div className="h-12 w-12 rounded-full border-2 border-violet-500/30 flex flex-col items-center justify-center relative bg-gradient-to-tr from-zinc-950 to-[#0e0c15] shadow shadow-violet-500/20">
            <span className="text-xs font-mono font-bold text-white leading-none">{suggestions.aestheticScore}</span>
            <span className="text-[7px] uppercase font-mono text-zinc-500 mt-0.5">pts</span>
          </div>
          <div>
            <div className="text-[9px] uppercase tracking-widest text-[#a78bfa] font-mono font-medium">Predicted Index</div>
            <div className="text-xs font-bold text-zinc-200">Aesthetic Value</div>
          </div>
        </div>

        <div className="text-right">
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[9px] font-mono bg-violet-500/10 text-violet-300 border border-violet-500/20">
            LUT: {suggestions.recommendedStyle}
          </span>
        </div>
      </div>

      {/* Detected Subjects / Tags */}
      <div>
        <div className="text-[9px] uppercase font-mono tracking-widest text-zinc-500 mb-2 flex items-center gap-1.5">
          <Tag className="h-3 w-3 text-violet-400" />
          Neural Objects Detected
        </div>
        <div className="flex flex-wrap gap-1.5">
          {suggestions.detectedObjects.map((obj, i) => (
            <span
              key={i}
              className="text-[9px] font-mono bg-[#0c0c14]/80 text-[#c084fc] px-2 py-0.5 rounded-lg border border-violet-500/10"
            >
              #{obj.toLowerCase().replace(/\s+/g, '')}
            </span>
          ))}
        </div>
      </div>

      {/* Expert Analysis */}
      <div className="bg-[#090812]/50 border border-violet-500/10 p-3.5 rounded-xl">
        <div className="text-[9px] uppercase font-mono tracking-widest text-zinc-500 mb-1.5 flex items-center gap-1.5">
          <FileText className="h-3 w-3 text-violet-400" />
          Intelligent Telemetry Report
        </div>
        <p className="text-xs text-zinc-300 leading-relaxed font-sans italic opacity-95">
          "{suggestions.reasoning}"
        </p>
      </div>

      {/* Suggested settings preview */}
      <div>
        <div className="text-[9px] uppercase font-mono tracking-widest text-zinc-500 mb-2 flex items-center gap-1.5">
          <BarChart className="h-3 w-3 text-violet-400" />
          Recommended Matrix
        </div>
        <div className="grid grid-cols-2 gap-1.5 text-[9px] font-mono">
          <div className="flex justify-between p-2 rounded-lg bg-zinc-950/80 text-zinc-400 border border-zinc-900/40">
            <span>Brightness:</span>
            <span className="text-violet-300 font-bold">{suggestions.brightness}%</span>
          </div>
          <div className="flex justify-between p-2 rounded-lg bg-zinc-950/80 text-zinc-400 border border-zinc-900/40">
            <span>Contrast:</span>
            <span className="text-violet-300 font-bold">{suggestions.contrast}%</span>
          </div>
          <div className="flex justify-between p-2 rounded-lg bg-zinc-950/80 text-zinc-400 border border-zinc-900/40">
            <span>Saturation:</span>
            <span className="text-violet-300 font-bold">{suggestions.saturation}%</span>
          </div>
          <div className="flex justify-between p-2 rounded-lg bg-zinc-950/80 text-zinc-400 border border-zinc-900/40">
            <span>Exposure:</span>
            <span className="text-violet-300 font-bold">{suggestions.exposure > 0 ? `+${suggestions.exposure}` : suggestions.exposure}</span>
          </div>
          <div className="flex justify-between p-2 rounded-lg bg-zinc-950/80 text-zinc-400 border border-zinc-900/40">
            <span>Temperature:</span>
            <span className="text-violet-300 font-bold">{suggestions.temperature > 0 ? `+${suggestions.temperature}` : suggestions.temperature}</span>
          </div>
          <div className="flex justify-between p-2 rounded-lg bg-zinc-950/80 text-zinc-400 border border-zinc-900/40">
            <span>Sharpness:</span>
            <span className="text-violet-300 font-bold">{suggestions.sharpness}%</span>
          </div>
        </div>
      </div>

      {/* Apply Trigger */}
      <button
        onClick={onApply}
        className="w-full py-2.5 px-4 rounded-lg bg-gradient-to-r from-violet-600 via-indigo-600 to-indigo-500 hover:from-violet-500 hover:to-indigo-400 text-white font-bold text-xs tracking-widest shadow-md shadow-violet-500/15 active:scale-97 transition-all flex items-center justify-center gap-1.5 cursor-pointer border border-violet-400/20"
      >
        <Sparkles className="h-3.5 w-3.5 text-zinc-100" />
        APPLY RECOMMENDED TUNING
      </button>
    </div>
  );
}
