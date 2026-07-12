import React, { useState } from 'react';
import { Sparkles, History, Landmark, Coins, User, Layers, Menu, Bell, ShieldCheck, Zap, Cpu, Rocket } from 'lucide-react';
import { UserProfile } from '../types';
import { motion, AnimatePresence } from 'motion/react';

interface HeaderProps {
  user: UserProfile;
  activeTab: string;
  onOpenHistory: () => void;
  onOpenTopup: () => void;
  onOpenModels: () => void;
  onOpenAccount: () => void;
  pendingTasksCount: number;
  smoothMode?: boolean;
  onToggleSmoothMode?: () => void;
}

export default function Header({
  user,
  onOpenHistory,
  onOpenTopup,
  onOpenModels,
  onOpenAccount,
  pendingTasksCount,
  smoothMode = false,
  onToggleSmoothMode
}: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-[#1f2937] bg-[#0a0a0a]/90 backdrop-blur-md px-4 py-3 lg:px-8">
      <div className="mx-auto flex max-w-7xl items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-3">
          <div className="relative flex h-10 w-10 items-center justify-between rounded-xl bg-gradient-to-tr from-[#ef4444] via-red-500 to-[#b91c1c] p-0.5 shadow-[0_0_15px_rgba(239,68,68,0.4)]">
            <div className="flex h-full w-full items-center justify-center rounded-[10px] bg-[#0a0a0a]">
              <Sparkles className="h-5 w-5 text-[#ef4444] animate-pulse" />
            </div>
          </div>
          <div className="flex flex-col">
            <span className="font-sans text-lg font-bold tracking-tight text-[#f8fafc] md:text-xl">
              Thanh <span className="text-[#ef4444]">Studio</span>
            </span>
            <span className="font-mono text-[10px] tracking-widest text-[#ef4444] uppercase font-semibold">
              Vô Hạn Video Pro
            </span>
          </div>
        </div>

        {/* Desktop Controls */}
        <div className="hidden lg:flex items-center gap-4">
          {/* Chọn Model */}
          <button 
            id="btn-choose-model"
            onClick={onOpenModels}
            className="flex items-center gap-2 rounded-xl border border-[#1f2937] bg-[#111827] px-4 py-2 text-sm font-medium text-slate-300 transition-all hover:border-[#ef4444]/60 hover:bg-[#1f2937] hover:text-white"
          >
            <Layers className="h-4 w-4 text-[#ef4444]" />
            <span>Chọn Model AI</span>
          </button>

          {/* Lịch Sử */}
          <button 
            id="btn-history"
            onClick={onOpenHistory}
            className="relative flex items-center gap-2 rounded-xl border border-[#1f2937] bg-[#111827] px-4 py-2 text-sm font-medium text-slate-300 transition-all hover:border-[#ef4444]/60 hover:bg-[#1f2937] hover:text-white"
          >
            <History className="h-4 w-4 text-[#ef4444]" />
            <span>Lịch Sử</span>
            {pendingTasksCount > 0 ? (
              <span className="absolute -top-1.5 -right-1.5 flex h-5 w-5 items-center justify-center rounded-full bg-[#ef4444] text-[10px] font-bold text-white animate-bounce">
                {pendingTasksCount}
              </span>
            ) : (
              <span className="h-2 w-2 rounded-full bg-green-500"></span>
            )}
          </button>

          {/* Kiếm Tiền */}
          <button 
            id="btn-earn"
            onClick={onOpenAccount}
            className="flex items-center gap-2 rounded-xl border border-[#1f2937] bg-[#111827] px-4 py-2 text-sm font-medium text-slate-300 transition-all hover:border-[#ef4444]/60 hover:bg-[#1f2937] hover:text-white"
          >
            <Coins className="h-4 w-4 text-[#ef4444]" />
            <span>Kiếm Tiền AI</span>
          </button>

          {/* Nạp Credit Display */}
          <div className="flex items-center gap-1 rounded-xl bg-[#111827] p-1 border border-[#1f2937]">
            <div className="flex items-center gap-1.5 px-3 py-1">
              <Zap className="h-4 w-4 text-yellow-500" />
              <span className="font-mono text-sm font-semibold text-[#f8fafc]">
                {user.credits.toLocaleString()} <span className="text-[#ef4444] text-xs font-sans">Credits</span>
              </span>
            </div>
            <button 
              id="btn-topup"
              onClick={onOpenTopup}
              className="rounded-lg bg-[#ef4444] px-3.5 py-1.5 text-xs font-semibold text-white shadow-[0_0_10px_rgba(239,68,68,0.3)] transition-all hover:scale-105 hover:bg-red-500"
            >
              Nạp Credits
            </button>
          </div>

          {/* Tài Khoản */}
          <button 
            id="btn-account"
            onClick={onOpenAccount}
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#1f2937] bg-[#111827] text-slate-300 transition-all hover:border-[#ef4444]/50 hover:bg-[#1f2937] hover:text-white"
            title="Tài Khoản & VIP Status"
          >
            <User className="h-5 w-5 text-[#ef4444]" />
          </button>

          {/* Tối Ưu Mượt Mà (Smooth Mode) */}
          <button
            id="btn-smooth-mode"
            type="button"
            onClick={onToggleSmoothMode}
            className={`flex items-center gap-1.5 rounded-xl border px-3.5 py-2 text-xs font-bold transition-all hover:scale-105 active:scale-95 ${
              smoothMode 
                ? 'border-emerald-500 bg-emerald-500/10 text-emerald-400' 
                : 'border-yellow-500/30 bg-yellow-500/5 text-yellow-500 hover:border-yellow-500/60'
            }`}
            title={smoothMode ? "Tắt Chế Độ Mượt Mà" : "Tăng Tốc Web Mượt Mà"}
          >
            <Cpu className={`h-4 w-4 ${smoothMode ? 'animate-pulse text-emerald-400' : 'text-yellow-500'}`} />
            <span>{smoothMode ? "Mượt Mà: BẬT ✓" : "Tăng Tốc Web"}</span>
          </button>
        </div>

        {/* Mobile controls toggle */}
        <div className="flex items-center gap-2 lg:hidden">
          <button
            type="button"
            onClick={onToggleSmoothMode}
            className={`flex items-center gap-1 rounded-lg border px-2 py-1 text-[10px] font-bold transition-all ${
              smoothMode 
                ? 'border-emerald-500 bg-emerald-500/10 text-emerald-400' 
                : 'border-yellow-500/30 bg-yellow-500/5 text-yellow-500'
            }`}
          >
            <Cpu className="h-3 w-3" />
            <span>{smoothMode ? "Mượt ✓" : "Tối Ưu"}</span>
          </button>

          <div className="flex items-center gap-1.5 rounded-lg bg-[#111827] px-2.5 py-1 border border-[#1f2937]">
            <Zap className="h-3.5 w-3.5 text-yellow-500" />
            <span className="font-mono text-xs font-semibold text-[#f8fafc]">
              {(user.credits / 1000).toFixed(1)}k
            </span>
          </div>
          <button
            id="btn-mobile-topup"
            onClick={onOpenTopup}
            className="rounded-lg bg-[#ef4444] px-2.5 py-1 text-xs font-bold text-white hover:bg-red-500"
          >
            Nạp
          </button>
          <button
            id="btn-mobile-menu"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="rounded-lg border border-[#1f2937] bg-[#111827] p-1.5 text-slate-300 hover:text-white"
          >
            <Menu className="h-5 w-5" />
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="mt-3 space-y-2 border-t border-[#1f2937] pt-3 lg:hidden"
          >
            <div className="grid grid-cols-2 gap-2">
              <button
                id="mob-btn-models"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenModels();
                }}
                className="flex items-center justify-center gap-2 rounded-lg bg-[#111827] p-2 text-xs font-medium text-slate-300 border border-[#1f2937]"
              >
                <Layers className="h-4 w-4 text-[#ef4444]" />
                <span>Chọn Model AI</span>
              </button>
              <button
                id="mob-btn-history"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenHistory();
                }}
                className="flex items-center justify-center gap-2 rounded-lg bg-[#111827] p-2 text-xs font-medium text-slate-300 border border-[#1f2937] relative"
              >
                <History className="h-4 w-4 text-[#ef4444]" />
                <span>Lịch Sử</span>
                {pendingTasksCount > 0 && (
                  <span className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-[#ef4444] text-[8px] font-bold text-white">
                    {pendingTasksCount}
                  </span>
                )}
              </button>
              <button
                id="mob-btn-earn"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenAccount();
                }}
                className="flex items-center justify-center gap-2 rounded-lg bg-[#111827] p-2 text-xs font-medium text-slate-300 border border-[#1f2937]"
              >
                <Coins className="h-4 w-4 text-[#ef4444]" />
                <span>Kiếm Tiền AI</span>
              </button>
              <button
                id="mob-btn-account"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenAccount();
                }}
                className="flex items-center justify-center gap-2 rounded-lg bg-[#111827] p-2 text-xs font-medium text-slate-300 border border-[#1f2937]"
              >
                <User className="h-4 w-4 text-[#ef4444]" />
                <span>Tài Khoản</span>
              </button>
            </div>
            <div className="rounded-lg bg-[#111827] p-3 border border-[#1f2937] text-center">
              <span className="text-xs text-slate-400 block mb-1">Cấp Độ Tài Khoản</span>
              <span className="text-sm font-bold text-[#f8fafc] flex items-center justify-center gap-1">
                <ShieldCheck className="h-4 w-4 text-[#ef4444]" />
                {user.tier}
              </span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
