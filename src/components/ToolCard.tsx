import React from 'react';
import { AITool } from '../types';
import { Play, Flame, Sparkles, HelpCircle, AlertCircle, Zap } from 'lucide-react';
import { motion } from 'motion/react';

interface ToolCardProps {
  tool: AITool;
  onGenerateClick: (tool: AITool) => void;
}

export default function ToolCard({ tool, onGenerateClick }: ToolCardProps) {
  return (
    <div
      className={`group relative flex h-full flex-col justify-between overflow-hidden rounded-2xl bg-[#111827] border transition-all duration-300 hover:scale-[1.02] hover:shadow-[0_8px_30px_rgba(239,68,68,0.15)] ${
        tool.popular
          ? 'border-[#ef4444]/50 shadow-[0_0_20px_rgba(239,68,68,0.1)]'
          : 'border-[#1f2937] hover:border-[#ef4444]/30'
      }`}
    >
      {/* Popular/Hot Glow Effect */}
      {tool.popular && (
        <span className="absolute -right-12 -top-12 h-24 w-24 rounded-full bg-[#ef4444]/10 blur-xl group-hover:bg-[#ef4444]/20"></span>
      )}

      {/* Card Body */}
      <div>
        {/* Preview Image Container */}
        <div className="relative aspect-[16/9] w-full overflow-hidden bg-slate-900">
          <img
            src={tool.previewUrl}
            alt={tool.title}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#111827] via-transparent to-black/20"></div>

          {/* Version Badge on left */}
          <span className="absolute left-3 top-3 rounded-lg bg-black/60 px-2.5 py-1 text-[10px] font-bold text-slate-300 backdrop-blur-sm border border-[#1f2937] font-mono">
            {tool.version}
          </span>

          {/* Duration Badge on right */}
          <span className={`absolute right-3 top-3 rounded-lg px-2.5 py-1 text-[10px] font-bold backdrop-blur-sm border flex items-center gap-1 ${
            tool.isUnlimited
              ? 'bg-yellow-500/20 text-yellow-300 border-yellow-500/30 shadow-[0_0_8px_rgba(234,179,8,0.2)]'
              : 'bg-black/60 text-slate-300 border border-[#1f2937]'
          }`}>
            {tool.isUnlimited ? '♾️ ' : ''}
            {tool.durationText}
          </span>

          {/* Hover overlay play button indicator */}
          <div className="absolute inset-0 flex items-center justify-center opacity-0 transition-opacity duration-300 group-hover:opacity-100 bg-[#0a0a0a]/30">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#ef4444] text-white shadow-lg shadow-[#ef4444]/30 hover:bg-red-500 transition-all hover:scale-110">
              <Play className="h-5 w-5 fill-white ml-0.5" />
            </div>
          </div>
        </div>

        {/* Info Padding */}
        <div className="p-4 space-y-2">
          {/* Header row: title and hot icon */}
          <div className="flex items-start justify-between gap-2">
            <h3 className="font-sans text-sm md:text-base font-bold leading-snug text-white tracking-wide group-hover:text-[#ef4444] transition-colors">
              {tool.title}
            </h3>
            {tool.popular && (
              <span className="flex shrink-0 items-center gap-0.5 rounded bg-red-500/10 px-1.5 py-0.5 text-[9px] font-bold text-red-400 border border-red-500/20 uppercase tracking-wider">
                <Flame className="h-3 w-3 fill-red-400" /> Hot
              </span>
            )}
          </div>

          {/* Description */}
          <p className="text-xs text-slate-400 leading-relaxed line-clamp-3">
            {tool.description}
          </p>
        </div>
      </div>

      {/* Button Action footer */}
      <div className="p-4 pt-0">
        <button
          id={`btn-use-tool-${tool.id}`}
          onClick={() => onGenerateClick(tool)}
          className={`w-full flex items-center justify-center gap-2 rounded-xl py-2.5 text-xs font-bold transition-all ${
            tool.popular
              ? 'bg-[#ef4444] text-white shadow-[0_4px_15px_rgba(239,68,68,0.3)] hover:bg-red-500'
              : 'bg-[#111827] text-slate-300 border border-[#1f2937] hover:bg-[#ef4444] hover:text-white hover:border-[#ef4444]'
          }`}
        >
          <Zap className="h-4 w-4 text-yellow-300 fill-yellow-300/20 group-hover:animate-bounce" />
          <span>{tool.buttonLabel}</span>
        </button>
      </div>
    </div>
  );
}
