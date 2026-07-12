import React from 'react';
import { Film, Image, Mic2, Users, Wand2, Music, Search, CheckCircle2 } from 'lucide-react';

interface CategoryTabsProps {
  selectedCategory: string;
  onSelectCategory: (category: string) => void;
  searchQuery: string;
  onSearchChange: (query: string) => void;
  showOnlyUnlimited: boolean;
  onToggleUnlimited: () => void;
}

export default function CategoryTabs({
  selectedCategory,
  onSelectCategory,
  searchQuery,
  onSearchChange,
  showOnlyUnlimited,
  onToggleUnlimited
}: CategoryTabsProps) {
  const categories = [
    { id: 'all', label: 'Tất cả', icon: null },
    { id: 'video', label: 'Video Chuyển Động', icon: Film },
    { id: 'image', label: 'Ảnh & Người Mẫu', icon: Image },
    { id: 'audio', label: 'MC & Nhép Miệng', icon: Mic2 },
    { id: 'swap', label: 'Thay Đổi / Swap', icon: Users },
    { id: 'creative', label: 'Làm Nét & Sáng Tạo', icon: Wand2 },
    { id: 'music', label: 'Cover Bài Hát AI', icon: Music }
  ];

  return (
    <div className="mx-auto max-w-7xl px-4 py-6 md:px-8 space-y-4">
      {/* Category Tabs list */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#1f2937] pb-4">
        <div className="flex flex-wrap gap-2">
          {categories.map((cat) => {
            const Icon = cat.icon;
            const isActive = selectedCategory === cat.id;
            return (
              <button
                id={`tab-cat-${cat.id}`}
                key={cat.id}
                onClick={() => onSelectCategory(cat.id)}
                className={`flex items-center gap-1.5 rounded-xl px-4 py-2.5 text-xs md:text-sm font-semibold tracking-wide transition-all ${
                  isActive
                    ? 'bg-[#ef4444] text-white shadow-[0_4px_12px_rgba(239,68,68,0.3)]'
                    : 'bg-[#111827] text-slate-300 border border-[#1f2937] hover:border-[#ef4444]/40 hover:text-white hover:bg-[#1f2937]'
                }`}
              >
                {Icon && <Icon className="h-4 w-4" />}
                <span>{cat.label}</span>
              </button>
            );
          })}
        </div>

        {/* Unlimited Mode Checkbox / Filter */}
        <button
          id="btn-toggle-unlimited-filter"
          onClick={onToggleUnlimited}
          className={`flex items-center gap-2 rounded-xl px-4 py-2 text-xs md:text-sm font-bold border transition-all ${
            showOnlyUnlimited
              ? 'bg-[#111827] text-yellow-400 border-yellow-500/40 shadow-sm'
              : 'bg-[#111827] text-slate-400 border border-[#1f2937] hover:text-slate-200'
          }`}
        >
          <div className={`h-4 w-4 rounded flex items-center justify-center border ${showOnlyUnlimited ? 'border-yellow-400 bg-yellow-400 text-neutral-950' : 'border-slate-700'}`}>
            {showOnlyUnlimited && <CheckCircle2 className="h-3.5 w-3.5 stroke-[3]" />}
          </div>
          <span>Chỉ xem công cụ hỗ trợ Độ dài Vô Hạn ♾️</span>
        </button>
      </div>

      {/* Search Input and status metrics */}
      <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
        <div className="relative w-full md:max-w-md">
          <span className="absolute inset-y-0 left-3 flex items-center text-slate-500">
            <Search className="h-4 w-4" />
          </span>
          <input
            id="search-tools-input"
            type="text"
            placeholder="Tìm kiếm công cụ AI (ví dụ: copy chuyển động, đổi mặt, cover)..."
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            className="w-full rounded-xl border border-[#1f2937] bg-[#111827] py-2.5 pl-10 pr-4 text-xs md:text-sm text-white placeholder-slate-500 focus:border-[#ef4444] focus:outline-none focus:ring-1 focus:ring-[#ef4444]/30"
          />
        </div>

        <div className="flex items-center gap-2 text-xs text-slate-500 font-mono">
          <span>Công Nghệ Đang Hoạt Động: </span>
          <span className="rounded-full bg-green-500/10 border border-green-500/20 px-2 py-0.5 text-green-400 flex items-center gap-1">
            <span className="h-1.5 w-1.5 rounded-full bg-green-500 animate-ping"></span>
            Server AI Live (Latency ~1.2s)
          </span>
        </div>
      </div>
    </div>
  );
}
