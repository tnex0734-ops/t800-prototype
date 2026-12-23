export type DeliverableView = 'home' | 'instagram' | 'navigation';

export type ModuleId =
  | 'sell'
  | 'chats'
  | 'orders'
  | 'customers'
  | 'marketing'
  | 'reports'
  | 'team'
  | 'setup';

export type NavGroup = 'work' | 'manage';

export interface ModuleItem {
  id: ModuleId;
  label: string;
  group: NavGroup;
  badgeCount?: number;
  badgeLabel?: string;
  description: string;
}

export interface TeamMemberXp {
  id: 'arun' | 'mohan' | 'nehha';
  name: string;
  role: string;
  xp: number;
}

export interface WaitingBreakdownItem {
  id: 'chats' | 'approvals' | 'followups';
  label: string;
  count: number;
  moduleId?: ModuleId;
}

export interface CustomerConversationTask {
  id: string;
  channel: 'Instagram DM';
  handle: string;
  message: string;
}

export interface ReplySuggestion {
  id: string;
  intentLabel: string;
  text: string;
}

export type DeckCardId = 'priya' | 'unseen-1' | 'unseen-2';

export interface WatchedBrandItem {
  handle: '@brand_one' | '@brand_two';
  status: 'Watching';
  monogram: 'B1' | 'B2';
  description: 'Tracked reference handle';
  markerAsset: string;
}

export interface ProductPhotoItem {
  id: string;
  src: string;
  shortLabel: string;
  alt: string;
}

export interface BrandWatchConfig {
  focuses: string[];
  otherFocusText?: string;
  notes: string;
}

export interface ReviewChecklistState {
  photos: boolean;
  caption: boolean;
  hashtags: boolean;
  schedule: boolean;
}

export interface ScheduledPostItem {
  id: string;
  productName: string;
  scheduleLabel: string;
  formatLabel: string;
  photoCount: number;
  hashtagCount: number;
  captionText?: string | null;
  hashtagNames?: string[] | null;
}

export interface InstagramAccountMetrics {
  followers: number;
  posts: number;
  bestPostEngagementPct: number;
}
