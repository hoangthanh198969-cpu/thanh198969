import React from 'react';
import { AITool } from '../types';
import ToolCard from './ToolCard';
import { HelpCircle, AlertCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface ToolGridProps {
  tools: AITool[];
  onGenerateClick: (tool: AITool) => void;
}

export default function ToolGrid({ tools, onGenerateClick }: ToolGridProps) {
  if (tools.length === 0) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-16 text-center">
        <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-[#111827] text-slate-400 border border-[#1f2937]">
          <AlertCircle className="h-8 w-8" />
        </div>
        <h3 className="text-lg font-bold text-white">Không tìm thấy công cụ phù hợp</h3>
        <p className="mx-auto mt-2 max-w-md text-sm text-slate-400">
          Hãy thử đổi từ khóa tìm kiếm hoặc bấm nút "Tất cả" để xem toàn bộ 40+ công cụ AI nhảy múa độc quyền.
        </p>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 pb-16 md:px-8">
      <motion.div
        layout
        className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
      >
        <AnimatePresence mode="popLayout">
          {tools.map((tool) => (
            <motion.div
              key={tool.id}
              layout
              className="h-full flex flex-col"
            >
              <ToolCard
                tool={tool}
                onGenerateClick={onGenerateClick}
              />
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
