import React, { useState } from 'react';
import { AITool, GenerationTask } from '../types';
import { X, Upload, Video, ShieldCheck, Zap, Info, Sliders, Play, Check, AlertTriangle, Cpu } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface GenerateModalProps {
  tool: AITool;
  onClose: () => void;
  onStartGeneration: (taskParams: Partial<GenerationTask>) => void;
  userCredits: number;
}

const PRESET_IMAGES = [
  { id: 'pres-img-1', name: 'Idol K-Pop Nữ', url: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80', file: 'Kpop_Idol_Model_Female.png' },
  { id: 'pres-img-2', name: 'Mẫu Nam Vest Lịch Lãm', url: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=150&auto=format&fit=crop&q=80', file: 'Suited_Gentleman_Ref.png' },
  { id: 'pres-img-3', name: 'Anime Girl Cyberpunk', url: 'https://images.unsplash.com/photo-1560942485-b2a11cc13456?w=150&auto=format&fit=crop&q=80', file: 'Cyberpunk_Anime_Heroine.png' },
  { id: 'pres-img-4', name: 'Người Mẫu Streetwear', url: 'https://images.unsplash.com/photo-1509631179647-0177331693ae?w=150&auto=format&fit=crop&q=80', file: 'Streetwear_Model_Chic.png' }
];

const PRESET_MOTIONS = [
  { id: 'pres-mot-1', name: 'Vũ Đạo Hiphop TikTok Triệu View', file: 'TikTok_Hiphop_Dance_Skeleton_Reference.mp4', desc: 'Nhịp điệu dồn dập, chuyển động mạnh mẽ.' },
  { id: 'pres-mot-2', name: 'Múa Cổ Trang Thướt Tha', file: 'Traditional_Chinese_Graceful_Dance.mp4', desc: 'Chuyển động nhẹ nhàng, lướt bay dải lụa.' },
  { id: 'pres-mot-3', name: 'Catwalk Catwalk Runway Catwalk', file: 'Catwalk_Model_Runway_Gait.mp4', desc: 'Đi catwalk thần thái, tôn dáng trang phục.' },
  { id: 'pres-mot-4', name: 'Nhảy Shuffle Năng Lượng Đô Thị', file: 'Urban_Shuffle_Dance_Footwork.mp4', desc: 'Chuyển động chân cực nhanh và chính xác.' }
];

const PRESET_AUDIOS = [
  { id: 'pres-aud-1', name: 'Bản Thuyết Trình Bán Hàng MC', file: 'Sale_Pitch_MC_Cloned_Voice_VI.mp3', desc: 'Thuyết minh sản phẩm, giọng đọc Nam bộ trầm ấm.' },
  { id: 'pres-aud-2', name: 'Bài Hát Cover TikTok Mashup', file: 'TikTok_Mashup_Vocal_Solo.mp3', desc: 'Giọng hát nữ cao chuẩn nhịp dạo.' }
];

export default function GenerateModal({
  tool,
  onClose,
  onStartGeneration,
  userCredits
}: GenerateModalProps) {
  // Input selections
  const [selectedImage, setSelectedImage] = useState<string>(PRESET_IMAGES[0].file);
  const [selectedImageThumb, setSelectedImageThumb] = useState<string>(PRESET_IMAGES[0].url);
  const [customImageFile, setCustomImageFile] = useState<File | null>(null);

  const [selectedMotion, setSelectedMotion] = useState<string>(PRESET_MOTIONS[0].file);
  const [customMotionFile, setCustomMotionFile] = useState<File | null>(null);

  const [selectedAudio, setSelectedAudio] = useState<string>(PRESET_AUDIOS[0].file);
  const [customAudioFile, setCustomAudioFile] = useState<File | null>(null);

  const [promptText, setPromptText] = useState<string>('Một nhân vật đang thực hiện bài múa dân gian đương đại dưới ánh hoàng hôn rực rỡ, ánh sáng vàng ấm áp bao phủ từng khung hình.');

  // Render parameters
  const [duration, setDuration] = useState<number>(tool.isUnlimited ? 3600 : 3); // Default to 3 seconds for standard, 3600 for unlimited
  const [resolution, setResolution] = useState<string>('1080p');
  const [modelType, setModelType] = useState<string>('model-dance-v8');
  const [advancedOpen, setAdvancedOpen] = useState<boolean>(false);
  const [temporalStrength, setTemporalStrength] = useState<string>('max');
  const [fitBody, setFitBody] = useState<boolean>(true);

  // Drag and drop states
  const [dragActiveImg, setDragActiveImg] = useState<boolean>(false);
  const [dragActiveVid, setDragActiveVid] = useState<boolean>(false);

  // Calculate credits cost
  const getCreditsCost = () => {
    let base = 10;
    if (duration === 3) base = 3;
    else if (duration === 15) base = 10;
    else if (duration === 20) base = 15;
    else if (duration === 30) base = 25;
    else if (duration === 60) base = 50;
    else if (duration === 300) base = 200;
    else if (duration === 3600) base = 500; // Unlimited

    if (resolution === '4k') base *= 2;
    if (modelType === 'model-dance-v8' && duration === 3600) base = 500; // Unlimited flat rate

    return base;
  };

  const isCreditsSufficient = userCredits >= getCreditsCost();

  // Simulated drag/drop handlers
  const handleDragOverImg = (e: React.DragEvent) => {
    e.preventDefault();
    setDragActiveImg(true);
  };
  const handleDragLeaveImg = (e: React.DragEvent) => {
    setDragActiveImg(false);
  };
  const handleDropImg = (e: React.DragEvent) => {
    e.preventDefault();
    setDragActiveImg(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const file = e.dataTransfer.files[0];
      setCustomImageFile(file);
      setSelectedImage(file.name);
      setSelectedImageThumb(URL.createObjectURL(file));
    }
  };

  const handleDragOverVid = (e: React.DragEvent) => {
    e.preventDefault();
    setDragActiveVid(true);
  };
  const handleDragLeaveVid = (e: React.DragEvent) => {
    setDragActiveVid(false);
  };
  const handleDropVid = (e: React.DragEvent) => {
    e.preventDefault();
    setDragActiveVid(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const file = e.dataTransfer.files[0];
      setCustomMotionFile(file);
      setSelectedMotion(file.name);
    }
  };

  // Trigger file dialog
  const triggerImageUpload = () => {
    const el = document.getElementById('image-upload-input') as HTMLInputElement | null;
    if (el) {
      el.value = '';
      el.click();
    }
  };

  const triggerVideoUpload = () => {
    const el = document.getElementById('video-upload-input') as HTMLInputElement | null;
    if (el) {
      el.value = '';
      el.click();
    }
  };

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setCustomImageFile(file);
      setSelectedImage(file.name);
      setSelectedImageThumb(URL.createObjectURL(file));
    }
  };

  const handleVideoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setCustomMotionFile(file);
      setSelectedMotion(file.name);
    }
  };

  // Submit Generation
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!isCreditsSufficient) return;

    // Create custom video URL if a custom video file was uploaded
    let finalVideoUrl = undefined;
    if (customMotionFile) {
      try {
        finalVideoUrl = URL.createObjectURL(customMotionFile);
      } catch (err) {
        console.error('Error creating video URL:', err);
      }
    }

    onStartGeneration({
      toolId: tool.id,
      toolTitle: tool.title,
      duration: duration,
      isUnlimited: duration === 3600,
      resolution: resolution,
      sourceImageName: selectedImage,
      sourceImageThumb: selectedImageThumb,
      sourceVideoName: selectedMotion,
      sourceVideoUrl: finalVideoUrl,
      audioName: selectedAudio,
      aspectRatio: '16:9'
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/80 p-4 backdrop-blur-sm">
      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.9, y: 20 }}
        className="relative w-full max-w-4xl rounded-2xl border border-[#1f2937] bg-[#0a0a0a]/95 text-white shadow-2xl overflow-hidden max-h-[90vh] flex flex-col"
      >
        {/* Top Header */}
        <div className="flex items-center justify-between border-b border-[#1f2937] p-4 md:p-6 bg-[#111827]">
          <div className="flex items-center gap-2">
            <span className="rounded bg-[#ef4444]/20 px-2 py-0.5 text-xs font-bold text-[#ef4444] border border-[#ef4444]/20">
              {tool.version}
            </span>
            <h3 className="text-base md:text-lg font-bold text-white tracking-wide">
              {tool.title}
            </h3>
          </div>
          <button
            id="btn-close-generate-modal"
            onClick={onClose}
            className="rounded-lg bg-[#111827] p-1 text-slate-400 border border-[#1f2937] hover:bg-[#1f2937] hover:text-white transition-all"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Modal Form Scrollable Area */}
        <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto p-4 md:p-6 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            
            {/* LEFT COLUMN: UPLOADS & PRESETS */}
            <div className="space-y-5">
              {/* Image Input Container */}
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-wider text-slate-300 flex items-center gap-1">
                  <span>1. Ảnh Nhân Vật Tham Chiếu (Source Avatar)</span>
                  <span className="text-red-500">*</span>
                </label>

                {/* Preset List Selection */}
                <div className="grid grid-cols-4 gap-1.5">
                  {PRESET_IMAGES.map((preset) => (
                    <button
                      id={`btn-preset-img-${preset.id}`}
                      key={preset.id}
                      type="button"
                      onClick={() => {
                        setSelectedImage(preset.file);
                        setSelectedImageThumb(preset.url);
                        setCustomImageFile(null);
                      }}
                      className={`relative aspect-square overflow-hidden rounded-xl border-2 transition-all ${
                        selectedImage === preset.file && !customImageFile
                          ? 'border-[#ef4444] scale-95 shadow-[0_0_10px_rgba(239,68,68,0.4)]'
                          : 'border-transparent opacity-75 hover:opacity-100'
                      }`}
                    >
                      <img src={preset.url} alt={preset.name} className="h-full w-full object-cover" />
                      <div className="absolute inset-x-0 bottom-0 bg-black/60 p-0.5 text-center text-[8px] font-semibold text-white truncate">
                        {preset.name}
                      </div>
                      {selectedImage === preset.file && !customImageFile && (
                        <div className="absolute right-1 top-1 rounded-full bg-[#ef4444] p-0.5 text-white">
                          <Check className="h-2 w-2 stroke-[4]" />
                        </div>
                      )}
                    </button>
                  ))}
                </div>

                {/* Image Drop Zone */}
                <input
                  id="image-upload-input"
                  type="file"
                  accept="image/*,.jpg,.jpeg,.png,.webp,.gif,.bmp,.tiff"
                  onChange={handleImageChange}
                  className="hidden"
                />
                <div
                  onDragOver={handleDragOverImg}
                  onDragLeave={handleDragLeaveImg}
                  onDrop={handleDropImg}
                  onClick={triggerImageUpload}
                  className={`relative flex h-32 cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed transition-all p-3 ${
                    dragActiveImg
                      ? 'border-[#ef4444] bg-[#ef4444]/10'
                      : 'border-[#1f2937] bg-[#111827]/80 hover:border-[#ef4444]/45 hover:bg-[#111827]'
                  }`}
                >
                  {selectedImageThumb ? (
                    <div className="flex items-center gap-3 w-full">
                      <img src={selectedImageThumb} alt="Selected" className="h-20 w-16 rounded-lg object-cover border border-[#ef4444]/30 shrink-0" />
                      <div className="text-left overflow-hidden">
                        <span className="rounded bg-[#ef4444]/20 px-1.5 py-0.5 text-[10px] text-[#ef4444] font-bold">Đã chọn ảnh</span>
                        <p className="text-xs text-white font-semibold truncate mt-1">{selectedImage}</p>
                        <p className="text-[10px] text-slate-500 mt-0.5">Click hoặc kéo thả ảnh khác để đổi</p>
                      </div>
                    </div>
                  ) : (
                    <>
                      <Upload className="h-8 w-8 text-[#ef4444]" />
                      <span className="mt-1 text-xs font-semibold text-white">Tải lên Ảnh của riêng bạn</span>
                      <span className="text-[10px] text-slate-500 font-medium text-slate-400">Có thể lấy ảnh từ bất kỳ thư mục nào</span>
                    </>
                  )}
                </div>
              </div>

              {/* Motion or Video Choreography Reference - Always visible for all AI models */}
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-wider text-slate-300 flex items-center gap-1">
                  <span>2. Video Vũ Đạo / Chuyển Động Gốc (Motion Target)</span>
                  <span className="text-red-500">*</span>
                </label>

                {/* Preset Motion list */}
                <div className="space-y-1.5 max-h-[140px] overflow-y-auto pr-1">
                  {PRESET_MOTIONS.map((motionItem) => (
                    <button
                      id={`btn-preset-mot-${motionItem.id}`}
                      key={motionItem.id}
                      type="button"
                      onClick={() => {
                        setSelectedMotion(motionItem.file);
                        setCustomMotionFile(null);
                      }}
                      className={`w-full flex items-center justify-between rounded-xl p-2.5 text-xs text-left border transition-all ${
                        selectedMotion === motionItem.file && !customMotionFile
                          ? 'border-[#ef4444] bg-[#ef4444]/10 text-white shadow-[0_0_8px_rgba(239,68,68,0.2)]'
                          : 'border-[#1f2937] bg-[#111827]/80 text-slate-400 hover:bg-[#111827]'
                      }`}
                    >
                      <div className="flex items-center gap-2">
                        <Video className="h-4 w-4 text-[#ef4444] shrink-0" />
                        <div>
                          <p className="font-semibold">{motionItem.name}</p>
                          <p className="text-[10px] text-slate-500">{motionItem.desc}</p>
                        </div>
                      </div>
                      {selectedMotion === motionItem.file && !customMotionFile && (
                        <span className="rounded-full bg-[#ef4444] p-1 text-white shrink-0">
                          <Check className="h-2 w-2 stroke-[3]" />
                        </span>
                      )}
                    </button>
                  ))}
                </div>

                {/* Video Drag Drop Zone */}
                <input
                  id="video-upload-input"
                  type="file"
                  accept="video/*,video/mp4,video/quicktime,video/x-matroska,video/x-msvideo,video/webm,.mp4,.mov,.avi,.mkv,.webm,.wmv,.3gp,.flv"
                  onChange={handleVideoChange}
                  className="hidden"
                />
                <div
                  onDragOver={handleDragOverVid}
                  onDragLeave={handleDragLeaveVid}
                  onDrop={handleDropVid}
                  onClick={triggerVideoUpload}
                  className={`relative flex h-28 cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed transition-all p-4 ${
                    dragActiveVid
                      ? 'border-[#ef4444] bg-[#ef4444]/10 shadow-[0_0_15px_rgba(239,68,68,0.3)]'
                      : 'border-[#1f2937] bg-[#111827]/80 hover:border-[#ef4444] hover:bg-[#111827] hover:shadow-[0_0_12px_rgba(239,68,68,0.15)]'
                  }`}
                >
                  {customMotionFile ? (
                    <div className="flex items-center gap-3 w-full text-left">
                      <div className="relative h-20 w-28 rounded-lg overflow-hidden border border-emerald-500/30 shrink-0 bg-black">
                        <video
                          src={URL.createObjectURL(customMotionFile)}
                          className="h-full w-full object-cover"
                          autoPlay
                          loop
                          muted
                          playsInline
                        />
                        <div className="absolute top-1 left-1 bg-emerald-500 text-black text-[7px] font-bold px-1 py-0.5 rounded uppercase tracking-wider scale-90 origin-top-left">
                          VIDEO GỐC
                        </div>
                      </div>
                      <div className="overflow-hidden">
                        <span className="rounded bg-emerald-500/20 border border-emerald-500/30 px-2 py-0.5 text-[9px] text-emerald-400 font-bold uppercase tracking-wider">
                          ✓ ĐÃ CHỌN THÀNH CÔNG
                        </span>
                        <p className="text-xs text-white font-semibold truncate mt-1 max-w-[180px]">{selectedMotion}</p>
                        <p className="text-[10px] text-slate-400">Bấm hoặc kéo thả video khác từ Desktop để thay đổi</p>
                      </div>
                    </div>
                  ) : (
                    <div className="flex flex-col items-center justify-center text-center space-y-1">
                      <div className="rounded-full bg-[#ef4444]/10 p-2 border border-[#ef4444]/20">
                        <Upload className="h-6 w-6 text-[#ef4444]" />
                      </div>
                      <span className="text-xs font-bold text-white tracking-wide uppercase text-red-400">
                        📁 Tải Lên Video Từ Máy Tính / Desktop
                      </span>
                      <p className="text-[10px] text-slate-300 px-3 font-medium leading-relaxed">
                        Bấm vào đây để chọn tệp từ bất kỳ thư mục nào (Desktop, Tải về, Video, v.v...)
                      </p>
                      <span className="text-[9px] text-slate-500">Hỗ trợ tất cả định dạng .mp4, .mov, .avi, .webm</span>
                    </div>
                  )}
                </div>
              </div>

              {/* Audio / Script section - ALWAYS ACTIVE for all models so any model can map photo, video, and audio + lip-sync like a singer! */}
              {true && (
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-wider text-slate-300 flex flex-col gap-1">
                    <div className="flex items-center gap-1">
                      <span>3. Âm Thanh / Nhạc Hát Nhép (Singer Lip-Sync Audio)</span>
                      <span className="text-red-500">*</span>
                    </div>
                    <span className="text-[10px] text-yellow-500 font-medium normal-case tracking-normal">
                      ✨ Kích hoạt chế độ ghép ảnh + video + hát nhép khớp với nhạc, biểu cảm ca sĩ cho tất cả model!
                    </span>
                  </label>
                  
                  {/* Preset Audio choices */}
                  <div className="space-y-1.5">
                    {PRESET_AUDIOS.map((aud) => (
                      <button
                        id={`btn-preset-aud-${aud.id}`}
                        key={aud.id}
                        type="button"
                        onClick={() => {
                          setSelectedAudio(aud.file);
                          setCustomAudioFile(null);
                        }}
                        className={`w-full flex items-center justify-between rounded-xl p-2.5 text-xs text-left border transition-all ${
                          selectedAudio === aud.file && !customAudioFile
                            ? 'border-[#ef4444] bg-[#ef4444]/10 text-white'
                            : 'border-[#1f2937] bg-[#111827]/80 text-slate-400 hover:bg-[#111827]'
                        }`}
                      >
                        <div>
                          <p className="font-semibold">{aud.name}</p>
                          <p className="text-[10px] text-slate-500">{aud.desc}</p>
                        </div>
                        {selectedAudio === aud.file && !customAudioFile && (
                          <span className="rounded-full bg-[#ef4444] p-0.5 text-white">
                            <Check className="h-3 w-3" />
                          </span>
                        )}
                      </button>
                    ))}
                  </div>

                  {/* Prompt Text input alternative */}
                  <div className="space-y-1">
                    <span className="text-[10px] text-slate-500 uppercase tracking-widest block font-bold">Hoặc Nhập Đoạn Văn Thuyết MC Bản Tin:</span>
                    <textarea
                      id="text-prompt-textarea"
                      rows={2}
                      value={promptText}
                      onChange={(e) => {
                        setPromptText(e.target.value);
                        setSelectedAudio('Văn_Bản_Thuyết_Minh_Tự_Động.mp3');
                      }}
                      placeholder="Nhập nội dung để MC AI tự đọc và chuyển sang nhép miệng cực chuẩn..."
                      className="w-full rounded-xl border border-[#1f2937] bg-[#111827] p-2.5 text-xs text-white placeholder-slate-500 focus:border-[#ef4444] focus:outline-none"
                    />
                  </div>
                </div>
              )}
            </div>

            {/* RIGHT COLUMN: CONFIGURATION & CREDITS */}
            <div className="space-y-5 rounded-2xl bg-[#111827] p-4 border border-[#1f2937]">
              <h4 className="text-xs font-bold uppercase tracking-wider text-white flex items-center gap-1 border-b border-[#1f2937] pb-2">
                <Sliders className="h-4 w-4 text-[#ef4444]" />
                <span>Cấu Hình Tham Số Kết Xuất Video</span>
              </h4>

              {/* Model Choice */}
              <div className="space-y-1">
                <span className="text-xs font-semibold text-slate-300">Chọn Model Kết Nối Chuyển Động:</span>
                <select
                  id="select-model-type"
                  value={modelType}
                  onChange={(e) => setModelType(e.target.value)}
                  className="w-full rounded-xl border border-[#1f2937] bg-[#0a0a0a] py-2 px-3 text-xs md:text-sm text-white focus:border-[#ef4444] focus:outline-none"
                >
                  <option value="model-dance-v8">AI Dancing Unlimited Frame Interpolation v8.0</option>
                  <option value="model-motion-turbo">MaxMotion Temporal Stitcher Turbo v2.5</option>
                  <option value="model-deepswap-v4">DeepSwap FaceAligner Premium v4.2</option>
                </select>
              </div>

              {/* Duration Select */}
              <div className="space-y-2">
                <span className="text-xs font-semibold text-slate-300 flex items-center justify-between">
                  <span>Thời lượng Video Kết Đầu Ra:</span>
                  {duration === 3600 && (
                    <span className="rounded bg-yellow-400/10 border border-yellow-500/40 px-1.5 py-0.2 text-[10px] text-yellow-500 font-bold animate-pulse">
                      Độ dài Vô hạn ♾️ Activated
                    </span>
                  )}
                </span>
                <div className="grid grid-cols-3 gap-1.5">
                  {[
                    { val: 3, label: '3 Giây ⚡' },
                    { val: 15, label: '15 Giây' },
                    { val: 30, label: '30 Giây' },
                    { val: 60, label: '1 Phút' },
                    { val: 300, label: '5 Phút' },
                    { val: 3600, label: 'Vô Hạn ♾️' }
                  ].map((dur) => {
                    const isDisabled = !tool.isUnlimited && dur.val > 60;
                    return (
                      <button
                        id={`btn-dur-select-${dur.val}`}
                        key={dur.val}
                        type="button"
                        disabled={isDisabled}
                        onClick={() => setDuration(dur.val)}
                        className={`rounded-xl py-2 text-xs font-bold border transition-all text-center ${
                          isDisabled
                            ? 'opacity-30 cursor-not-allowed bg-[#0a0a0a] border-[#1f2937] text-slate-600'
                            : duration === dur.val
                              ? 'bg-[#ef4444] text-white border-[#ef4444] shadow-[0_0_10px_rgba(239,68,68,0.3)]'
                              : 'bg-[#0a0a0a] border border-[#1f2937] text-slate-300 hover:border-[#ef4444]/50 hover:text-white'
                        }`}
                      >
                        {dur.label}
                      </button>
                    );
                  })}
                </div>
                {duration === 3600 && (
                  <div className="rounded-xl bg-[#0a0a0a]/60 border border-[#1f2937] p-2.5 text-[11px] text-slate-400 leading-relaxed flex gap-2">
                    <Info className="h-4 w-4 text-[#ef4444] shrink-0 mt-0.5" />
                    <div>
                      <strong className="text-white block mb-0.5">Kỹ thuật Nối Ghép Vô Hạn:</strong>
                      Hệ thống chia nhỏ âm thanh và chuyển động thành các chuỗi block 20s, sau đó dùng thuật toán 
                      <strong> Temporal Continuity Mesh Alignment</strong> để kết nối liên tục, đảm bảo video dài bao nhiêu cũng mượt mà, không giật lag hay lệch phom.
                    </div>
                  </div>
                )}
              </div>

              {/* Resolution select */}
              <div className="space-y-1.5">
                <span className="text-xs font-semibold text-slate-300">Độ Phân Giải Kết Xuất:</span>
                <div className="flex gap-2">
                  {[
                    { id: '720p', label: '720p HD' },
                    { id: '1080p', label: '1080p Full HD' },
                    { id: '4k', label: '4K UltraHD (Làm nét)' }
                  ].map((res) => (
                    <button
                      id={`btn-res-select-${res.id}`}
                      key={res.id}
                      type="button"
                      onClick={() => setResolution(res.id)}
                      className={`flex-1 rounded-xl py-1.5 text-xs font-bold border text-center transition-all ${
                        resolution === res.id
                          ? 'bg-[#ef4444]/10 border-[#ef4444] text-white shadow-[0_0_8px_rgba(239,68,68,0.2)]'
                          : 'bg-[#0a0a0a] border border-[#1f2937] text-slate-400 hover:text-white hover:border-[#ef4444]/40'
                      }`}
                    >
                      {res.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Advanced expandable parameters */}
              <div className="border-t border-[#1f2937] pt-2">
                <button
                  id="btn-toggle-advanced-params"
                  type="button"
                  onClick={() => setAdvancedOpen(!advancedOpen)}
                  className="flex w-full items-center justify-between text-xs font-bold text-slate-400 hover:text-slate-200"
                >
                  <span>Cài đặt tham số nâng cao</span>
                  <span>{advancedOpen ? '▲' : '▼'}</span>
                </button>

                <AnimatePresence>
                  {advancedOpen && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      className="mt-2 space-y-3 pt-2 overflow-hidden"
                    >
                      <div className="space-y-1">
                        <span className="text-[10px] text-slate-400 uppercase font-bold tracking-wider block">Độ mượt nối phân đoạn (Temporal Smoothing):</span>
                        <div className="flex gap-1.5">
                          {['low', 'standard', 'max'].map((s) => (
                            <button
                              id={`btn-temp-smooth-${s}`}
                              key={s}
                              type="button"
                              onClick={() => setTemporalStrength(s)}
                              className={`flex-1 rounded-lg py-1 text-[10px] uppercase font-bold border ${
                                temporalStrength === s
                                  ? 'bg-[#ef4444] text-white border-[#ef4444]'
                                  : 'bg-[#0a0a0a] border border-[#1f2937] text-slate-500'
                              }`}
                            >
                              {s}
                            </button>
                          ))}
                        </div>
                      </div>

                      <div className="flex items-center justify-between py-1 border-t border-[#1f2937]/50">
                        <span className="text-[10px] text-slate-400 uppercase font-bold tracking-wider">Tự động Fit Chuẩn Dáng Người:</span>
                        <input
                          id="toggle-fit-body-checkbox"
                          type="checkbox"
                          checked={fitBody}
                          onChange={(e) => setFitBody(e.target.checked)}
                          className="h-4 w-4 rounded border-slate-700 bg-[#0a0a0a] text-[#ef4444] focus:ring-[#ef4444]"
                        />
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Cost Summary & Actions */}
              <div className="border-t border-[#1f2937] pt-3 space-y-3">
                <div className="flex items-center justify-between text-xs font-semibold">
                  <span className="text-slate-400">Tài Khoản Hiện Có:</span>
                  <span className="font-mono text-slate-200">{userCredits.toLocaleString()} Credits</span>
                </div>
                <div className="flex items-center justify-between text-sm font-bold">
                  <span className="text-white">Chi phí khởi tạo AI:</span>
                  <span className="font-mono text-yellow-400 flex items-center gap-1">
                    <Zap className="h-4 w-4 text-yellow-500 fill-yellow-500/20" />
                    {getCreditsCost().toLocaleString()} Credits
                  </span>
                </div>

                {!isCreditsSufficient && (
                  <div className="rounded-xl bg-red-950/20 border border-red-900/40 p-2.5 text-xs text-red-400 leading-relaxed flex gap-2">
                    <AlertTriangle className="h-5 w-5 text-red-400 shrink-0" />
                    <div>
                      <strong className="block">Số dư không đủ!</strong>
                      Bạn cần nạp thêm credits để chạy kết xuất video không giới hạn này. Bấm nạp ở góc trên màn hình.
                    </div>
                  </div>
                )}

                <button
                  id="btn-trigger-render-video"
                  type="submit"
                  disabled={!isCreditsSufficient}
                  className={`w-full flex items-center justify-center gap-2 rounded-xl py-3 text-sm font-bold transition-all ${
                    isCreditsSufficient
                      ? 'bg-[#ef4444] text-white shadow-[0_4px_20px_rgba(239,68,68,0.4)] hover:bg-red-500 hover:scale-[1.01]'
                      : 'bg-[#111827] border border-[#1f2937] text-slate-600 cursor-not-allowed'
                  }`}
                >
                  <Cpu className="h-5 w-5 text-yellow-500 animate-spin-slow" />
                  <span>Bắt Đầu Kết Xuất Video {duration === 3600 ? 'Vô Hạn ♾️' : ''}</span>
                </button>

                <p className="text-[10px] text-slate-500 text-center leading-relaxed">
                  Bấm kết xuất tức là bạn chấp nhận mọi điều khoản sử dụng. Hệ thống xử lý hoàn toàn tự động, kết quả được lưu trữ tại tab <strong>Lịch Sử</strong>.
                </p>
              </div>
            </div>

          </div>
        </form>
      </motion.div>
    </div>
  );
}
