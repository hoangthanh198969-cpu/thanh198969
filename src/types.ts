export interface AITool {
  id: string;
  title: string;
  category: 'all' | 'video' | 'image' | 'audio' | 'swap' | 'creative' | 'music';
  version: string;
  durationText: string;
  description: string;
  previewUrl: string;
  buttonLabel: string;
  isUnlimited: boolean;
  popular?: boolean;
}

export type TaskStatus = 'queue' | 'processing' | 'completed' | 'failed';

export interface GenerationTask {
  id: string;
  toolId: string;
  toolTitle: string;
  status: TaskStatus;
  progress: number;
  duration: number; // in seconds, e.g. 20, 60, 3600 (unlimited)
  isUnlimited: boolean;
  resolution: string;
  createdAt: string;
  outputUrl?: string;
  currentStep: string;
  timeRemaining: number; // in seconds
  sourceImageName?: string;
  sourceImageThumb?: string;
  sourceVideoName?: string;
  sourceVideoUrl?: string;
  audioName?: string;
  aspectRatio: string;
}

export interface UserProfile {
  email: string;
  credits: number;
  tier: 'Free' | 'Pro' | 'Unlimited VIP';
  renderedHours: number;
  activeRenders: number;
}

export interface SongCoverStyle {
  id: string;
  name: string;
  description: string;
  popular?: boolean;
}
