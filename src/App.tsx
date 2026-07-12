import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Banner from './components/Banner';
import CategoryTabs from './components/CategoryTabs';
import ToolGrid from './components/ToolGrid';
import GenerateModal from './components/GenerateModal';
import HistoryPanel from './components/HistoryPanel';
import CreditModal from './components/CreditModal';
import ModelSelectorModal from './components/ModelSelectorModal';
import AccountModal from './components/AccountModal';
import { AI_TOOLS } from './data/toolsData';
import { AITool, GenerationTask, UserProfile } from './types';
import { Sparkles, Heart, Film, ArrowRight, ShieldCheck, Flame, Cpu } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const INITIAL_TASKS: GenerationTask[] = [
  {
    id: 'task-1',
    toolId: 'motion-bg-v8',
    toolTitle: 'AI Copy Chuyển Động Dùng Nền Ảnh v8.0',
    status: 'completed',
    progress: 100,
    duration: 3600, // Unlimited duration representative
    isUnlimited: true,
    resolution: '1080p',
    createdAt: '11/07/2026 14:32',
    currentStep: 'Hoàn tất kết xuất tệp tin MP4',
    timeRemaining: 0,
    sourceImageName: 'Kpop_Idol_Model_Female.png',
    sourceImageThumb: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&auto=format&fit=crop&q=80',
    sourceVideoName: 'TikTok_Hiphop_Dance_Skeleton_Reference.mp4',
    aspectRatio: '16:9'
  },
  {
    id: 'task-2',
    toolId: 'outfit-swap-video-v2',
    toolTitle: 'AI Thay Đổi Trang Phục Cho Video v2.0',
    status: 'completed',
    progress: 100,
    duration: 20,
    isUnlimited: false,
    resolution: '2k',
    createdAt: '10/07/2026 21:10',
    currentStep: 'Hoàn tất kết xuất tệp tin MP4',
    timeRemaining: 0,
    sourceImageName: 'Streetwear_Model_Chic.png',
    sourceImageThumb: 'https://images.unsplash.com/photo-1509631179647-0177331693ae?w=400&auto=format&fit=crop&q=80',
    sourceVideoName: 'Catwalk_Model_Runway_Gait.mp4',
    aspectRatio: '16:9'
  }
];

