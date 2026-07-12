import { AITool, SongCoverStyle } from '../types';

export const AI_TOOLS: AITool[] = [
  {
    id: 'motion-bg-v8',
    title: 'AI Copy Chuyển Động Dùng Nền Ảnh v8.0',
    category: 'video',
    version: 'v8.0',
    durationText: 'Hỗ trợ Độ dài Vô hạn 🚀',
    description: 'Sao chép chuyển động vũ đạo từ video nguồn và áp dụng lên nhân vật mới trên nền ảnh tĩnh. Thuật toán v8.0 giữ phom dáng chuẩn, không méo hình, hỗ trợ ghép chuyển động dài tùy ý.',
    previewUrl: 'https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?w=500&auto=format&fit=crop&q=60',
    buttonLabel: 'Tạo Video',
    isUnlimited: true,
    popular: true
  },
  {
    id: 'motion-group-v8',
    title: 'AI Copy Chuyển Động Nhóm - Dùng Nền Ảnh v8.0',
    category: 'video',
    version: 'v8.0',
    durationText: 'Hỗ trợ Độ dài Vô hạn 🚀',
    description: 'Sao chép chuyển động của nhiều người cùng lúc từ video mẫu. Thích hợp cho nhảy cover nhóm, flashmob trên nền cảnh tùy chọn mà không lo giới hạn thời gian.',
    previewUrl: 'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=500&auto=format&fit=crop&q=60',
    buttonLabel: 'Tạo Video Nhóm',
    isUnlimited: true,
    popular: true
  },
  {
    id: 'char-replace-video',
    title: 'AI Thay Thế Nhiều Nhân Vật Trong Video',
    category: 'swap',
    version: 'v3.5',
    durationText: 'Hỗ trợ Độ dài Vô hạn 🚀',
    description: 'Tự động nhận diện và thay thế hàng loạt nhân vật trong video bằng nhân vật 3D, anime hoặc người mẫu ảo khác với tính nhất quán cao qua từng frame hình dài.',
    previewUrl: 'https://images.unsplash.com/photo-1536240478700-b869070f9279?w=500&auto=format&fit=crop&q=60',
    buttonLabel: 'Thay Thế Nhân Vật',
    isUnlimited: true,
    popular: true
  },
  {
    id: 'motion-transform-4img',
    title: 'AI Copy Chuyển Động + Biến Hình 4 Ảnh v7.0',
    category: 'video',
    version: 'v7.0',
    durationText: '20s - Vô hạn',
    description: 'Kết hợp copy chuyển động nhảy và chuyển đổi mượt mà giữa 4 ảnh nhân vật tham chiếu khác nhau. Tạo hiệu ứng đổi trang phục hoặc đổi người liên tục theo nhịp nhạc.',
    previewUrl: 'https://images.unsplash.com/photo-1509631179647-0177331693ae?w=500&auto=format&fit=crop&q=60',
    buttonLabel: 'Tạo Video Biến Hình',
    isUnlimited: true
  },
  {
    id: 'motion-3ref-v6',
    title: 'AI Copy Chuyển Động 3 Ảnh Tham Chiếu v6.0',
    category: 'video',
    version: 'v6.0',
    durationText: '20s - Vô hạn',
    description: 'Sử dụng 3 góc chụp của nhân vật (trước, nghiêng, sau) để tạo video chuyển động nhảy 360 độ siêu thực, giảm thiểu góc chết và lỗi dựng hình ở phần lưng.',
    previewUrl: 'https://images.unsplash.com/photo-1518837695005-2083093ee35b?w=500&auto=format&fit=crop&q=60',
    buttonLabel: 'Dựng Chuyển Động',
    isUnlimited: true
  },
  {
    id: 'mask-sunglass-dance',
    title: 'AI Nhảy Nền Ảnh Cho Nhân Vật Đeo Khẩu Trang, Kính Râm',
    category: 'video',
    version: 'v5.2',
    durationText: '20s - Vô hạn',
    description: 'Thuật toán chuyên biệt nhận dạng chính xác khuôn mặt khi đeo phụ kiện (kính, khẩu trang, mũ), bảo toàn nét ngầu và thần thái chuyển động của nhân vật gốc.',
    previewUrl: 'https://images.unsplash.com/photo-1502784444187-359ac186c5bb?w=500&auto=format&fit=crop&q=60',
    buttonLabel: 'Tạo Video Khẩu Trang',
    isUnlimited: true
  },
  {
    id: 'motion-bg-video-v1',
    title: 'AI Nhảy Với Nền Từ Video v1',
    category: 'video',
    version: 'v1.0',
    durationText: 'Độ dài vô hạn',
    description: 'Tách nhân vật từ ảnh và đưa vào nhảy trực tiếp trên nền một video động khác, giữ nguyên hiệu ứng chuyển động camera và ánh sáng nền của video gốc.',
    previewUrl: 'https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?w=500&auto=format&fit=crop&q=60',
    buttonLabel: 'Tạo Video Nền Động',
    isUnlimited: true
  },
  {
    id: 'upscale-x2-4k',
    title: 'AI Làm nét x2 + Tăng độ phân giải video Lên 4K 2K',
    category: 'creative',
    version: 'v3.0',
    durationText: 'Không giới hạn thời gian',
    description: 'Tải lên video mờ, vỡ hạt để làm nét, khử nhiễu và nâng cấp độ phân giải lên 2K/4K siêu thực. Thuật toán bù đắp chi tiết tóc, sợi vải, da mặt.',
    previewUrl: 'https://images.unsplash.com/photo-1461151304267-38535e780c79?w=500&auto=format&fit=crop&q=60',
    buttonLabel: 'Nâng Cấp Video',
    isUnlimited: true,
    popular: true
  },
  {
    id: 'review-fashion-swap',
    title: 'AI Thay Nhân Vật + Copy Video Review Thời Trang',
    category: 'swap',
    version: 'v2.5',
    durationText: 'Không giới hạn 🎬',
    description: 'Thay thế người mẫu trong các video review quần áo bằng người mẫu của bạn nhưng giữ nguyên trang phục thời trang đang mặc và dáng đi catwalk.',
    previewUrl: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?w=500&auto=format&fit=crop&q=60',
    buttonLabel: 'Clone Review Thời Trang',
    isUnlimited: true
  },
  {
    id: 'ad-video-swap-v3',
    title: 'AI Thay Nhân Vật + Copy Video Quảng Cáo v3.0',
    category: 'swap',
    version: 'v3.0',
    durationText: 'Không giới hạn',
    description: 'Tạo hàng loạt video quảng cáo bán hàng chuyên nghiệp bằng cách thay thế khuôn mặt, vóc dáng của KOLs nước ngoài thành gương mặt Việt Nam/KOLs độc quyền.',
    previewUrl: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=500&auto=format&fit=crop&q=60',
    buttonLabel: 'Tạo Quảng Cáo',
    isUnlimited: true,
    popular: true
  },
  {
    id: 'face-swap-video-v2',
    title: 'AI Thay Đổi Gương Mặt Cho Video v2.0',
    category: 'swap',
    version: 'v2.0',
    durationText: 'Thời lượng vô hạn 🎭',
    description: 'Công nghệ Deepfake Deep-Swap siêu mượt, tự động tracking góc nghiêng, biểu cảm nháy mắt, cười nói mà không bị lệch hay lem viền khuôn mặt.',
    previewUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=500&auto=format&fit=crop&q=60',
    buttonLabel: 'Thay Gương Mặt',
    isUnlimited: true
  },
  {
    id: 'outfit-swap-video-v2',
    title: 'AI Thay Đổi Trang Phục Cho Video v2.0',
    category: 'swap',
    version: 'v2.0',
    durationText: 'Thời lượng vô hạn 👗',
    description: 'Thay đổi mẫu quần áo, váy vóc của nhân vật trong video sang trang phục thiết kế mới mà vẫn giữ nguyên chuyển động cơ thể và độ rũ tự nhiên của vải.',
    previewUrl: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=500&auto=format&fit=crop&q=60',
    buttonLabel: 'Đổi Trang Phục',
    isUnlimited: true
  },
  {
    id: 'lipsync-voice-clone',
    title: 'AI Nhép Miệng Theo Âm Thanh Cho Video + Clone Voice',
    category: 'audio',
    version: 'v4.0',
    durationText: 'Độ dài Vô hạn 🎙️',
    description: 'Đồng bộ chuyển động môi của nhân vật trong video trùng khớp hoàn toàn với một file âm thanh nói hoặc hát bất kỳ, kèm tính năng nhân bản giọng nói tự nhiên.',
    previewUrl: 'https://images.unsplash.com/photo-1478737270239-2f02b77fc618?w=500&auto=format&fit=crop&q=60',
    buttonLabel: 'Khớp Giọng & Nhép Miệng',
    isUnlimited: true,
    popular: true
  },
  {
    id: 'podcast-from-image-v2',
    title: 'Tạo video Bán Hàng, Podcast từ Ảnh + Thuyết Minh v2.0',
    category: 'creative',
    version: 'v2.0',
    durationText: 'Vô hạn độ dài 📣',
    description: 'Biến một bức ảnh chân dung tĩnh thành một MC, diễn giả, hoặc nhân vật livestream thuyết trình nói năng lưu loát, chớp mắt, biểu cảm đầu cổ cực kỳ chân thực.',
    previewUrl: 'https://images.unsplash.com/photo-1478737270239-2f02b77fc618?w=500&auto=format&fit=crop&q=60',
    buttonLabel: 'Tạo Podcast / MC',
    isUnlimited: true,
    popular: true
  },
  {
    id: 'singing-avatar-v2',
    title: 'Tạo video Ca Hát từ Ảnh + Âm Thanh v2.0',
    category: 'creative',
    version: 'v2.0',
    durationText: 'Vô hạn độ dài 🎵',
    description: 'Tải lên một ảnh chân dung và một file nhạc hát, AI sẽ tạo video ca sĩ đang hát nhép cực sung, nhấp nháy mắt, lắc lư theo giai điệu bài hát.',
    previewUrl: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=500&auto=format&fit=crop&q=60',
    buttonLabel: 'Dựng Ca Sĩ Ảo',
    isUnlimited: true
  },
  {
    id: 'bypass-tiktok-ads',
    title: 'AI Thay Đổi Nền Cho Video - Vượt Kiểm Duyệt Tiktok Ads',
    category: 'swap',
    version: 'v1.8',
    durationText: 'Không giới hạn 🛡️',
    description: 'Tách nền video gốc và chèn nền sáng tạo mới để lách luật bản quyền, vượt kiểm duyệt lặp lại nội dung của TikTok, Facebook Ads, Reels cực kỳ hiệu quả.',
    previewUrl: 'https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?w=500&auto=format&fit=crop&q=60',
    buttonLabel: 'Lách Bản Quyền Nền',
    isUnlimited: true
  },
  {
    id: 'swap-face-photo-v2',
    title: 'AI Hoán Đổi Gương Mặt Cho Ảnh v2.0',
    category: 'image',
    version: 'v2.0',
    durationText: 'Tạo ảnh tức thì',
    description: 'Ghép mặt của bạn vào bất kỳ ảnh mẫu chụp sẵn nào (người mẫu vest, váy cưới, ảnh kỷ yếu) với độ ăn khớp ánh sáng và màu da hoàn hảo.',
    previewUrl: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=500&auto=format&fit=crop&q=60',
    buttonLabel: 'Ghép Mặt Ảnh',
    isUnlimited: false
  },
  {
    id: 'model-product-photo',
    title: 'AI Tạo Ảnh Người Mẫu Giới Thiệu Sản Phẩm',
    category: 'image',
    version: 'v1.5',
    durationText: 'Tạo ảnh tức thì',
    description: 'Chỉ cần tải lên ảnh quần áo treo trên móc hoặc ma-nơ-canh, AI sẽ tự tạo ra người mẫu thật đang mặc trang phục đó ở bất kỳ bối cảnh đường phố sang chảnh nào.',
    previewUrl: 'https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?w=500&auto=format&fit=crop&q=60',
    buttonLabel: 'Tạo Mẫu Sản Phẩm',
    isUnlimited: false
  },
  {
    id: 'upscale-photo-2k',
    title: 'AI Làm Nét Ảnh - Nâng Chất Lượng Ảnh 2K/4K',
    category: 'image',
    version: 'v2.4',
    durationText: 'Tạo ảnh tức thì',
    description: 'Phục chế những bức ảnh cũ, nhòe, mờ thành ảnh siêu sắc nét với độ phân giải cao, tái tạo chi tiết lỗ chân lông, sợi mi mắt.',
    previewUrl: 'https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=500&auto=format&fit=crop&q=60',
    buttonLabel: 'Nâng Cực Nét Ảnh',
    isUnlimited: false
  },
  {
    id: 'cover-music-remix',
    title: 'AI Cover Bài Hát Theo Phong Cách Remix',
    category: 'music',
    version: 'v2.0',
    durationText: 'Thời lượng vô hạn ⚡',
    description: 'Tải lên một file âm thanh hát hoặc bài hát gốc, AI tách vocal và hòa âm phối khí lại theo phong cách nhạc sàn, Vinahouse, Remix cực kỳ sôi động.',
    previewUrl: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=500&auto=format&fit=crop&q=60',
    buttonLabel: 'Phối Remix',
    isUnlimited: true,
    popular: true
  },
  {
    id: 'cover-music-lofi',
    title: 'AI Cover Lại Bài Hát Theo Phong Cách Lo-Fi lãng mạn',
    category: 'music',
    version: 'v2.0',
    durationText: 'Thời lượng vô hạn ☕',
    description: 'Chuyển bài hát bất kỳ sang giai điệu Lo-Fi nhẹ nhàng, ấm áp, kèm hiệu ứng đĩa than, tiếng mưa rơi mộc mạc thư giãn.',
    previewUrl: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=500&auto=format&fit=crop&q=60',
    buttonLabel: 'Phối Lo-Fi',
    isUnlimited: true
  },
  {
    id: 'cover-music-edm',
    title: 'AI Cover Lại Bài Hát Theo Phong Cách EDM sôi động',
    category: 'music',
    version: 'v2.1',
    durationText: 'Thời lượng vô hạn 🎆',
    description: 'Khoác màu áo mới cho bài hát bằng bản phối EDM hiện đại, nhịp bass dồn dập phù hợp làm nhạc nền cho các video nhảy triệu view.',
    previewUrl: 'https://images.unsplash.com/photo-1483412033650-1015ddeb83d1?w=500&auto=format&fit=crop&q=60',
    buttonLabel: 'Phối EDM',
    isUnlimited: true
  },
  {
    id: 'cover-music-acoustic',
    title: 'AI Cover Lại Bài Hát Theo Phong Cách Acoustic mộc mạc',
    category: 'music',
    version: 'v1.9',
    durationText: 'Thời lượng vô hạn 🎸',
    description: 'Chuyển bài hát sang phiên bản acoustic êm đềm với tiếng đệm đàn Guitar gỗ hoặc Piano mộc mạc, tôn vinh giọng hát mộc mộc của ca sĩ.',
    previewUrl: 'https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?w=500&auto=format&fit=crop&q=60',
    buttonLabel: 'Phối Acoustic',
    isUnlimited: true
  }
];

