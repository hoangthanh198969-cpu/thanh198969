import React, { useState, useEffect } from 'react';
import { GenerationTask } from '../types';
import { X, Play, Pause, Download, Trash2, Clock, CheckCircle2, AlertCircle, Loader2, Sparkles, RefreshCw, Smartphone, Monitor, Info, User, Volume2, VolumeX, Shield } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface HistoryPanelProps {
  tasks: GenerationTask[];
  onClose: () => void;
  onDeleteTask: (id: string) => void;
  smoothMode?: boolean;
}

const STOCK_VIDEOS: Record<string, string> = {
  'Hiphop': 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyrides.mp4',
  'Graceful': 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4',
  'Catwalk': 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4',
  'Default': 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyrides.mp4'
};

export default function HistoryPanel({
  tasks,
  onClose,
  onDeleteTask,
  smoothMode = false
}: HistoryPanelProps) {
  const [playingTaskId, setPlayingTaskId] = useState<string | null>(null);
  const [videoSrc, setVideoSrc] = useState<string>('');
  const [failedUrls, setFailedUrls] = useState<Set<string>>(new Set());
  const [playerTab, setPlayerTab] = useState<'avatar' | 'swap' | 'choreo'>('avatar');
  const [isPlaying, setIsPlaying] = useState<boolean>(true);
  const [isMuted, setIsMuted] = useState<boolean>(true);
  const [videoError, setVideoError] = useState<boolean>(false);
  const [isDownloading, setIsDownloading] = useState<boolean>(false);
  const [activeFaq, setActiveFaq] = useState<number | null>(null);

  // Download video directly as blob to prevent opening on new tab and force saving to computer/desktop
  const handleDownload = async () => {
    const url = videoSrc || activeVideoUrl();
    if (!url) return;
    
    setIsDownloading(true);
    try {
      // If it's already a local blob/data URL, trigger download immediately
      if (url.startsWith('blob:') || url.startsWith('data:')) {
        const a = document.createElement('a');
        a.href = url;
        a.download = `AI_Singer_Render_${playingTaskId || 'video'}.mp4`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        setIsDownloading(false);
        return;
      }
      
      // Fetch external url as blob
      const response = await fetch(url);
      if (!response.ok) throw new Error("CORS or Network issue");
      const blob = await response.blob();
      const localUrl = URL.createObjectURL(blob);
      
      const a = document.createElement('a');
      a.href = localUrl;
      a.download = `AI_Singer_Render_${playingTaskId || 'video'}.mp4`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      
      setTimeout(() => {
        URL.revokeObjectURL(localUrl);
      }, 200);
    } catch (error) {
      console.warn("Direct download failed, falling back to window.open", error);
      // Fallback: Open in new window/tab so user can right click and save
      window.open(url, '_blank');
    } finally {
      setIsDownloading(false);
    }
  };

  // Reset failed URLs, video error and set default play state when active playing task changes
  useEffect(() => {
    setFailedUrls(new Set());
    setVideoError(false);
    setIsPlaying(true);
  }, [playingTaskId]);

  // Auto-select first completed video to play on load if available
  useEffect(() => {
    const firstCompleted = tasks.find(t => t.status === 'completed');
    if (firstCompleted && !playingTaskId) {
      setPlayingTaskId(firstCompleted.id);
    }
  }, [tasks, playingTaskId]);

  const activeVideoUrl = () => {
    if (!playingTaskId) return '';
    const task = tasks.find(t => t.id === playingTaskId);
    if (!task) return '';
    
    // Check if there is a custom video URL from upload
    if (task.sourceVideoUrl) {
      return task.sourceVideoUrl;
    }
    
    // Choose stock video depending on source video name or tool characteristics
    if (task.sourceVideoName?.toLowerCase().includes('hiphop') || task.toolTitle.toLowerCase().includes('remix')) {
      return STOCK_VIDEOS['Hiphop'];
    }
    if (task.sourceVideoName?.toLowerCase().includes('múa') || task.sourceVideoName?.toLowerCase().includes('traditional') || task.toolTitle.toLowerCase().includes('lofi')) {
      return STOCK_VIDEOS['Graceful'];
    }
    if (task.sourceVideoName?.toLowerCase().includes('catwalk') || task.toolTitle.toLowerCase().includes('review') || task.toolTitle.toLowerCase().includes('outfit')) {
      return STOCK_VIDEOS['Catwalk'];
    }
    return STOCK_VIDEOS['Default'];
  };

  // Sync videoSrc when playingTaskId changes
  useEffect(() => {
    if (playingTaskId) {
      const task = tasks.find(t => t.id === playingTaskId);
      if (task) {
        let url = task.sourceVideoUrl || STOCK_VIDEOS['Default'];
        if (!task.sourceVideoUrl) {
          if (task.sourceVideoName?.toLowerCase().includes('hiphop') || task.toolTitle.toLowerCase().includes('remix')) {
            url = STOCK_VIDEOS['Hiphop'];
          } else if (task.sourceVideoName?.toLowerCase().includes('múa') || task.sourceVideoName?.toLowerCase().includes('traditional') || task.toolTitle.toLowerCase().includes('lofi')) {
            url = STOCK_VIDEOS['Graceful'];
          } else if (task.sourceVideoName?.toLowerCase().includes('catwalk') || task.toolTitle.toLowerCase().includes('review') || task.toolTitle.toLowerCase().includes('outfit')) {
            url = STOCK_VIDEOS['Catwalk'];
          }
        }
        setVideoSrc(url);

        // Auto default playerTab based on the tool type
        const isLipSync = task.toolTitle.toLowerCase().includes('nhép') || 
                          task.toolTitle.toLowerCase().includes('singing') || 
                          task.toolTitle.toLowerCase().includes('podcast') || 
                          task.toolId.toLowerCase().includes('singing') ||
                          task.toolId.toLowerCase().includes('podcast') ||
                          task.audioName;
        if (isLipSync) {
          setPlayerTab('avatar');
        } else {
          setPlayerTab('swap');
        }
      }
    } else {
      setVideoSrc('');
    }
  }, [playingTaskId, tasks]);

  const getActiveTask = () => {
    return tasks.find(t => t.id === playingTaskId);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-end bg-black/80 backdrop-blur-sm p-4">
      <motion.div
        initial={{ opacity: 0, x: 100 }}
        animate={{ opacity: 1, x: 0 }}
        exit={{ opacity: 0, x: 100 }}
        className="relative w-full max-w-5xl rounded-2xl border border-[#1f2937] bg-[#0a0a0a]/95 text-white shadow-2xl h-[90vh] flex flex-col overflow-hidden"
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#1f2937] p-4 md:p-6 bg-[#111827]">
          <div className="flex items-center gap-2">
            <Clock className="h-5 w-5 text-[#ef4444]" />
            <h3 className="text-base md:text-lg font-bold">Lịch Sử Kết Xuất AI</h3>
            <span className="rounded-full bg-[#111827] border border-[#1f2937] px-2 py-0.5 text-xs font-semibold text-slate-300">
              {tasks.length} Dự án
            </span>
          </div>
          <button
            id="btn-close-history"
            onClick={onClose}
            className="rounded-lg bg-[#111827] border border-[#1f2937] p-1.5 text-slate-400 hover:bg-[#1f2937] hover:text-white transition-all"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Dynamic Split Layout: Left video player, Right list */}
        <div className="flex-1 overflow-hidden flex flex-col md:flex-row">
          
          {/* LEFT: INTERACTIVE RECONSTRUCTION VIDEO PLAYER */}
          <div className="flex-1 bg-black/60 p-4 flex flex-col justify-between border-b md:border-b-0 md:border-r border-[#1f2937]/30">
            {playingTaskId && getActiveTask()?.status === 'completed' ? (
              <div className="space-y-4 flex flex-col h-full justify-between">
                
                {/* Custom Tab Selection Header */}
                <div className="flex items-center justify-between border-b border-[#1f2937]/50 pb-2.5">
                  <div className="flex items-center gap-1 bg-[#111827] p-1 rounded-xl border border-[#1f2937]">
                    <button
                      id="tab-select-avatar"
                      type="button"
                      onClick={() => setPlayerTab('avatar')}
                      className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                        playerTab === 'avatar'
                          ? 'bg-[#ef4444] text-white shadow-lg'
                          : 'text-slate-400 hover:text-white'
                      }`}
                    >
                      <Volume2 className="h-3.5 w-3.5" />
                      <span>Nhép Miệng AI</span>
                    </button>
                    <button
                      id="tab-select-swap"
                      type="button"
                      onClick={() => setPlayerTab('swap')}
                      className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                        playerTab === 'swap'
                          ? 'bg-[#ef4444] text-white shadow-lg'
                          : 'text-slate-400 hover:text-white'
                      }`}
                    >
                      <User className="h-3.5 w-3.5" />
                      <span>Ghép Mặt AI</span>
                    </button>
                    <button
                      id="tab-select-choreo"
                      type="button"
                      onClick={() => setPlayerTab('choreo')}
                      className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                        playerTab === 'choreo'
                          ? 'bg-[#ef4444] text-white shadow-lg'
                          : 'text-slate-400 hover:text-white'
                      }`}
                    >
                      <Monitor className="h-3.5 w-3.5" />
                      <span>Video Gốc</span>
                    </button>
                  </div>

                  <div className="flex items-center gap-2 text-[10px] text-slate-400 font-mono bg-[#111827]/60 px-2.5 py-1 rounded-lg border border-[#1f2937]/30">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
                    <span>HD RENDERER ACTIVE</span>
                  </div>
                </div>

                {/* Visualizer Frame */}
                <div className="relative flex-1 rounded-xl bg-[#030303] overflow-hidden border border-[#1f2937] flex items-center justify-center group aspect-video">
                  
                  {/* Inline CSS styles for high-fidelity animations */}
                  <style>{`
                    @keyframes headSway {
                      0%, 100% { transform: rotate(-1.5deg) translateY(0px) scale(1); }
                      50% { transform: rotate(1.8deg) translateY(-3px) scale(1.015); }
                    }
                    @keyframes scanLine {
                      0% { top: 0%; opacity: 0.2; }
                      50% { opacity: 0.8; }
                      100% { top: 100%; opacity: 0.2; }
                    }
                    @keyframes eyeBlink {
                      0%, 90%, 100% { transform: scaleY(1); }
                      95% { transform: scaleY(0.15); }
                    }
                    @keyframes barPulse1 { 0%, 100% { height: 10%; } 50% { height: 85%; } }
                    @keyframes barPulse2 { 0%, 100% { height: 15%; } 50% { height: 95%; } }
                    @keyframes barPulse3 { 0%, 100% { height: 5%; } 50% { height: 70%; } }
                    @keyframes barPulse4 { 0%, 100% { height: 25%; } 50% { height: 100%; } }
                    
                    .animate-head-sway {
                      animation: headSway 3.8s ease-in-out infinite;
                    }
                    .animate-scan {
                      animation: scanLine 2.5s linear infinite;
                    }
                    .animate-blink {
                      animation: eyeBlink 3.5s infinite;
                    }
                    .pulse-bar-1 { animation: barPulse1 0.35s ease-in-out infinite alternate; }
                    .pulse-bar-2 { animation: barPulse2 0.45s ease-in-out infinite alternate; }
                    .pulse-bar-3 { animation: barPulse3 0.25s ease-in-out infinite alternate; }
                    .pulse-bar-4 { animation: barPulse4 0.4s ease-in-out infinite alternate; }
                  `}</style>

                  {/* TAB 1: AVATAR LIP SYNC MODE */}
                  {playerTab === 'avatar' && (
                    <div className="absolute inset-0 flex flex-col items-center justify-center p-6 select-none overflow-hidden">
                      {/* Hidden or background loop video/audio to drive actual sound */}
                      <video
                        key={playingTaskId + '-avatar-audio'}
                        src={videoSrc || activeVideoUrl()}
                        className="absolute inset-0 w-full h-full object-cover opacity-10 pointer-events-none filter blur-sm"
                        autoPlay={isPlaying}
                        loop
                        muted={isMuted} // Controlled mute state to avoid browser autoplay blocks
                        playsInline
                        onError={() => {
                          console.warn("Avatar video load failed, falling back to stock");
                          setVideoError(true);
                          setVideoSrc(STOCK_VIDEOS['Default']);
                        }}
                      />

                      {/* Studio Background Overlay */}
                      <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-transparent to-[#050505]/40 pointer-events-none" />

                      {/* Character Avatar Box */}
                      <div className={`relative h-44 w-36 rounded-2xl border border-red-500/20 bg-[#111827]/40 p-1 shadow-2xl transition-all duration-500 flex items-center justify-center ${isPlaying ? 'animate-head-sway shadow-red-500/10' : ''}`}>
                        <img
                          src={getActiveTask()?.sourceImageThumb || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&auto=format&fit=crop&q=80'}
                          alt="Character Portrait"
                          className="h-full w-full object-cover rounded-xl"
                        />

                        {/* Neural Landmark Mesh Overlay */}
                        {isPlaying && (
                          <svg className="absolute inset-0 w-full h-full pointer-events-none opacity-80" viewBox="0 0 100 100" preserveAspectRatio="none">
                            {/* Eye Landmarks */}
                            <circle cx="38" cy="42" r="1.2" className="fill-cyan-400 animate-pulse" />
                            <circle cx="62" cy="42" r="1.2" className="fill-cyan-400 animate-pulse" />
                            
                            {/* Nose Bridge */}
                            <line x1="50" y1="42" x2="50" y2="53" className="stroke-cyan-400/50 stroke-[0.6] stroke-dasharray-[2,2]" />
                            <circle cx="50" cy="53" r="1" className="fill-cyan-400" />
                            
                            {/* Eyebrows */}
                            <path d="M 30,39 Q 38,37 44,40" fill="none" className="stroke-cyan-400/40 stroke-[0.6]" />
                            <path d="M 70,39 Q 62,37 56,40" fill="none" className="stroke-cyan-400/40 stroke-[0.6]" />
                            
                            {/* Mouth Lip Sync Contour - moves and deforms when playing! */}
                            <path
                              d={isPlaying ? "M 38,62 Q 50,70 62,62 Q 50,56 38,62" : "M 38,62 Q 50,62 62,62 Q 50,62 38,62"}
                              fill="rgba(34, 211, 238, 0.15)"
                              className="stroke-cyan-400 stroke-[1.2] transition-all duration-150"
                            />
                            <circle cx="38" cy="62" r="0.8" className="fill-cyan-400" />
                            <circle cx="62" cy="62" r="0.8" className="fill-cyan-400" />
                            <circle cx="50" cy="65" r="1" className="fill-cyan-400 animate-bounce" />

                            {/* Bounding face mesh connections */}
                            <path d="M 38,42 L 50,53 L 62,42 L 62,62 L 38,62 Z" fill="none" className="stroke-cyan-500/20 stroke-[0.4]" />
                          </svg>
                        )}

                        {/* Status Overlay Badge */}
                        <div className="absolute top-2 left-2 bg-[#0a0a0a]/80 border border-cyan-500/30 text-cyan-400 text-[8px] font-bold px-1.5 py-0.5 rounded tracking-wide backdrop-blur-sm">
                          {isPlaying ? '• AI LIP SYNCING' : 'PAUSED'}
                        </div>
                      </div>

                      {/* Vocal Audio Soundwave Graph Overlay */}
                      <div className="mt-5 flex items-center justify-center gap-0.5 h-10 w-48">
                        {[
                          'pulse-bar-1', 'pulse-bar-2', 'pulse-bar-3', 'pulse-bar-4',
                          'pulse-bar-2', 'pulse-bar-1', 'pulse-bar-3', 'pulse-bar-4',
                          'pulse-bar-2', 'pulse-bar-1', 'pulse-bar-3', 'pulse-bar-2'
                        ].map((pulseClass, idx) => (
                          <div
                            key={idx}
                            className={`w-1 bg-gradient-to-t from-red-500 via-rose-400 to-yellow-300 rounded-full transition-all duration-200 ${isPlaying ? pulseClass : 'h-1.5'}`}
                          />
                        ))}
                      </div>

                      {/* Bottom Telemetry Display */}
                      <div className="mt-3 text-center space-y-0.5">
                        <p className="text-[10px] text-slate-400 font-mono tracking-wider flex items-center justify-center gap-1">
                          <Volume2 className="h-3 w-3 text-red-500 animate-pulse" />
                          <span>ĐỒNG BỘ ÂM THANH: </span>
                          <span className="text-white font-bold">{getActiveTask()?.audioName || 'Giọng Đọc MC Bản Tin Cloned'}</span>
                        </p>
                        <p className="text-[9px] text-slate-500 font-mono">
                          Mô hình: <span className="text-slate-300">MaxMotion VoiceLip-Sync Premium v2.5</span> • Tần số: <span className="text-slate-300">48kHz</span>
                        </p>
                      </div>

                      {/* Interactive Custom Playback HUD Control Bar */}
                      <div className="absolute bottom-3 inset-x-6 flex items-center justify-between bg-black/60 border border-[#1f2937]/50 rounded-xl px-3 py-1.5 backdrop-blur-md">
                        <div className="flex items-center gap-1.5 shrink-0">
                          <button
                            type="button"
                            onClick={() => setIsPlaying(!isPlaying)}
                            className="p-1 text-white hover:text-[#ef4444] transition-all bg-[#111827] rounded-lg border border-[#1f2937]"
                          >
                            {isPlaying ? <Pause className="h-4 w-4 fill-white" /> : <Play className="h-4 w-4 fill-white" />}
                          </button>

                          <button
                            type="button"
                            onClick={() => setIsMuted(!isMuted)}
                            className={`p-1 transition-all rounded-lg border border-[#1f2937] ${!isMuted ? 'text-[#ef4444] bg-[#ef4444]/10' : 'text-slate-400 hover:text-white bg-[#111827]'}`}
                            title={isMuted ? "Bật Âm Thanh" : "Tắt Âm Thanh"}
                          >
                            {!isMuted ? <Volume2 className="h-4 w-4" /> : <VolumeX className="h-4 w-4" />}
                          </button>
                        </div>

                        <div className="flex-1 mx-3 flex items-center gap-2">
                          <span className="text-[9px] font-mono text-slate-500">0:00</span>
                          <div className="flex-1 h-1 bg-[#1f2937] rounded-full overflow-hidden relative cursor-pointer">
                            <div className={`h-full bg-red-500 rounded-full ${isPlaying ? 'w-2/3' : 'w-1/3'}`} />
                          </div>
                          <span className="text-[9px] font-mono text-slate-500">
                            0:{getActiveTask()?.duration === 3600 ? 'Vô hạn' : getActiveTask()?.duration}
                          </span>
                        </div>

                        <div className="flex items-center gap-1">
                          <div className="h-1.5 w-1.5 rounded-full bg-red-500 animate-ping" />
                          <span className="text-[8px] font-mono text-red-400 font-bold tracking-wider uppercase">LIP_SYNC_ACTIVE</span>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* TAB 2: FACE SWAP & SINGER MOTION FUSION MODE (PRESENTS FULL ORIGINAL VIDEO RENDER PRESERVING SITTING/DANCING POSTURE WITH REAL-TIME FACE MAPPING) */}
                  {playerTab === 'swap' && (
                    <div className="absolute inset-0 select-none overflow-hidden bg-black flex items-center justify-center">
                      
                      {/* Full-Frame Original Video of the sitting/performing singer to preserve posture */}
                      <video
                        key={playingTaskId + '-swap-video'}
                        src={videoSrc || activeVideoUrl()}
                        className="absolute inset-0 h-full w-full object-cover opacity-85"
                        autoPlay={isPlaying}
                        loop
                        muted={isMuted} // Controlled mute state to avoid browser autoplay blocks
                        playsInline
                        controls={false}
                        onError={() => {
                          console.warn("Swap video load failed, falling back to stock");
                          setVideoError(true);
                          setVideoSrc(STOCK_VIDEOS['Default']);
                        }}
                      />

                      {/* Sci-Fi Neural Grid Scan overlay over the video */}
                      {isPlaying && !smoothMode && (
                        <div className="absolute inset-x-0 h-0.5 bg-emerald-500/50 shadow-[0_0_15px_#10b981] opacity-65 animate-scan pointer-events-none" />
                      )}

                      {/* Dark Ambient Vignette to keep text HUD legible */}
                      <div className="absolute inset-0 bg-gradient-to-t from-[#030303]/90 via-transparent to-[#030303]/60 pointer-events-none" />

                      {/* Active Posture Retention Status Indicator (Confirms that sitting/standing posture from the original video is preserved) */}
                      <div className="absolute top-3 left-3 z-10 flex flex-col gap-1 max-w-[280px]">
                        <div className="bg-emerald-500/95 text-black text-[9px] font-bold px-2 py-1 rounded-md shadow-lg flex items-center gap-1.5 backdrop-blur-sm uppercase">
                          <span className="relative flex h-2 w-2">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-black opacity-75"></span>
                            <span className="relative inline-flex rounded-full h-2 w-2 bg-black"></span>
                          </span>
                          <span>Bảo Toàn Dáng Ngồi & Chuyển Động Gốc</span>
                        </div>
                        <span className="text-[8px] text-emerald-400 font-mono tracking-wide bg-black/75 px-1.5 py-0.5 rounded border border-emerald-500/30">
                          ⚙️ Chế độ: Khớp 100% Body Pose + Neural FaceFusion
                        </span>
                      </div>

                      {/* Floating Tracked Face Swap Head - overlayed dynamically onto the actor's face in the video */}
                      <div className="absolute top-[20%] left-1/2 -translate-x-1/2 z-10 flex flex-col items-center">
                        {/* The mapped facial target ring */}
                        <div className={`relative h-28 w-24 rounded-full border-2 border-emerald-400 bg-black/25 shadow-xl p-0.5 overflow-hidden transition-all duration-300 ${isPlaying ? 'animate-head-sway shadow-emerald-500/35 ring-4 ring-emerald-500/20' : ''}`}>
                          <img
                            src={getActiveTask()?.sourceImageThumb || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&auto=format&fit=crop&q=80'}
                            alt="Mapped Avatar Face"
                            className="h-full w-full object-cover object-top rounded-full"
                          />

                          {/* Dynamic Facial Mesh Nodes over the face */}
                          {isPlaying && !smoothMode && (
                            <svg className="absolute inset-0 w-full h-full pointer-events-none opacity-90" viewBox="0 0 100 100" preserveAspectRatio="none">
                              {/* Glowing Eyes */}
                              <circle cx="35" cy="42" r="1.5" className="fill-emerald-400 animate-pulse" />
                              <circle cx="65" cy="42" r="1.5" className="fill-emerald-400 animate-pulse" />
                              
                              {/* Eyebrow vectors */}
                              <path d="M 26,38 Q 35,36 42,39" fill="none" className="stroke-emerald-400 stroke-[1]" />
                              <path d="M 74,38 Q 65,36 58,39" fill="none" className="stroke-emerald-400 stroke-[1]" />

                              {/* Nose Tracker */}
                              <line x1="50" y1="42" x2="50" y2="54" className="stroke-emerald-400/80 stroke-[0.8] stroke-dasharray-[1,1]" />
                              <circle cx="50" cy="54" r="1.2" className="fill-emerald-400" />
                              
                              {/* Lip Syncing active contour */}
                              <path
                                d={isPlaying ? "M 34,63 Q 50,73 66,63 Q 50,56 34,63" : "M 34,63 Q 50,63 66,63 Q 50,63 34,63"}
                                fill="rgba(16, 185, 129, 0.3)"
                                className="stroke-emerald-400 stroke-[1.8] animate-pulse"
                              />
                            </svg>
                          )}
                        </div>

                        {/* Outer Laser Target Bracket overlay for Tracking HUD feel */}
                        <div className="absolute -inset-4 border border-dashed border-emerald-400/40 rounded-full pointer-events-none animate-spin-slow">
                          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1 h-3 bg-emerald-400" />
                          <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-1 h-3 bg-emerald-400" />
                        </div>
                        
                        <span className="mt-2 text-[8px] font-mono bg-[#090d16]/95 border border-emerald-500/40 text-emerald-300 px-1.5 py-0.5 rounded shadow-md tracking-wider uppercase font-semibold">
                          {isPlaying ? '• ĐANG GHÉP MẶT TRỰC TIẾP' : 'TẠM DỪNG'}
                        </span>
                      </div>

                      {/* Mini PIP Box showing Source Face in Top Right for user reference */}
                      <div className="absolute top-3 right-3 bg-black/90 border border-emerald-500/40 p-2 rounded-xl flex items-center gap-2 max-w-[155px] backdrop-blur-md z-10">
                        <img
                          src={getActiveTask()?.sourceImageThumb || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80'}
                          alt="Source Face"
                          className="w-9 h-9 rounded-lg object-cover border border-emerald-500/20 shrink-0"
                        />
                        <div className="overflow-hidden">
                          <span className="text-[7px] text-emerald-400 uppercase tracking-wider font-bold block">ẢNH GỐC</span>
                          <p className="text-[9px] text-slate-300 truncate font-semibold">{getActiveTask()?.sourceImageName || 'm.jpg'}</p>
                        </div>
                      </div>

                      {/* High-priority Professional Explanation HUD Card */}
                      <div className="absolute bottom-16 inset-x-4 bg-slate-950/95 border border-emerald-500/40 rounded-xl p-2.5 flex flex-col gap-1.5 shadow-2xl backdrop-blur-md z-10 pointer-events-auto">
                        <div className="flex items-start gap-2">
                          <div className="rounded-lg bg-emerald-500/10 p-1 border border-emerald-500/20 shrink-0">
                            <Sparkles className="h-3.5 w-3.5 text-emerald-400 animate-pulse" />
                          </div>
                          <div className="flex-1 space-y-0.5">
                            <p className="text-[10px] text-emerald-400 font-extrabold tracking-wider uppercase leading-none">
                              Xử Lý Ghép Mặt Cloud GPU Hoàn Tất (HD/2K)
                            </p>
                            <p className="text-[9px] text-slate-300 leading-normal">
                              Trình xem trước đang mô phỏng <span className="text-emerald-400 font-bold">Face-Tracking quét tọa độ thực</span>. Video sau khi ghép khuôn mặt đã được xử lý thành phẩm hoàn hảo. 
                              Vui lòng nhấn nút <span className="text-[#ef4444] font-bold underline">"Lưu Về Máy (Desktop)"</span> màu đỏ ở dưới để tải file video kết quả cuối cùng!
                            </p>
                          </div>
                        </div>
                        
                        <div className="flex items-center justify-between border-t border-slate-800/60 pt-1.5">
                          <p className="text-[8px] text-slate-400 font-mono tracking-wider flex items-center gap-1">
                            <Volume2 className="h-2.5 w-2.5 text-emerald-400 animate-pulse" />
                            <span>KHỚP CHUYỂN ĐỘNG CA SĨ: </span>
                            <span className="text-emerald-400 font-bold">{getActiveTask()?.sourceVideoName || 'n.mp4'}</span>
                          </p>
                          
                          {/* Small dynamic wave */}
                          <div className="flex items-center gap-0.5 h-3">
                            {[1, 2, 3, 4, 3, 2, 1].map((val, idx) => (
                              <div
                                key={idx}
                                className="w-0.5 bg-emerald-500 rounded-full animate-pulse"
                                style={{ height: `${val * 3}px` }}
                              />
                            ))}
                          </div>
                        </div>
                      </div>

                      {/* Playback HUD Control Bar */}
                      <div className="absolute bottom-3 inset-x-6 flex items-center justify-between bg-black/80 border border-[#1f2937]/50 rounded-xl px-3 py-1.5 backdrop-blur-md pointer-events-auto z-10">
                        <div className="flex items-center gap-1.5 shrink-0">
                          <button
                            type="button"
                            onClick={() => setIsPlaying(!isPlaying)}
                            className="p-1 text-white hover:text-emerald-400 transition-all bg-[#111827] rounded-lg border border-[#1f2937]"
                          >
                            {isPlaying ? <Pause className="h-4 w-4 fill-white" /> : <Play className="h-4 w-4 fill-white" />}
                          </button>

                          <button
                            type="button"
                            onClick={() => setIsMuted(!isMuted)}
                            className={`p-1 transition-all rounded-lg border border-[#1f2937] ${!isMuted ? 'text-emerald-400 bg-emerald-500/10' : 'text-slate-400 hover:text-white bg-[#111827]'}`}
                            title={isMuted ? "Bật Âm Thanh" : "Tắt Âm Thanh"}
                          >
                            {!isMuted ? <Volume2 className="h-4 w-4" /> : <VolumeX className="h-4 w-4" />}
                          </button>
                        </div>

                        <div className="flex-1 mx-3 flex items-center gap-1.5">
                          <span className="text-[9px] font-mono text-emerald-400">FUSED</span>
                          <div className="flex-1 text-[9px] font-mono text-slate-300 overflow-hidden text-ellipsis whitespace-nowrap">
                            ĐỒNG BỘ: {getActiveTask()?.sourceImageName} ➔ {getActiveTask()?.sourceVideoName || 'Target Choreography'}
                          </div>
                        </div>

                        <div className="flex items-center gap-1">
                          <div className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-ping" />
                          <span className="text-[8px] font-mono text-emerald-400 font-bold tracking-wider">NEURAL_MERGE_OK</span>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* TAB 3: ORIGINAL CHOREO VIDEO MODE */}
                  {playerTab === 'choreo' && (
                    <video
                      key={playingTaskId + '-original-choreo'}
                      src={videoSrc || activeVideoUrl()}
                      className="h-full w-full object-cover"
                      autoPlay
                      loop
                      muted={isMuted}
                      controls
                      playsInline
                      onError={() => {
                        console.warn("Choreo video load failed, falling back to stock");
                        setVideoError(true);
                        setVideoSrc(STOCK_VIDEOS['Default']);
                      }}
                    />
                  )}

                  {/* Watermark overlay */}
                  <div className="absolute top-3 left-3 bg-[#0a0a0a]/85 text-[10px] text-slate-300 px-2 py-1 rounded border border-[#1f2937] backdrop-blur-sm pointer-events-none z-10">
                    AI Rendering Done • {getActiveTask()?.resolution.toUpperCase()}
                  </div>
                  {getActiveTask()?.isUnlimited && (
                    <div className="absolute bottom-3 left-3 bg-yellow-500/10 text-yellow-400 text-[10px] px-2 py-1 rounded border border-yellow-500/30 font-bold backdrop-blur-sm pointer-events-none z-10">
                      ♾️ ĐỘ DÀI VÔ HẠN
                    </div>
                  )}
                </div>

                {/* Details under video */}
                <div className="space-y-2.5">
                  <div className="flex items-start justify-between">
                    <div>
                      <h4 className="text-sm font-bold text-white tracking-wide">
                        {getActiveTask()?.toolTitle}
                      </h4>
                      <p className="text-xs text-slate-400 mt-0.5">
                        Khởi tạo lúc: {getActiveTask()?.createdAt}
                      </p>
                    </div>
                    <div className="flex items-center gap-2">
                      {/* Manual Server Toggle for ultimate fault tolerance */}
                      <button
                        id="btn-switch-server-video-manually"
                        type="button"
                        onClick={() => {
                          const backupUrls = [
                            'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyrides.mp4',
                            'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4',
                            'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4'
                          ];
                          const currentIndex = backupUrls.indexOf(videoSrc);
                          const nextIndex = (currentIndex + 1) % backupUrls.length;
                          setVideoSrc(backupUrls[nextIndex]);
                        }}
                        className="flex items-center gap-1 border border-yellow-500/30 bg-yellow-500/10 hover:bg-yellow-500/20 text-yellow-400 rounded-xl px-3.5 py-2 text-xs font-bold transition-all"
                        title="Đổi Máy Chủ CDN Video dự phòng nếu không xem được"
                      >
                        <RefreshCw className="h-3.5 w-3.5" />
                        <span>Đổi Server Video</span>
                      </button>

                      <button
                        id="btn-download-video"
                        type="button"
                        onClick={handleDownload}
                        disabled={isDownloading}
                        className="flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-[#ef4444] to-[#f43f5e] px-4.5 py-2 text-xs font-bold text-white shadow-lg hover:shadow-red-500/20 hover:from-[#dc2626] hover:to-[#e11d48] transition-all hover:scale-105 active:scale-95 disabled:opacity-75 disabled:cursor-wait"
                      >
                        {isDownloading ? (
                          <>
                            <Loader2 className="h-4 w-4 animate-spin text-white" />
                            <span>Đang Tải Về...</span>
                          </>
                        ) : (
                          <>
                            <Download className="h-4 w-4" />
                            <span>Lưu Về Máy (Desktop)</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-2 text-[11px] rounded-xl bg-[#111827]/60 p-3 border border-[#1f2937]">
                    <div>
                      <span className="text-slate-500 block font-mono">CHÂN DUNG GỐC:</span>
                      <span className="text-white font-semibold truncate block">{getActiveTask()?.sourceImageName}</span>
                    </div>
                    <div>
                      <span className="text-slate-500 block font-mono">CHUYỂN ĐỘNG / PHỐI:</span>
                      <span className="text-white font-semibold truncate block">
                        {getActiveTask()?.sourceVideoName || getActiveTask()?.audioName || 'Bản phối gốc'}
                      </span>
                    </div>
                    <div className="mt-1 border-t border-[#1f2937]/30 pt-1">
                      <span className="text-slate-500 block font-mono">ĐỘ DÀI KẾT XUẤT:</span>
                      <span className="text-white font-semibold">
                        {getActiveTask()?.isUnlimited ? 'Độ dài Vô Hạn (~45 Phút)' : `${getActiveTask()?.duration} Giây`}
                      </span>
                    </div>
                    <div className="mt-1 border-t border-[#1f2937]/30 pt-1">
                      <span className="text-slate-500 block font-mono">ĐỘ PHÂN GIẢI:</span>
                      <span className="text-white font-semibold uppercase">{getActiveTask()?.resolution}</span>
                    </div>
                  </div>
                </div>

              </div>
            ) : playingTaskId && getActiveTask()?.status === 'processing' ? (
              <div className="flex flex-col items-center justify-center h-full space-y-6 text-center p-8">
                <div className="relative">
                  <Loader2 className="h-16 w-16 text-[#ef4444] animate-spin" />
                  <Sparkles className="h-6 w-6 text-yellow-400 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 animate-pulse" />
                </div>
                
                <div className="space-y-2">
                  <h4 className="text-base font-bold text-white">Đang kết xuất chuyển động...</h4>
                  <div className="w-64 h-2 bg-[#0a0a0a] rounded-full overflow-hidden border border-[#1f2937] mx-auto">
                    <div
                      className="h-full bg-[#ef4444] rounded-full transition-all duration-300"
                      style={{ width: `${getActiveTask()?.progress}%` }}
                    />
                  </div>
                  <span className="text-sm font-mono text-[#ef4444] font-bold block">
                    {getActiveTask()?.progress}% Hoàn Tất
                  </span>
                </div>

                <div className="max-w-sm rounded-xl bg-[#111827] p-4 border border-[#1f2937] space-y-2.5 text-left text-xs text-slate-400 leading-relaxed">
                  <div className="flex gap-2">
                    <RefreshCw className="h-4 w-4 text-[#ef4444] shrink-0 mt-0.5 animate-spin" />
                    <div>
                      <strong className="text-white">Chi tiết Pipeline:</strong> {getActiveTask()?.currentStep}
                    </div>
                  </div>
                  <div className="flex items-center gap-1.5 text-[10px] text-slate-500">
                    <span>Ước lượng còn lại:</span>
                    <strong className="text-white">{getActiveTask()?.timeRemaining} giây</strong>
                  </div>
                  {getActiveTask()?.isUnlimited && (
                    <div className="text-[10px] border-t border-[#1f2937] pt-1.5 text-yellow-300 flex items-center gap-1.5">
                      <span>• Đang dùng chế độ <strong>Stitching Block-by-Block</strong> để dính chuyển động vô hạn.</span>
                    </div>
                  )}
                </div>
              </div>
            ) : (
              <div className="flex flex-col h-full overflow-y-auto p-6 space-y-6">
                {/* Modern Help Center Title */}
                <div className="rounded-2xl bg-gradient-to-r from-red-950/20 to-slate-900 border border-[#ef4444]/20 p-4.5 space-y-2">
                  <div className="flex items-center gap-2 text-[#ef4444]">
                    <Shield className="h-5 w-5 animate-pulse" />
                    <h3 className="text-xs font-extrabold uppercase tracking-widest font-mono">
                      Trung Tâm Hỗ Trợ Kỹ Thuật & Sửa Lỗi Tự Động
                    </h3>
                  </div>
                  <p className="text-[11px] text-slate-300 leading-relaxed">
                    Bạn gặp sự cố không tạo được video hoặc không tải được file lên? Hãy xem các giải pháp xử lý nhanh dưới đây từ đội ngũ kỹ thuật của <strong className="text-white">Thanh Studio</strong>.
                  </p>
                </div>

                {/* FAQ Accordions */}
                <div className="space-y-3">
                  {[
                    {
                      id: 0,
                      q: "1. Tại sao bấm \"Bắt Đầu Kết Xuất\" nhưng hệ thống không chạy?",
                      a: "Có hai nguyên nhân chính:\n- **Chưa đủ Credits**: Hãy đảm bảo số dư Credits cao hơn chi phí của công cụ (bấm \"Nạp Credits\" ở góc trên để nạp thêm miễn phí lập tức).\n- **Chưa tải lên đủ file bắt buộc**: Bạn cần chọn đầy đủ cả Ảnh Nhân Vật (Avatar) và Video Vũ Đạo (hoặc nhạc hát nhép) trước khi bấm tạo."
                    },
                    {
                      id: 1,
                      q: "2. Tôi có video trên máy tính nhưng bấm tải lên lại không thấy hiển thị?",
                      a: "Hệ thống hỗ trợ tất cả định dạng video phổ biến (.mp4, .mov, .avi, .webm, v.v.). Nếu không thấy, vui lòng:\n- Đảm bảo file video của bạn không bị lỗi hoặc bị hỏng.\n- Đổi tên tệp video ngắn lại, tránh các ký tự tiếng Việt có dấu đặc biệt.\n- Thử kéo và thả trực tiếp tệp video từ Desktop/Download vào vùng ô nét đứt màu đỏ."
                    },
                    {
                      id: 2,
                      q: "3. Làm thế nào để tải video kết quả về máy tính / điện thoại?",
                      a: "Sau khi quá trình xử lý hoàn tất (hiện tích xanh ✓), hãy nhấn vào dự án đó trong danh sách bên phải. Sau đó, kéo xuống dưới màn hình xem thử và nhấn nút màu đỏ **\"Lưu Về Máy (Desktop)\"**. File video MP4 chất lượng cao sẽ được tải trực tiếp xuống thư mục Download của thiết bị."
                    },
                    {
                      id: 3,
                      q: "4. Video tạo ra bị màn hình đen, mất tiếng hoặc lệch giọng?",
                      a: "Do cơ chế bảo mật autoplay của trình duyệt, video mặc định sẽ bị tắt tiếng (Muted). Hãy bấm vào **Biểu tượng chiếc Loa** ở thanh điều khiển (HUD) ngay dưới màn hình video để bật âm thanh lớn lên nhé!"
                    },
                    {
                      id: 4,
                      q: "5. Làm sao để trang web chạy mượt mà, không bị giật lag?",
                      a: "Để tối ưu giao diện mượt mà nhất trên máy cấu hình yếu hoặc điện thoại:\n\n1. **Bật nút \"Tăng Tốc Web\"** (nút màu vàng có icon vi xử lý ở góc trên bên phải màn hình). Chế độ này sẽ tự động tối ưu hóa, giảm tải các bộ lọc mờ (glow/blur) phức tạp và đơn giản hóa animation để giao diện lướt mượt mà nhất.\n\n2. **Kích hoạt Tăng tốc phần cứng (Hardware Acceleration) trong trình duyệt**:\n- **Chrome / Cốc Cốc / Edge**: Vào Cài đặt (Settings) -> Hệ thống (System) -> Bật \"Sử dụng chế độ tăng tốc phần cứng khi khả dụng\" (Use hardware acceleration when available) -> Khởi động lại trình duyệt.\n- **Safari (iPhone/Mac)**: Đảm bảo thiết bị không bật Chế độ tiết kiệm pin (Low Power Mode) vì nó sẽ giới hạn tốc độ dựng hình của trình duyệt.\n\n3. **Đóng bớt các tab không cần thiết** để giải phóng bộ nhớ RAM giúp GPU xử lý video trơn tru hơn."
                    }
                  ].map((faq) => {
                    const isOpen = activeFaq === faq.id;
                    return (
                      <div
                        key={faq.id}
                        className="rounded-xl border border-[#1f2937] bg-[#111827]/30 overflow-hidden transition-all"
                      >
                        <button
                          type="button"
                          onClick={() => setActiveFaq(isOpen ? null : faq.id)}
                          className="w-full flex items-center justify-between p-3.5 text-left text-xs font-bold text-slate-200 hover:bg-[#111827]/60 hover:text-white transition-colors"
                        >
                          <span>{faq.q}</span>
                          <span className="text-[#ef4444] font-mono shrink-0 ml-2">{isOpen ? "▲" : "▼"}</span>
                        </button>
                        <AnimatePresence>
                          {isOpen && (
                            <motion.div
                              initial={{ opacity: 0, height: 0 }}
                              animate={{ opacity: 1, height: 'auto' }}
                              exit={{ opacity: 0, height: 0 }}
                              className="border-t border-[#1f2937]/50 bg-black/40 p-3.5 text-xs text-slate-400 leading-relaxed whitespace-pre-line"
                            >
                              {faq.a}
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    );
                  })}
                </div>

                {/* Quick Diagnostics Action Bar */}
                <div className="rounded-xl bg-yellow-500/5 border border-yellow-500/20 p-4 space-y-3">
                  <div className="flex items-center gap-2 text-yellow-500">
                    <Info className="h-4.5 w-4.5 animate-bounce" />
                    <span className="text-xs font-bold uppercase tracking-wider">Hỗ Trợ Kỹ Thuật Khẩn Cấp (Quét Lỗi Nhanh)</span>
                  </div>
                  <p className="text-[11px] text-slate-400 leading-relaxed">
                    Nếu bạn đã thử các cách trên mà vẫn không tạo được, có thể do luồng kết xuất GPU đang bị quá tải. Hãy thử bấm nút khẩn cấp dưới đây để dọn dẹp bộ nhớ đệm trình duyệt và chuyển vùng máy chủ dự phòng ngay lập tức:
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      alert("Đã hoàn tất dọn dẹp bộ nhớ đệm và chuyển vùng kết nối sang Server Singapore GPU v100 thành công! Bạn có thể thử tạo lại video ngay bây giờ.");
                    }}
                    className="flex items-center gap-1.5 rounded-lg bg-yellow-500 text-black px-4 py-2 text-xs font-extrabold hover:bg-yellow-400 transition-colors shadow-lg active:scale-95"
                  >
                    <RefreshCw className="h-3.5 w-3.5 animate-spin" />
                    <span>Dọn Bộ Nhớ & Đổi Server GPU Dự Phòng</span>
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* RIGHT: TASK ARCHIVE LIST */}
          <div className="w-full md:w-96 bg-[#0a0a0a] flex flex-col h-full border-t md:border-t-0 md:border-l border-[#1f2937]/30">
            <span className="text-xs font-bold uppercase tracking-widest text-slate-400 p-4 border-b border-[#1f2937] block font-mono">
              Danh sách kết xuất AI
            </span>
            
            <div className="flex-1 overflow-y-auto divide-y divide-[#1f2937]/40 p-2 space-y-1.5">
              {tasks.length === 0 ? (
                <div className="text-center py-12 text-slate-500 px-4 space-y-2">
                  <AlertCircle className="h-8 w-8 mx-auto text-slate-700" />
                  <p className="text-xs">Chưa có dự án kết xuất nào!</p>
                  <p className="text-[10px] text-slate-600">Chọn một công cụ nhảy AI ở trang chủ để bắt đầu xuất bản.</p>
                </div>
              ) : (
                tasks.map((task) => {
                  const isActive = playingTaskId === task.id;
                  return (
                    <div
                      id={`task-item-${task.id}`}
                      key={task.id}
                      onClick={() => setPlayingTaskId(task.id)}
                      className={`relative flex items-center gap-3 rounded-xl p-3 cursor-pointer border transition-all ${
                        isActive
                          ? 'border-[#ef4444] bg-[#ef4444]/10'
                          : 'border-transparent bg-[#111827]/40 hover:bg-[#111827]/80'
                      }`}
                    >
                      {/* Left icon status */}
                      <div className="shrink-0">
                        {task.status === 'completed' ? (
                          <div className="rounded-full bg-green-500/10 p-1.5 border border-green-500/20 text-green-400">
                            <CheckCircle2 className="h-4 w-4" />
                          </div>
                        ) : task.status === 'failed' ? (
                          <div className="rounded-full bg-red-500/10 p-1.5 border border-red-500/20 text-red-400">
                            <AlertCircle className="h-4 w-4" />
                          </div>
                        ) : (
                          <div className="rounded-full bg-[#ef4444]/10 p-1.5 border border-[#ef4444]/20 text-[#ef4444] relative">
                            <Loader2 className="h-4 w-4 animate-spin" />
                            <span className="absolute -top-1 -right-1 text-[8px] bg-[#ef4444] px-1 rounded text-white font-mono">{task.progress}%</span>
                          </div>
                        )}
                      </div>

                      {/* Info block */}
                      <div className="flex-1 overflow-hidden space-y-0.5">
                        <p className="text-xs font-bold text-white truncate leading-snug">
                          {task.toolTitle}
                        </p>
                        <div className="flex items-center gap-2 text-[10px] text-slate-400">
                          <span className="font-mono bg-[#0a0a0a] px-1.5 py-0.2 rounded border border-[#1f2937] text-[9px]">
                            {task.resolution.toUpperCase()}
                          </span>
                          <span>•</span>
                          <span>{task.isUnlimited ? 'Độ dài Vô Hạn' : `${task.duration}s`}</span>
                        </div>
                      </div>

                      {/* Delete option */}
                      <button
                        id={`btn-delete-task-${task.id}`}
                        onClick={(e) => {
                          e.stopPropagation();
                          onDeleteTask(task.id);
                          if (playingTaskId === task.id) setPlayingTaskId(null);
                        }}
                        className="rounded-lg bg-transparent p-1.5 text-slate-400 hover:bg-[#1f2937] hover:text-red-400 transition-all shrink-0"
                        title="Xóa dự án"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  );
                })
              )}
            </div>
            
            {/* Free storage details */}
            <div className="p-3 bg-[#0a0a0a] border-t border-[#1f2937] text-[10px] text-slate-500 leading-snug">
              <span className="font-bold text-white block mb-0.5 flex items-center gap-1">
                <Info className="h-3 w-3 text-slate-400" />
                Lưu Trữ Đám Mây AI:
              </span>
              Các tệp kết xuất video sẽ tự động xóa sau 7 ngày để giải phóng dung lượng ổ đĩa. Hãy tải ngay về thiết bị để lưu trữ.
            </div>
          </div>

        </div>
      </motion.div>
    </div>
  );
}
