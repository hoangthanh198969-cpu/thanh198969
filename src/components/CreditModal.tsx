import React, { useState } from 'react';
import { X, CheckCircle2, ShieldCheck, Zap, AlertCircle, Sparkles, Building, CreditCard, RefreshCw, Landmark, Heart } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface CreditModalProps {
  onClose: () => void;
  onAddCredits: (amount: number, newTier?: 'Free' | 'Pro' | 'Unlimited VIP') => void;
  userCredits: number;
}

const PRICING_PLANS = [
  {
    id: 'plan-starter',
    name: 'Gói Trải Nghiệm Standard',
    price: 50000,
    priceText: '50.000 đ',
    credits: 300, // Includes 20% bonus
    desc: 'Phù hợp thử nghiệm tính năng nhảy múa cơ bản 15-30s.',
    features: [
      '300 Credits khả dụng',
      'Độ phân giải Full HD 1080p',
      'Xử lý tiêu chuẩn (Turbo model)',
      'Hỗ trợ xuất tệp định dạng MP4',
      'Xóa dự án thủ công'
    ],
    badge: 'Cơ bản',
    popular: false,
    color: 'from-[#111827] to-[#111827]'
  },
  {
    id: 'plan-pro',
    name: 'Gói Sáng Tạo Pro',
    price: 190000,
    priceText: '190.000 đ',
    credits: 1300, // Includes 20% bonus + extra
    desc: 'Lựa chọn tốt nhất cho nhà sáng tạo nội dung TikTok/Reels chuyên nghiệp.',
    features: [
      '1,300 Credits khả dụng (Khuyến mãi)',
      'Độ phân giải 2K sắc nét',
      'Xử lý nhanh gấp 2 lần',
      'Thời lượng video tối đa 5 phút',
      'Ưu tiên hàng đợi kết xuất',
      'Bảo vệ dữ liệu không bị xóa sau 3 ngày'
    ],
    badge: 'PHỔ BIẾN 🔥',
    popular: true,
    color: 'from-[#111827] to-[#111827]',
    tier: 'Pro' as const
  },
  {
    id: 'plan-vip',
    name: 'Gói VÔ HẠN VIP Render',
    price: 490000,
    priceText: '490.000 đ',
    credits: 5000, // Includes large credits
    desc: 'Mở khóa Độc Quyền tính năng Tạo Video Độ Dài Vô Hạn không giới hạn.',
    features: [
      '5,000 Credits khả dụng (Độ dài Vô Hạn)',
      'MỞ KHÓA RENDER VÔ HẠN ĐỘ DÀI ♾️',
      'Độ phân giải 4K UltraHD đỉnh cao',
      'Xử lý ưu tiên hàng đầu (Không cần đợi)',
      'Hỗ trợ kỹ thuật Temporal Alignment v8.0',
      'Sở hữu vĩnh viễn kho tệp video',
      'Hỗ trợ Custom Model của riêng bạn'
    ],
    badge: 'VIP KHÔNG GIỚI HẠN 👑',
    popular: false,
    color: 'from-[#111827] to-[#111827]',
    border: 'border-yellow-500/50',
    tier: 'Unlimited VIP' as const
  }
];

