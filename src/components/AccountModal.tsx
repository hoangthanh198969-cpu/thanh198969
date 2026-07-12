import React, { useState } from 'react';
import { UserProfile } from '../types';
import { X, User, Coins, Award, Link, Copy, Check, CheckCircle2, ShieldCheck, Heart, Sparkles, AlertCircle } from 'lucide-react';
import { motion } from 'motion/react';

interface AccountModalProps {
  user: UserProfile;
  onClose: () => void;
  onUpgradeTier: (tier: 'Free' | 'Pro' | 'Unlimited VIP') => void;
}

export default function AccountModal({
  user,
  onClose,
  onUpgradeTier
}: AccountModalProps) {
  const [copied, setCopied] = useState(false);
  const referralLink = `https://aidance.co/ref?id=${user.email.split('@')[0]}`;

  const copyReferralLink = () => {
    navigator.clipboard.writeText(referralLink);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/80 p-4 backdrop-blur-sm">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.95 }}
        className="relative w-full max-w-2xl rounded-2xl border border-[#1f2937] bg-[#0a0a0a]/95 text-white shadow-2xl overflow-hidden max-h-[92vh] flex flex-col"
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#1f2937] p-4 md:p-6 bg-[#111827]">
          <div className="flex items-center gap-2">
            <User className="h-5 w-5 text-[#ef4444]" />
            <h3 className="text-base md:text-lg font-bold">Bảng Điều Khiển Thành Viên</h3>
          </div>
          <button
            id="btn-close-account"
            onClick={onClose}
            className="rounded-lg bg-[#111827] border border-[#1f2937] p-1.5 text-slate-400 hover:bg-[#1f2937] hover:text-white transition-all"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Scrollable area */}
        <div className="flex-1 overflow-y-auto p-4 md:p-6 space-y-6">
          
          {/* USER INFO PROFILE CARD */}
          <div className="rounded-2xl bg-[#111827] p-5 border border-[#1f2937] grid grid-cols-1 md:grid-cols-3 gap-4 items-center">
            <div className="flex flex-col items-center text-center space-y-2 md:border-r md:border-[#1f2937] pr-4">
              <div className="relative flex h-16 w-16 items-center justify-center rounded-full bg-[#ef4444] p-0.5 shadow-lg">
                <div className="flex h-full w-full items-center justify-center rounded-full bg-[#0a0a0a]">
                  <User className="h-8 w-8 text-[#ef4444]" />
                </div>
                <span className="absolute bottom-0 right-0 h-4 w-4 rounded-full bg-green-500 border-2 border-[#0a0a0a]"></span>
              </div>
              <div>
                <p className="text-xs text-slate-400 font-mono truncate max-w-[160px]">{user.email}</p>
                <span className="inline-flex items-center gap-1 mt-1 rounded bg-[#111827] border border-yellow-500/30 px-2 py-0.5 text-[10px] font-bold text-yellow-400">
                  <ShieldCheck className="h-3 w-3" /> {user.tier}
                </span>
              </div>
            </div>

            {/* Metrics */}
            <div className="col-span-2 grid grid-cols-2 gap-4 text-center md:pl-4">
              <div className="rounded-xl bg-[#0a0a0a]/50 p-3 border border-[#1f2937]">
                <span className="text-[10px] text-slate-500 uppercase tracking-widest block font-mono">Tài Khoản Hiện Có:</span>
                <span className="text-xl font-black text-yellow-400 mt-1 block font-mono">
                  {user.credits.toLocaleString()} <span className="text-xs text-slate-400">Credits</span>
                </span>
              </div>
              <div className="rounded-xl bg-[#0a0a0a]/50 p-3 border border-[#1f2937]">
                <span className="text-[10px] text-slate-500 uppercase tracking-widest block font-mono">Giờ Đã Kết Xuất:</span>
                <span className="text-xl font-black text-slate-200 mt-1 block font-mono">
                  {user.renderedHours.toFixed(1)} <span className="text-xs text-slate-400">Giờ</span>
                </span>
              </div>
            </div>
          </div>

          {/* AFFILIATE KIẾM TIỀN SÁNG TẠO PRO */}
          <div className="space-y-3.5 rounded-2xl bg-[#111827] p-5 border border-[#1f2937] shadow-md">
            <h4 className="text-sm font-bold text-red-400 flex items-center gap-2">
              <Coins className="h-5 w-5 text-red-400 animate-pulse" />
              <span>Chương Trình Kiếm Tiền Cộng Tác Viên (Affiliate Pro)</span>
            </h4>
            
            <p className="text-xs text-slate-400 leading-relaxed">
              Bạn thích tạo video nhảy múa AI? Hãy chia sẻ video của mình lên TikTok, Reels, Shorts kèm link giới thiệu bên dưới. 
              Nhận ngay <strong className="text-yellow-400">30% lượng Credits nạp của người dùng</strong> được bạn giới thiệu, được cộng dồn vĩnh viễn không giới hạn!
            </p>

            {/* Referral link container */}
            <div className="space-y-1.5">
              <span className="text-[10px] text-slate-400 uppercase tracking-widest block font-bold">Đường Link Tiếp Thị Liên Kết Của Bạn:</span>
              <div className="flex gap-2 items-center bg-[#0a0a0a] p-2.5 rounded-xl border border-[#1f2937]">
                <Link className="h-4 w-4 text-slate-400 shrink-0" />
                <span className="text-xs text-slate-300 font-mono truncate flex-1 select-all">{referralLink}</span>
                <button
                  id="btn-copy-referral-link"
                  onClick={copyReferralLink}
                  className="rounded-lg bg-[#111827] p-2 text-slate-300 border border-[#1f2937] hover:text-white hover:bg-[#1f2937] transition-all shrink-0"
                >
                  {copied ? <Check className="h-4 w-4 text-green-400" /> : <Copy className="h-4 w-4" />}
                </button>
              </div>
            </div>

            {/* Referral stats */}
            <div className="grid grid-cols-3 gap-2 text-center pt-2 border-t border-[#1f2937]">
              <div className="p-2">
                <span className="text-[9px] text-slate-500 block font-mono">LƯỢT CLICK LINK:</span>
                <strong className="text-sm text-white">142</strong>
              </div>
              <div className="p-2">
                <span className="text-[9px] text-slate-500 block font-mono">THÀNH VIÊN ĐÃ ĐK:</span>
                <strong className="text-sm text-white">12 người</strong>
              </div>
              <div className="p-2">
                <span className="text-[9px] text-slate-500 block font-mono">CREDITS KIẾM ĐƯỢC:</span>
                <strong className="text-sm text-yellow-400 font-mono">+1,200</strong>
              </div>
            </div>
          </div>

          {/* CHOOSE PLANS DETAILS */}
          <div className="space-y-3">
            <h4 className="text-sm font-bold text-white flex items-center gap-2">
              <Award className="h-5 w-5 text-[#ef4444]" />
              <span>Mở khóa các cấp độ tài khoản VIP</span>
            </h4>
            
            <div className="space-y-2.5">
              {[
                { name: 'Cấp Độ Thành Viên Free', text: 'Giới hạn video 20s, độ phân giải 720p, hàng chờ lâu.', active: user.tier === 'Free' },
                { name: 'Cấp Độ Thành Viên Pro', text: 'Tối đa video 5 phút, độ phân giải 2K, xử lý nhanh gấp 2, hỗ trợ ưu tiên.', active: user.tier === 'Pro' },
                { name: 'Cấp Độ Thành Viên VIP Vô Hạn 👑', text: 'Tối đa video không giới hạn thời gian (Unlimited Render), độ phân giải 4K UltraHD, hỗ trợ thuật toán Temporal Continuity v8.0.', active: user.tier === 'Unlimited VIP' }
              ].map((tier, idx) => (
                <div
                  key={idx}
                  className={`flex items-center justify-between rounded-xl p-3 border text-xs ${
                    tier.active
                      ? 'border-[#ef4444] bg-[#ef4444]/10'
                      : 'border-[#1f2937] bg-[#111827]/30'
                  }`}
                >
                  <div>
                    <strong className="text-white block font-sans">{tier.name}</strong>
                    <span className="text-[11px] text-slate-400 leading-snug mt-0.5 block">{tier.text}</span>
                  </div>
                  {tier.active ? (
                    <span className="rounded-full bg-green-500/10 px-2.5 py-1 text-[10px] font-bold text-green-400 border border-green-500/20 uppercase">
                      Đang Kích Hoạt
                    </span>
                  ) : (
                    <span className="text-[10px] text-slate-600 font-bold">
                      Hỗ trợ khi nâng cấp
                    </span>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Footer details */}
          <div className="text-center text-[10px] text-slate-500 leading-relaxed border-t border-[#1f2937] pt-4 flex flex-col items-center justify-center gap-1">
            <span className="flex items-center gap-1">
              Ứng dụng Thanh Studio được phát triển và vận hành bởi đội ngũ Kỹ sư Việt Nam
              <Heart className="h-3 w-3 text-red-500 fill-red-500" />
            </span>
            <span>Phiên bản v8.0 Pro • Bản quyền 2026.</span>
          </div>

        </div>
      </motion.div>
    </div>
  );
}
