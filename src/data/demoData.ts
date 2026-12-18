import type {
  CustomerConversationTask,
  InstagramAccountMetrics,
  ModuleId,
  ModuleItem,
  ReplySuggestion,
  ScheduledPostItem,
  TeamMemberXp,
  WaitingBreakdownItem,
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
    text: 'Thanks for reaching out! We’ve noted approximately 60 pieces. Do you have a preferred budget per gift?',
  },
  {
    id: 'style',
    intentLabel: 'Ask about style',
    text: 'Thanks for considering us for the wedding. Do you have a style or design preference in mind for the return gifts?',
  },
  {
    id: 'timing',
    intentLabel: 'Ask about timing',
    text: 'We’d be happy to understand a little more about your requirement. When is the wedding, and by when would you need the gifts?',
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

export const WATCH_FOCUS_OPTIONS: string[] = [
  'Product launches',
  'Campaigns and promotions',
  'Product photography / creative direction',
  'Seasonal and occasion collections',
  'Content formats and storytelling',
  'Offers / pricing communication',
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
  } satisfies ScheduledPostItem,
  unspecifiedCount: 1,
};

export const XP_REWARD_CONFIG = {
  /** Challenge brief omits per-action XP values; keep null so balance stays at 577 XP and shows "XP collected". */
  replyAwardXp: null as number | null,
};

export const ASSETS = {
  xpDiya: '/assets/t800/xp-diya-emblem.png',
  achievementMedallion: '/assets/t800/achievement-medallion.png',
  teamRewardGift: '/assets/t800/team-reward-gift.png',
  streakLotusDiya: '/assets/t800/streak-lotus-diya.png',
  metricFollowersMotif: '/assets/t800/metric-followers-motif.png',
  metricPostsMotif: '/assets/t800/metric-posts-motif.png',
  metricEngagementMotif: '/assets/t800/metric-engagement-motif.png',
  taskGiftMarker: '/assets/t800/gamification/task-gift-marker.svg',
  taskRewardGift: '/assets/t800/gamification/task-reward-gift.png',
  xpStarToken: '/assets/t800/gamification/xp-star-token.png',
  xpPillStar: '/assets/t800/gamification/xp-pill-star.svg',
  completionCheck: '/assets/t800/gamification/completion-check.svg',
} as const;
