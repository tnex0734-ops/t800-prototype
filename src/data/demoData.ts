import type {
  CustomerConversationTask,
  InstagramAccountMetrics,
  ModuleId,
  ModuleItem,
  ProductPhotoItem,
  ReplySuggestion,
  ScheduledPostItem,
  TeamMemberXp,
  WaitingBreakdownItem,
  WatchedBrandItem,
} from '../types/t800';

/**
 * Exact source-of-truth sample data from the T-800 challenge brief.
 * Do not add ungrounded counts, streak values, order totals, or AI rules.
 */

export const MODULES: ModuleItem[] = [
  {
    id: 'sell',
    label: 'Sell',
    group: 'work',
    description: 'Active selling workflows and next customer actions.',
  },
  {
    id: 'chats',
    label: 'Chats',
    group: 'work',
    badgeCount: 3,
    badgeLabel: '3 waiting chats',
    description: 'Customer messages awaiting reply.',
  },
  {
    id: 'orders',
    label: 'Orders',
    group: 'work',
    badgeCount: 1,
    badgeLabel: '1 advance due',
    description: '30 open orders · 1 advance due on QT-000123.',
  },
  {
    id: 'customers',
    label: 'Customers',
    group: 'work',
    description: 'Customer records and relationship context.',
  },
  {
    id: 'marketing',
    label: 'Marketing',
    group: 'manage',
    badgeCount: 2,
    badgeLabel: '2 posts awaiting approval',
    description: 'Instagram performance, watched brands, and post approvals.',
  },
  {
    id: 'reports',
    label: 'Reports',
    group: 'manage',
    description: 'Sales and workspace reporting.',
  },
  {
    id: 'team',
    label: 'Team',
    group: 'manage',
    description: 'Team XP standings and shared ₹5,000 order mission.',
  },
  {
    id: 'setup',
    label: 'Setup',
    group: 'manage',
    description: 'Workspace settings.',
  },
];

export const PRIMARY_MOBILE_MODULE_IDS: ModuleId[] = ['sell', 'chats', 'orders', 'customers'];
export const MORE_MOBILE_MODULE_IDS: ModuleId[] = ['marketing', 'reports', 'team', 'setup'];

export const WORKSPACE_WAITING = {
  total: 12,
  label: 'Workspace waiting',
  breakdown: [
    { id: 'chats', label: 'chats', count: 3, moduleId: 'chats' },
    { id: 'approvals', label: 'posts to approve', count: 2, moduleId: 'marketing' },
    { id: 'followups', label: 'follow-ups', count: 7 },
  ] satisfies WaitingBreakdownItem[],
};

export const FEATURED_CUSTOMER_TASK: CustomerConversationTask = {
  id: 'task-priya-dm',
  channel: 'Instagram DM',
  handle: 'priya_gifts',
  message: "Need return gifts for my sister's wedding, about 60 pieces",
};

export const PRIYA_REPLY_SUGGESTIONS: ReplySuggestion[] = [
  {
    id: 'budget',
    intentLabel: 'Ask about budget',
    text: 'Thanks for reaching out! Do you have a budget per piece in mind for the 60 return gifts?',
  },
  {
    id: 'style',
    intentLabel: 'Ask about style',
    text: 'Do you have a preferred style or design for the wedding return gifts?',
  },
  {
    id: 'timing',
    intentLabel: 'Ask about timing',
    text: 'When is the wedding? That will help us understand the timeline for the 60 pieces.',
  },
];

export const ORDER_ATTENTION = {
  openCount: 30,
  advanceDueCount: 1,
  advanceDueOrderId: 'QT-000123',
};

export const TEAM_MEMBERS: TeamMemberXp[] = [
  { id: 'arun', name: 'Arun', role: 'Salesperson', xp: 577 },
  { id: 'mohan', name: 'Mohan', role: 'Owner', xp: 592 },
  { id: 'nehha', name: 'Nehha', role: 'Team', xp: 577 },
];

export const TEAM_MISSION = {
  rewardDisplay: '₹5,000',
  deadlineDisplay: 'By 30 December',
  goalDisplay: 'Goal: 5 orders each',
  conditionDisplay: '5 orders each by 30 December',
};

export const INSTAGRAM_METRICS: InstagramAccountMetrics = {
  followers: 1240,
  posts: 50,
  bestPostEngagementPct: 4.1,
};

export const WATCHED_BRANDS: string[] = ['@brand_one', '@brand_two'];

export const WATCHED_BRAND_ITEMS: WatchedBrandItem[] = [
  {
    handle: '@brand_one',
    status: 'Watching',
    monogram: 'B1',
    description: 'Tracked reference handle',
    markerAsset: '/assets/t800/brand-markers/brand-one.svg',
  },
  {
    handle: '@brand_two',
    status: 'Watching',
    monogram: 'B2',
    description: 'Tracked reference handle',
    markerAsset: '/assets/t800/brand-markers/brand-two.svg',
  },
];

export const SILVER_DIYA_PHOTOS: ProductPhotoItem[] = [
  {
    id: 'hero',
    src: '/assets/t800/photography/silver-diya-pair-hero.png',
    shortLabel: 'Photo 1',
    alt: 'Silver diya pair festive arrangement — photo 1 of 3 (illustrative demo)',
  },
  {
    id: 'angle-2',
    src: '/assets/t800/photography/silver-diya-pair-angle-02.png',
    shortLabel: 'Photo 2',
    alt: 'Silver diya pair alternate angle — photo 2 of 3 (illustrative demo)',
  },
  {
    id: 'engraving-detail',
    src: '/assets/t800/photography/silver-diya-pair-engraving-detail-crop.png',
    shortLabel: 'Photo 3',
    alt: 'Silver diya pair engraving detail — photo 3 of 3 (illustrative demo)',
  },
];