export const SONG_COVER_STYLES: SongCoverStyle[] = [
  { id: 'remix', name: 'Remix Vinahouse', description: 'Bass đập cực căng, nhịp nhanh dồn dập làm sáng bừng sân khấu' },
  { id: 'lofi', name: 'Lo-Fi Chillout', description: 'Giai điệu nhẹ nhàng, ấm áp có tiếng mưa rơi lãng mạn' },
  { id: 'drill', name: 'UK Drill / Trap', description: 'Giai điệu u tối, tiếng bass trượt sâu, phong cách đường phố hiphop' },
  { id: 'rock', name: 'Rock Ballad', description: 'Guitar điện gào thét kết hợp nhịp trống hào hùng, mạnh mẽ' },
  { id: 'edm', name: 'Future Bass / EDM', description: 'Điện tử hiện đại, synth sướng tai thích hợp vũ đạo bùng nổ' },
  { id: 'acoustic', name: 'Acoustic Guitar/Piano', description: 'Mộc mạc, yên bình thích hợp cho hát live sâu lắng' },
  { id: 'study', name: 'Nhạc Học Tập / Lofi Study', description: 'Không lời, tập trung tối đa tư duy, nhịp nhàng thư giãn' },
  { id: 'jazz', name: 'Jazz Lounge', description: 'Sang trọng, hoài cổ với kèn saxphone và piano réo rắt' },
  { id: 'tiktok', name: 'TikTok Viral Speedup', description: 'Được tăng tốc độ, nâng tone giọng lôi cuốn thịnh hành trên xu hướng' }
];

export const MODEL_LIST = [
  { id: 'model-dance-v8', name: 'AI Dancing Premium v8.0 (Tốt nhất cho nhảy dài)', desc: 'Hỗ trợ ghép nối temporal consistency, giữ nét khuôn mặt ổn định với độ dài video không giới hạn.' },
  { id: 'model-motion-turbo', name: 'MaxMotion Turbo v2.5 (Tốc độ cao)', desc: 'Xử lý kết xuất cực nhanh, phù hợp cho video ngắn 15s-60s hoặc render nháp nhanh chóng.' },
  { id: 'model-deepswap-v4', name: 'DeepSwap HighFidelity v4.2 (Chuyên Face Swap)', desc: 'Nhận dạng góc mặt 3D, tối ưu hóa biểu cảm nháy mắt, nói tự nhiên không lệch viền.' },
  { id: 'model-music-synthesis', name: 'AudioSynth Pro v3.0 (Chuyên Phối Nhạc & Cover)', desc: 'Tách vocal sạch sẽ bằng AI và sinh bản phối nhạc cụ chuẩn xác theo nhịp độ.' }
];