export default function CreditModal({
  onClose,
  onAddCredits,
  userCredits
}: CreditModalProps) {
  const [selectedPlan, setSelectedPlan] = useState<typeof PRICING_PLANS[1]>(PRICING_PLANS[1]);
  const [isPaying, setIsPaying] = useState(false);
  const [paymentStep, setPaymentStep] = useState<'plan' | 'qr' | 'success'>('plan');
  const [checkingPayment, setCheckingPayment] = useState(false);
  const [transactionCode, setTransactionCode] = useState('');

  const handleSelectPlan = (plan: typeof PRICING_PLANS[0]) => {
    setSelectedPlan(plan);
    setTransactionCode(`AIDANCE${Math.floor(100000 + Math.random() * 900000)}`);
    setPaymentStep('qr');
  };

  const simulateConfirmPayment = () => {
    setCheckingPayment(true);
    setTimeout(() => {
      setCheckingPayment(false);
      setPaymentStep('success');
      // Add credits and update tier if applicable
      onAddCredits(selectedPlan.credits, selectedPlan.tier);
    }, 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/85 p-4 backdrop-blur-sm">
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 15 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 15 }}
        className="relative w-full max-w-4xl rounded-2xl border border-[#1f2937] bg-[#0a0a0a]/95 text-white shadow-2xl overflow-hidden max-h-[92vh] flex flex-col"
      >
        {/* Header bar */}
        <div className="flex items-center justify-between border-b border-[#1f2937] p-4 md:p-6 bg-[#111827]">
          <div className="flex items-center gap-2">
            <Zap className="h-5 w-5 text-yellow-400" />
            <h3 className="text-base md:text-lg font-bold">Nạp Credits & Mở Khóa VIP Vô Hạn</h3>
            <span className="text-xs bg-[#0a0a0a] text-slate-300 border border-[#1f2937] px-2 py-0.5 rounded font-mono">
              Số dư hiện tại: {userCredits.toLocaleString()} Credits
            </span>
          </div>
          <button
            id="btn-close-credit-modal"
            onClick={onClose}
            className="rounded-lg bg-[#111827] border border-[#1f2937] p-1.5 text-slate-400 hover:bg-[#1f2937] hover:text-white transition-all"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Dynamic Content scroll */}
        <div className="flex-1 overflow-y-auto p-4 md:p-6">
          <AnimatePresence mode="wait">
            
            {/* STEP 1: PLAN SELECTOR */}
            {paymentStep === 'plan' && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="space-y-6"
              >
                <div className="text-center space-y-1">
                  <h4 className="text-lg font-bold text-white tracking-wide">
                    Chọn Gói Tài Nguyên Thích Hợp
                  </h4>
                  <p className="text-xs text-slate-400 max-w-lg mx-auto leading-relaxed">
                    Credits được sử dụng để duy trì sức mạnh tính toán GPU kết xuất video AI chất lượng cao. Gói VIP mở rộng khả năng ghép nối không giới hạn độ dài video.
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-5 pt-2">
                  {PRICING_PLANS.map((plan) => (
                    <div
                      id={`pricing-plan-${plan.id}`}
                      key={plan.id}
                      className={`relative rounded-2xl border p-5 flex flex-col justify-between bg-gradient-to-b ${plan.color} ${
                        plan.popular ? 'border-[#ef4444] shadow-[0_0_20px_rgba(239,68,68,0.15)] scale-[1.02]' : 'border-[#1f2937]'
                      } ${plan.border || ''}`}
                    >
                      {/* Popular / VIP badge */}
                      <span className="absolute -top-3 left-4 rounded-full bg-[#ef4444] px-3 py-0.5 text-[10px] font-bold uppercase text-white tracking-wider border border-[#ef4444]">
                        {plan.badge}
                      </span>

                      <div>
                        {/* Title and cost */}
                        <div className="mt-2 space-y-1">
                          <h5 className="text-sm font-bold text-white tracking-wide">{plan.name}</h5>
                          <div className="flex items-baseline gap-1 pt-1.5">
                            <span className="text-2xl font-extrabold text-white">{plan.priceText}</span>
                            <span className="text-[10px] text-slate-500">/ một lần</span>
                          </div>
                          <p className="text-xs text-slate-300 font-mono pt-1">
                            Nhận ngay <strong className="text-yellow-400 text-sm font-semibold">+{plan.credits.toLocaleString()}</strong> Credits
                          </p>
                        </div>

                        <p className="text-[11px] text-slate-400 mt-2 leading-snug">
                          {plan.desc}
                        </p>

                        {/* Features */}
                        <ul className="mt-4 space-y-2 border-t border-[#1f2937]/60 pt-3">
                          {plan.features.map((feature, idx) => (
                            <li key={idx} className="flex items-start gap-1.5 text-[11px] text-slate-300">
                              <CheckCircle2 className="h-3.5 w-3.5 text-slate-400 shrink-0 mt-0.5" />
                              <span>{feature}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <button
                        id={`btn-select-plan-${plan.id}`}
                        onClick={() => handleSelectPlan(plan)}
                        className={`w-full rounded-xl py-2.5 mt-5 text-xs font-bold tracking-wide transition-all ${
                          plan.popular
                            ? 'bg-[#ef4444] text-white shadow-lg hover:bg-[#dc2626]'
                            : 'bg-[#111827] text-slate-300 border border-[#1f2937] hover:bg-[#1f2937]'
                        }`}
                      >
                        Chọn Gói Này
                      </button>
                    </div>
                  ))}
                </div>

                {/* Refund Policy notification */}
                <div className="rounded-xl bg-[#111827] p-3.5 border border-[#1f2937] text-[10px] text-slate-400 leading-snug flex gap-2">
                  <ShieldCheck className="h-5 w-5 text-[#ef4444] shrink-0" />
                  <div>
                    <strong>Chính Sách Hoàn Tiền 100% Bảo Vệ Khách Hàng:</strong>
                    Nếu kết quả video của bạn phát sinh lỗi hệ thống hoặc không đúng cam kết, credits sẽ được hoàn trả lập tức vào tài khoản. Liên hệ hỗ trợ kỹ thuật MC AI 24/7.
                  </div>
                </div>
              </motion.div>
            )}

            {/* STEP 2: PAYMENT OVER QR CODE */}
            {paymentStep === 'qr' && (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center"
              >
                <div className="flex flex-col items-center justify-center p-4 bg-white rounded-2xl border border-gray-200 max-w-sm mx-auto shadow-[0_0_25px_rgba(255,255,255,0.05)]">
                  {/* Dynamic VietQR code mockup based on plan and user */}
                  <div className="relative border border-gray-100 p-2 rounded-xl bg-gray-50 flex flex-col items-center">
                    <img
                      src={`https://img.vietqr.io/image/MB-0974388491-compact2.png?amount=${selectedPlan.price}&addInfo=${transactionCode}&accountName=HOANG%20VAN%20THANH`}
                      alt="Payment QR Code"
                      className="h-56 w-56 object-contain"
                    />
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-white p-1 rounded border border-gray-200 shadow-md">
                      <Zap className="h-6 w-6 text-[#ef4444] fill-[#ef4444]/10 animate-bounce" />
                    </div>
                  </div>
                  <span className="text-[10px] text-gray-500 mt-2 text-center leading-snug font-mono">
                    MB • NGÂN HÀNG QUÂN ĐỘI (MBBANK) <br />
                    Tài khoản: <strong>0974388491</strong> <br />
                    Tên: <strong>HOANG VAN THANH</strong>
                  </span>
                </div>

                {/* Billing invoice info & Confirm payment action */}
                <div className="space-y-4">
                  <button
                    id="btn-back-to-plans"
                    onClick={() => setPaymentStep('plan')}
                    className="text-xs text-slate-400 hover:text-slate-200 flex items-center gap-1"
                  >
                    ← Chọn gói khác
                  </button>

                  <div className="space-y-1.5">
                    <h4 className="text-base font-bold text-white">Thông Tin Thanh Toán Bản Kê:</h4>
                    <p className="text-xs text-slate-400">
                      Vui lòng sử dụng ứng dụng ngân hàng MBBank, Techcombank, MoMo hoặc ZaloPay để quét mã QR và chuyển khoản chính xác số tiền bên dưới.
                    </p>
                  </div>

                  <div className="rounded-xl bg-[#111827] p-4 border border-[#1f2937] space-y-2.5 text-xs font-mono text-slate-300">
                    <div className="flex justify-between border-b border-[#1f2937] pb-1.5">
                      <span>Dự Án Đăng Ký:</span>
                      <strong className="text-white font-sans">{selectedPlan.name}</strong>
                    </div>
                    <div className="flex justify-between border-b border-[#1f2937] pb-1.5">
                      <span>Số Credits Nhận Được:</span>
                      <strong className="text-yellow-400 font-bold">+{selectedPlan.credits.toLocaleString()} Credits</strong>
                    </div>
                    <div className="flex justify-between border-b border-[#1f2937] pb-1.5">
                      <span>Mã Giao Dịch Nội Dung:</span>
                      <strong className="text-[#ef4444] select-all font-bold">{transactionCode}</strong>
                    </div>
                    <div className="flex justify-between text-sm font-bold pt-1.5 text-white">
                      <span>Số tiền chuyển khoản:</span>
                      <span className="text-xl text-yellow-400 font-sans">{selectedPlan.priceText}</span>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <button
                      id="btn-confirm-simulated-payment"
                      onClick={simulateConfirmPayment}
                      disabled={checkingPayment}
                      className="w-full flex items-center justify-center gap-2 rounded-xl bg-[#ef4444] py-3 text-sm font-bold text-white shadow-md hover:bg-[#dc2626] transition-all"
                    >
                      {checkingPayment ? (
                        <>
                          <RefreshCw className="h-4 w-4 animate-spin text-white" />
                          <span>Đang kiểm tra kết nối giao dịch...</span>
                        </>
                      ) : (
                        <>
                          <CheckCircle2 className="h-4 w-4" />
                          <span>Xác nhận Đã Chuyển Khoản Thành Công</span>
                        </>
                      )}
                    </button>
                    
                    <p className="text-[10px] text-slate-500 text-center flex items-center justify-center gap-1">
                      <RefreshCw className="h-3 w-3 animate-spin text-[#ef4444]" />
                      Giao dịch được kiểm tra tự động liên tục mỗi 3s.
                    </p>
                  </div>
                </div>
              </motion.div>
            )}

            {/* STEP 3: SUCCESS FEEDBACK */}
            {paymentStep === 'success' && (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                className="text-center py-8 space-y-6 max-w-md mx-auto"
              >
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-green-500/10 text-green-400 border border-green-500/20 shadow-[0_0_15px_rgba(34,197,94,0.2)]">
                  <ShieldCheck className="h-10 w-10 animate-bounce" />
                </div>

                <div className="space-y-2">
                  <h4 className="text-lg font-bold text-white">Thanh Toán Thành Công! 🎉</h4>
                  <p className="text-xs text-slate-400">
                    Hệ thống đã nhận đủ <strong className="text-yellow-400 font-semibold">{selectedPlan.priceText}</strong> từ giao dịch của bạn.
                  </p>
                  <p className="text-sm font-mono font-bold text-green-400">
                    Đã cộng thêm +{selectedPlan.credits.toLocaleString()} Credits và nâng cấp tài khoản!
                  </p>
                </div>

                <div className="rounded-xl bg-[#111827] p-3 text-xs text-slate-400 leading-snug border border-[#1f2937]">
                  Mở khóa VIP {selectedPlan.tier === 'Unlimited VIP' ? 'Không Giới Hạn' : 'Pro'} thành công! Hãy vào trang chủ chọn công cụ <strong>Độ Dài Vô Hạn</strong> và xuất bản video của bạn ngay bây giờ.
                </div>

                <button
                  id="btn-close-payment-success"
                  onClick={onClose}
                  className="w-full rounded-xl bg-[#ef4444] py-2.5 text-xs font-bold text-white shadow hover:bg-[#dc2626] transition-all"
                >
                  Bắt Đầu Sáng Tạo Thôi!
                </button>
                
                <div className="text-[10px] text-slate-500 flex items-center justify-center gap-1 font-sans">
                  <span>Cảm ơn bạn đã tin dùng dịch vụ Thanh Studio</span>
                  <Heart className="h-3 w-3 text-red-500 fill-red-500" />
                </div>
              </motion.div>
            )}

          </AnimatePresence>
        </div>
      </motion.div>
    </div>
  );
}
