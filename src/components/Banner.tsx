import React from 'react';
import { Megaphone, Flame, ShieldAlert, Award, Sparkles } from 'lucide-react';
import { motion } from 'motion/react';

export default function Banner() {
  return (
    <div className="w-full bg-[#111827]/90 border-b border-[#1f2937] px-4 py-2.5">
      <div className="mx-auto flex max-w-7xl flex-col gap-2 md:flex-row md:items-center md:justify-between text-xs md:text-sm">
        {/* Ticker / Announcement */}
        <div className="flex flex-wrap items-center gap-2 text-slate-300">
          <span className="inline-flex items-center gap-1 rounded-full bg-red-500/10 border border-red-500/30 px-2 py-0.5 text-[10px] font-extrabold uppercase text-red-400">
            <Flame className="h-3 w-3 text-red-400" /> Khuyến Mãi
          </span>
          <span className="font-medium text-slate-200">
            Tặng thêm <strong className="text-yellow-500">20% Credits</strong> khi nạp tiền lần đầu trong ngày! Hỗ trợ tối đa chi phí sáng tạo.
          </span>
        </div>

        {/* Sovereignty / Announcement 2 */}
        <div className="flex flex-wrap items-center gap-2 text-right md:justify-end">
          <span className="inline-flex items-center gap-1 rounded-full bg-[#ef4444]/10 border border-[#ef4444]/30 px-2 py-0.5 text-[10px] font-bold text-[#ef4444]">
            <Sparkles className="h-3 w-3 text-[#ef4444]" /> Sáng Tạo Không Giới Hạn
          </span>
          <div className="flex items-center gap-1 text-slate-400 font-semibold">
            <span className="text-slate-600">|</span>
            <span className="text-yellow-500 flex items-center gap-1">
              🇻🇳 Hoàng Sa, Trường Sa là của Việt Nam!
            </span>
          </div>
        </div>
      </div>

      {/* Unlimited Video Length Feature Showcase Banner */}
      <div className="mx-auto max-w-7xl mt-2.5 rounded-xl bg-[#111827] p-3.5 border border-[#1f2937] shadow-inner flex flex-col md:flex-row items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="hidden sm:flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#ef4444]/10 border border-[#ef4444]/25">
            <Award className="h-5 w-5 text-yellow-500 animate-spin-slow" />
          </div>
          <div>
            <h4 className="text-sm font-bold text-white flex items-center gap-1.5">
              <span>Độ Dài Video Không Giới Hạn (Unlimited Render Tech)</span>
              <span className="rounded-md bg-yellow-500/10 border border-yellow-500/40 px-1.5 py-0.2 text-[10px] text-yellow-500 font-semibold">Độc Quyền</span>
            </h4>
            <p className="text-xs text-slate-400 mt-0.5 leading-relaxed">
              Tính năng ghép nối chuỗi chuyển động liên mạch qua các phân đoạn (Temporal Continuity Rendering) giúp xuất video nhảy dài vô hạn, 
              MC thuyết trình dài kỳ, review thời trang hoặc livestream tự động. Không lo lỗi đứt gãy hay giới hạn 20 giây!
            </p>
          </div>
        </div>
        <div className="flex gap-2 shrink-0 w-full sm:w-auto">
          <div className="text-center rounded-lg bg-[#0a0a0a] px-3 py-1.5 border border-[#1f2937] w-full sm:w-auto">
            <span className="text-[9px] uppercase tracking-wider text-[#ef4444] block font-mono font-medium">Xử Lý Chuyển Động</span>
            <span className="text-xs font-bold text-slate-300">100% Đồng Nhất</span>
          </div>
          <div className="text-center rounded-lg bg-[#0a0a0a] px-3 py-1.5 border border-[#1f2937] w-full sm:w-auto">
            <span className="text-[9px] uppercase tracking-wider text-[#ef4444] block font-mono font-medium">Độ Phân Giải</span>
            <span className="text-xs font-bold text-slate-300">Lên tới 4K UltraHD</span>
          </div>
        </div>
      </div>
    </div>
  );
}