export const OTHER_WATCH_FOCUS_LABEL = 'Other';

export const WATCH_FOCUS_OPTIONS: string[] = [
  'Product presentation',
  'Pricing and offers',
  'New collections / launches',
  'Photography and creative style',
  'Promotional themes',
  OTHER_WATCH_FOCUS_LABEL,
];

export const INITIAL_DECK_QUEUE: ('priya' | 'unseen-1' | 'unseen-2')[] = [
  'priya',
  'unseen-1',
  'unseen-2',
];

export const POST_APPROVALS = {
  totalAwaiting: 2,
  featuredPost: {
    id: 'post-silver-diya-pair',
    productName: 'Silver diya pair',
    scheduleLabel: 'Thursday · 7:00 pm',
    formatLabel: 'Carousel',
    photoCount: 3,
    hashtagCount: 8,
    captionText: null,
    hashtagNames: null,
  } as ScheduledPostItem,
  unspecifiedCount: 1,
};

export const XP_REWARD_CONFIG = {
  /** Challenge brief omits per-action XP values; keep null so balance stays at 577 XP and shows star-collection feedback. */
  replyAwardXp: null as number | null,
};

export const ASSETS = {
  xpDiya: '/assets/t800/xp-diya-emblem.png',
  achievementMedallion: '/assets/t800/achievement-medallion.png',
  teamRewardGift: '/assets/t800/team-reward-gift.png',
  streakLotusDiya: '/assets/t800/streak-lotus-diya.png',
  followersOutline: '/assets/t800/analytics-microvisuals/followers-outline.svg',
  postsGrid50: '/assets/t800/analytics-microvisuals/posts-grid-50.svg',
  bestPostMedal: '/assets/t800/analytics-microvisuals/best-post-medal.svg',
  approvalQueueTwo: '/assets/t800/analytics-microvisuals/approval-queue-two.svg',
  filterIcon: '/assets/t800/analytics-icons/filter.svg',
  brandOneMonogram: '/assets/t800/brand-markers/brand-one.svg',
  brandTwoMonogram: '/assets/t800/brand-markers/brand-two.svg',
  taskGiftMarker: '/assets/t800/gamification/task-gift-marker.svg',
  taskRewardGift: '/assets/t800/gamification/task-reward-gift.png',
  xpStarToken: '/assets/t800/gamification/xp-star-token.png',
  xpPillStar: '/assets/t800/gamification/xp-pill-star.svg',
  completionCheck: '/assets/t800/gamification/completion-check.svg',
  silverDiyaHero: '/assets/t800/photography/silver-diya-pair-hero.png',
  silverDiyaAngle2: '/assets/t800/photography/silver-diya-pair-angle-02.png',
  silverDiyaDetail: '/assets/t800/photography/silver-diya-pair-engraving-detail-crop.png',
  aiSpark: '/assets/t800/components/ai-spark.svg',
  nextAction: '/assets/t800/components/next-action.svg',
  brushedSilver: '/assets/t800/textures/brushed-silver-subtle.png',
  warmPaperGrain: '/assets/t800/textures/warm-paper-grain-tile.png',
  patternRadialRosette: '/assets/t800/patterns/radial-rosette.svg',
  patternGatewayArches: '/assets/t800/patterns/gateway-arches.svg',
  patternInterlockingJali: '/assets/t800/patterns/interlocking-jali.svg',
  patternSilverFiligree: '/assets/t800/patterns/silver-filigree.svg',
  patternContourWaves: '/assets/t800/patterns/contour-waves.svg',
  patternCraftDivider: '/assets/t800/patterns/craft-divider.svg',
  patternLotusMedallion: '/assets/t800/patterns/lotus-medallion.svg',
} as const;

export const GLASS_ASSETS = {
  icons: {
    sell: '/assets/t800/glass-icons/sell-tag.png',
    chats: '/assets/t800/glass-icons/chats-bubbles.png',
    orders: '/assets/t800/glass-icons/orders-parcel.png',
    customers: '/assets/t800/glass-icons/customers-group.png',
    marketing: '/assets/t800/glass-icons/marketing-megaphone.png',
    reports: '/assets/t800/glass-icons/reports-growth.png',
    team: '/assets/t800/glass-icons/team-network.png',
    setup: '/assets/t800/glass-icons/setup-controls.png',
    followUp: '/assets/t800/glass-icons/follow-up-clock.png',
    rewardGift: '/assets/t800/glass-icons/reward-gift.png',
    diyaPair: '/assets/t800/glass-icons/diya-pair.png',
    approvalChecklist: '/assets/t800/glass-icons/approval-checklist.png',
  },
  patterns: {
    facetedGlass: '/assets/t800/glass-patterns/faceted-glass.svg',
    jaliFine: '/assets/t800/glass-patterns/jali-fine.svg',
    cornerEtch: '/assets/t800/glass-patterns/corner-etch.svg',
    radialRosette: '/assets/t800/glass-patterns/radial-rosette.svg',
    paperGrain: '/assets/t800/glass-patterns/paper-grain.svg',
    chatReplyGlass: '/assets/t800/glass-patterns/chat-reply-glass.svg',
    chatComposerCorner: '/assets/t800/glass-patterns/chat-composer-corner.svg',
  },
} as const;
