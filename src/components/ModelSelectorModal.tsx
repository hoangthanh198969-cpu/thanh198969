import React from 'react';
import { X, Layers, Sparkles, Check, ChevronRight, Cpu } from 'lucide-react';
import { MODEL_LIST } from '../data/toolsData';
import { motion } from 'motion/react';

interface ModelSelectorModalProps {
  selectedModel: string;
  onSelectModel: (id: string) => void;
  onClose: () => void;
}

export default function ModelSelectorModal({
  selectedModel,
  onSelectModel,
  onClose
}: ModelSelectorModalProps) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.95 }}
        className="relative w-full max-w-xl rounded-2xl border border-[#1f2937] bg-[#0a0a0a]/95 text-white shadow-2xl p-5 md:p-6 space-y-5"
      >
        <div className="flex items-center justify-between border-b border-[#1f2937] pb-3">
          <div className="flex items-center gap-2">
            <Layers className="h-5 w-5 text-[#ef4444]" />
            <h3 className="text-base md:text-lg font-bold">Lựa Chọn Model Động Cơ AI</h3>
          </div>
          <button
            id="btn-close-models-modal"
            onClick={onClose}
            className="rounded-lg bg-[#111827] border border-[#1f2937] p-1 text-slate-400 hover:bg-[#1f2937] hover:text-white transition-all"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="space-y-1">
          <p className="text-xs text-slate-400 leading-relaxed">
            AI Dancing tích hợp many cụm mô hình nơ-ron sâu chuyên biệt cho từng tác vụ nhảy múa, hoán đổi khuôn mặt và tổng hợp âm thanh. Hãy chọn model phù hợp nhất với dự án của bạn:
          </p>
        </div>

        {/* Model grid list */}
        <div className="space-y-3">
          {MODEL_LIST.map((model) => {
            const isSelected = selectedModel === model.id;
            return (
              <div
                id={`model-option-${model.id}`}
                key={model.id}
                onClick={() => onSelectModel(model.id)}
                className={`relative flex items-start gap-3 rounded-xl p-3.5 cursor-pointer border transition-all ${
                  isSelected
                    ? 'border-[#ef4444] bg-[#ef4444]/10'
                    : 'border-[#1f2937] bg-[#111827]/30 hover:bg-[#111827]/60 hover:border-[#ef4444]/40'
                }`}
              >
                {/* Left check circle or cpu */}
                <div className="shrink-0 mt-0.5">
                  {isSelected ? (
                    <div className="rounded-full bg-[#ef4444] p-1 text-white">
                      <Check className="h-4.5 w-4.5" />
                    </div>
                  ) : (
                    <div className="rounded-full bg-[#111827] p-1.5 border border-[#1f2937] text-slate-400">
                      <Cpu className="h-4.5 w-4.5" />
                    </div>
                  )}
                </div>

                {/* Name & details */}
                <div className="flex-1 space-y-1 overflow-hidden">
                  <h4 className="text-sm font-bold text-white tracking-wide flex items-center gap-2">
                    <span>{model.name}</span>
                    {isSelected && (
                      <span className="rounded bg-green-500/10 border border-green-500/20 px-1.5 py-0.2 text-[8px] text-green-400 font-bold font-mono">
                        Đang chọn
                      </span>
                    )}
                  </h4>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    {model.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Action button */}
        <button
          id="btn-confirm-model-selection"
          onClick={onClose}
          className="w-full rounded-xl bg-[#ef4444] py-2.5 text-xs font-bold text-white shadow hover:bg-[#dc2626] transition-all mt-2"
        >
          Xác Nhận Sử Dụng Model Này
        </button>
      </motion.div>
    </div>
  );
}