export default function App() {
  // User Profile state
  const [user, setUser] = useState<UserProfile>({
    email: 'hoangthanh198969@gmail.com',
    credits: 98000, // 98k credits matching the screenshot
    tier: 'Unlimited VIP', // To showcase Unlimited duration from start!
    renderedHours: 12.4,
    activeRenders: 0
  });

  // Tools list & filtering
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [showOnlyUnlimited, setShowOnlyUnlimited] = useState<boolean>(false);

  // Render tasks state
  const [tasks, setTasks] = useState<GenerationTask[]>(INITIAL_TASKS);

  // Modal display toggles
  const [historyOpen, setHistoryOpen] = useState<boolean>(false);
  const [topupOpen, setTopupOpen] = useState<boolean>(false);
  const [modelsOpen, setModelsOpen] = useState<boolean>(false);
  const [accountOpen, setAccountOpen] = useState<boolean>(false);
  const [activeToolForGenerate, setActiveToolForGenerate] = useState<AITool | null>(null);

  // Active AI Model
  const [selectedModel, setSelectedModel] = useState<string>('model-dance-v8');

  // Web smooth performance optimization state
  const [smoothMode, setSmoothMode] = useState<boolean>(() => {
    try {
      return localStorage.getItem('smoothMode') === 'true';
    } catch {
      return false;
    }
  });

  const toggleSmoothMode = () => {
    const nextValue = !smoothMode;
    setSmoothMode(nextValue);
    try {
      localStorage.setItem('smoothMode', String(nextValue));
    } catch (e) {
      console.warn(e);
    }
  };

  // Filter tools based on category, search string, and unlimited checkbox
  const filteredTools = AI_TOOLS.filter((tool) => {
    const matchesCategory = selectedCategory === 'all' || tool.category === selectedCategory;
    const matchesSearch =
      tool.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      tool.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesUnlimited = !showOnlyUnlimited || tool.isUnlimited;

    return matchesCategory && matchesSearch && matchesUnlimited;
  });

  // Handle Starting a new video render task
  const handleStartGeneration = (params: Partial<GenerationTask>) => {
    if (!params.toolId) return;

    // Deduct credits based on setup
    let cost = 15;
    if (params.duration === 15) cost = 10;
    else if (params.duration === 20) cost = 15;
    else if (params.duration === 30) cost = 25;
    else if (params.duration === 60) cost = 50;
    else if (params.duration === 300) cost = 200;
    else if (params.duration === 3600) cost = 500; // Unlimited

    if (params.resolution === '4k') cost *= 2;

    setUser((prev) => ({
      ...prev,
      credits: Math.max(0, prev.credits - cost)
    }));

    // Create the task item
    const newTask: GenerationTask = {
      id: `task-${Date.now()}`,
      toolId: params.toolId,
      toolTitle: params.toolTitle || 'Công cụ nhảy múa AI',
      status: 'processing',
      progress: 0,
      duration: params.duration || 20,
      isUnlimited: params.isUnlimited || false,
      resolution: params.resolution || '1080p',
      createdAt: new Date().toLocaleString('vi-VN', {
        day: '2-digit',
        month: '2-digit',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
      }),
      currentStep: 'Khởi tạo kênh dẫn truyền Tensor...',
      timeRemaining: 3, // Exactly 3 seconds
      sourceImageName: params.sourceImageName || 'Ảnh_Mặc_Định.png',
      sourceImageThumb: params.sourceImageThumb,
      sourceVideoName: params.sourceVideoName || '',
      sourceVideoUrl: params.sourceVideoUrl,
      audioName: params.audioName || '',
      aspectRatio: '16:9'
    };

    setTasks((prev) => [newTask, ...prev]);
    setActiveToolForGenerate(null); // Close generator modal
    setHistoryOpen(true); // Automatically slide in the history panel!
  };

  // Delete a project from history
  const handleDeleteTask = (id: string) => {
    setTasks((prev) => prev.filter((t) => t.id !== id));
  };

  // Add credits from top-up modal simulation
  const handleAddCredits = (amount: number, newTier?: 'Free' | 'Pro' | 'Unlimited VIP') => {
    setUser((prev) => ({
      ...prev,
      credits: prev.credits + amount,
      tier: newTier || prev.tier
    }));
  };

  // Active Tasks Processing Loop
  useEffect(() => {
    const interval = setInterval(() => {
      setTasks((prevTasks) => {
        const hasProcessing = prevTasks.some((t) => t.status === 'processing');
        if (!hasProcessing) return prevTasks;

        return prevTasks.map((task) => {
          if (task.status !== 'processing') return task;

          // Process exactly in 3 seconds (3 ticks of 1000ms, each adding 34% progress)
          const increment = 34;
          const nextProgress = Math.min(100, task.progress + increment);
          
          let nextStep = task.currentStep;
          if (nextProgress < 35) {
            nextStep = 'Khởi tạo kênh dẫn truyền Tensor & Đồng bộ âm thanh...';
          } else if (nextProgress < 70) {
            nextStep = 'Đang ghép mặt & Trích xuất biểu cảm ca sĩ...';
          } else if (nextProgress < 100) {
            nextStep = 'Đồng bộ hóa nhép miệng khớp nhạc & Khử nhiễu AI...';
          } else {
            nextStep = 'Hoàn tất kết xuất tệp tin MP4';
          }

          const nextTimeRemaining = Math.max(0, task.timeRemaining - 1);

          if (nextProgress === 100) {
            // Add render duration to statistics
            setUser((prev) => ({
              ...prev,
              renderedHours: prev.renderedHours + (task.isUnlimited ? 0.5 : 0.01)
            }));

            return {
              ...task,
              progress: 100,
              status: 'completed',
              currentStep: 'Hoàn tất kết xuất tệp tin MP4',
              timeRemaining: 0
            };
          }

          return {
            ...task,
            progress: nextProgress,
            currentStep: nextStep,
            timeRemaining: nextTimeRemaining
          };
        });
      });
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  const pendingTasksCount = tasks.filter((t) => t.status === 'processing').length;

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-[#e2e8f0] flex flex-col font-sans selection:bg-[#ef4444]/30">
      
      {/* 1. TOP HEADER & NAVIGATION */}
      <Header
        user={user}
        activeTab={selectedCategory}
        onOpenHistory={() => setHistoryOpen(true)}
        onOpenTopup={() => setTopupOpen(true)}
        onOpenModels={() => setModelsOpen(true)}
        onOpenAccount={() => setAccountOpen(true)}
        pendingTasksCount={pendingTasksCount}
        smoothMode={smoothMode}
        onToggleSmoothMode={toggleSmoothMode}
      />

      {/* 2. PROMOTIONAL & SOVEREIGNTY BANNER */}
      <Banner />

      {/* 3. HERO CALL-TO-ACTION SHOWCASE */}
      <div className="mx-auto max-w-7xl px-4 pt-10 pb-4 md:px-8 text-center space-y-4">
        <div className="inline-flex items-center gap-1.5 rounded-full bg-[#ef4444]/10 px-3 py-1 text-xs font-semibold text-[#ef4444] border border-[#ef4444]/20">
          <Sparkles className="h-4.5 w-4.5 text-[#ef4444] animate-pulse" />
          <span>Vận Hành Trực Tiếp Hệ Thống Render Bản Vẽ Động</span>
        </div>
        
        <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight text-[#f8fafc]">
          Nền Tảng Tạo Video Nhảy Múa AI <br />
          <span className="bg-gradient-to-r from-white via-slate-100 to-[#ef4444] bg-clip-text text-transparent">
            Độ Dài Không Giới Hạn ♾️
          </span>
        </h1>
        
        <p className="text-sm md:text-base text-slate-400 max-w-2xl mx-auto leading-relaxed">
          Tải ảnh nhân vật, chọn bài hát hoặc video vũ đạo yêu thích. 
          Công nghệ Temporal Consistency v8.0 sẽ xử lý liền mạch từng khung hình, 
          cho phép kết xuất video dài vô tận mà không lo đứt gãy hay giật lag.
        </p>

        {/* Feature quick lists */}
        <div className="flex flex-wrap items-center justify-center gap-3 text-xs text-slate-400 pt-2">
          <span className="flex items-center gap-1.5 rounded-lg bg-[#111827]/60 p-2 border border-[#1f2937]">
            <ShieldCheck className="h-4 w-4 text-[#ef4444]" />
            Nhận dạng phom chuẩn dáng người
          </span>
          <span className="flex items-center gap-1.5 rounded-lg bg-[#111827]/60 p-2 border border-[#1f2937]">
            <ShieldCheck className="h-4 w-4 text-[#ef4444]" />
            Vượt qua giới hạn 20 giây tối đa
          </span>
          <span className="flex items-center gap-1.5 rounded-lg bg-[#111827]/60 p-2 border border-[#1f2937]">
            <ShieldCheck className="h-4 w-4 text-[#ef4444]" />
            Tăng chất lượng lên 4K sắc nét
          </span>
        </div>
      </div>

      {/* 4. FILTER TAB CONTROLS & SEARCH */}
      <CategoryTabs
        selectedCategory={selectedCategory}
        onSelectCategory={setSelectedCategory}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        showOnlyUnlimited={showOnlyUnlimited}
        onToggleUnlimited={() => setShowOnlyUnlimited(!showOnlyUnlimited)}
      />

      {/* 5. PRIMARY WORKSTATION CARDS GRID */}
      <main className="flex-grow">
        <ToolGrid
          tools={filteredTools}
          onGenerateClick={(tool) => setActiveToolForGenerate(tool)}
        />
      </main>

      {/* 6. STATIC BEAUTIFUL FOOTER */}
      <footer className="bg-[#0a0a0a] border-t border-[#1f2937] py-8 px-4 text-center text-xs text-slate-500 space-y-3">
        <div className="flex flex-wrap items-center justify-center gap-4 text-slate-400">
          <button id="foot-models-link" onClick={() => setModelsOpen(true)} className="hover:text-white transition-colors">Chọn Model AI</button>
          <span>•</span>
          <button id="foot-topup-link" onClick={() => setTopupOpen(true)} className="hover:text-white transition-colors">Nạp Credits</button>
          <span>•</span>
          <button id="foot-history-link" onClick={() => setHistoryOpen(true)} className="hover:text-white transition-colors">Lịch sử kết xuất</button>
          <span>•</span>
          <button id="foot-account-link" onClick={() => setAccountOpen(true)} className="hover:text-white transition-colors">CTV Kiếm Tiền</button>
        </div>
        <p className="max-w-md mx-auto leading-relaxed text-[11px]">
          Mã hóa đám mây được bảo vệ bởi công nghệ Thanh Studio Việt Nam. 
          Hoàng Sa, Trường Sa là của Việt Nam 🇻🇳
        </p>
        <p className="text-[10px] text-slate-600">
          Phiên bản v8.0 Pro. Copyright © 2026 Thanh Studio. All rights reserved.
        </p>
      </footer>

      {/* 7. ALL CONTROL MODALS PANELS */}
      <AnimatePresence>
        {/* Dynamic Tool Config terminal (GenerateModal) */}
        {activeToolForGenerate && (
          <GenerateModal
            tool={activeToolForGenerate}
            onClose={() => setActiveToolForGenerate(null)}
            onStartGeneration={handleStartGeneration}
            userCredits={user.credits}
          />
        )}

        {/* History Archive Drawer */}
        {historyOpen && (
          <HistoryPanel
            tasks={tasks}
            onClose={() => setHistoryOpen(false)}
            onDeleteTask={handleDeleteTask}
            smoothMode={smoothMode}
          />
        )}

        {/* Credits Top-up portal */}
        {topupOpen && (
          <CreditModal
            onClose={() => setTopupOpen(false)}
            onAddCredits={handleAddCredits}
            userCredits={user.credits}
          />
        )}

        {/* Models Select list */}
        {modelsOpen && (
          <ModelSelectorModal
            selectedModel={selectedModel}
            onSelectModel={setSelectedModel}
            onClose={() => setModelsOpen(false)}
          />
        )}

        {/* Account CTV Profile */}
        {accountOpen && (
          <AccountModal
            user={user}
            onClose={() => setAccountOpen(false)}
            onUpgradeTier={(tier) => setUser((prev) => ({ ...prev, tier }))}
          />
        )}
      </AnimatePresence>

    </div>
  );
}
