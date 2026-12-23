import { useCallback, useLayoutEffect, useRef, useState } from 'react';
import {
  ChevronRight,
  Clock,
  Images,
  MessageCircle,
  ReceiptText,
} from 'lucide-react';
import {
  ASSETS,
  FEATURED_CUSTOMER_TASK,
  GLASS_ASSETS,
  INITIAL_DECK_QUEUE,
  ORDER_ATTENTION,
  TEAM_MEMBERS,
} from '../../data/demoData';
import type { DeckCardId, ModuleId } from '../../types/t800';
import { TaskCompletionOverlay } from '../gamification/TaskCompletionOverlay';
import { TeamLeaderboardSheet } from '../gamification/TeamLeaderboardSheet';
import { XpStarBurst, type XpFlourishEvent } from '../gamification/XpStarBurst';
import { MobileBottomNav } from '../shell/MobileBottomNav';
import { ModulePlaceholderView } from '../shell/ModulePlaceholderView';
import { MoreSheet } from '../shell/MoreSheet';
import { AnimatedCount } from '../ui/AnimatedCount';
import { GlassIllustration } from '../ui/GlassIllustration';
import { CustomerMessageCard } from './CustomerMessageCard';
import { MobileChatDetail } from './MobileChatDetail';
import { MobileChatsList } from './MobileChatsList';
import { MobileApprovalsView, MobileFollowUpsView } from './MobileSupportingViews';
import { TeamMissionStrip } from './TeamMissionStrip';

// Logical phone viewport (390×844) plus 5px desktop bezel on each edge
const PHONE_OUTER_WIDTH = 400;
const PHONE_OUTER_HEIGHT = 854;
const MIN_DESKTOP_PREVIEW_SCALE = 0.45;
const MAX_DESKTOP_PREVIEW_SCALE = 1;
const FALLBACK_STAGE_PAD_X = 64;
const FALLBACK_STAGE_PAD_Y = 89; // ~41px prototype bar + 2×24px stage padding

function computeFitScale(availWidth: number, availHeight: number): number {
  if (availWidth <= 0 || availHeight <= 0) return MAX_DESKTOP_PREVIEW_SCALE;
  const raw = Math.min(availWidth / PHONE_OUTER_WIDTH, availHeight / PHONE_OUTER_HEIGHT);
  const clamped = Math.min(MAX_DESKTOP_PREVIEW_SCALE, Math.max(MIN_DESKTOP_PREVIEW_SCALE, raw));
  return Math.floor(clamped * 10000) / 10000;
}

type MobileScreenState =
  | { kind: 'home' }
  | { kind: 'chats-list' }
  | { kind: 'chat-detail' }
  | { kind: 'approvals' }
  | { kind: 'follow-ups' }
  | { kind: 'module'; moduleId: ModuleId };

interface ArunHomeScreenProps {
  pendingChatCount: number;
  pendingApprovalCount: number;
  pendingFollowUpCount: number;
  arunActionableCount: number;
  workspaceWaitingTotal: number;
  replySent: boolean;
  sentReplies: string[];
  priyaDeferred: boolean;
  xpCollected: boolean;
  xpRewardEvent: XpFlourishEvent | null;
  postApproved: boolean;
  editedSchedule: string;
  cleanViewport?: boolean;
  onSendPriyaReply: (text: string) => void;
  onDeferPriya: () => void;
  onRestorePriyaFromLater: () => void;
  onUndoSent: () => void;
  onApprovePost: () => void;
  onResetApproval: () => void;
  onOpenDesktopInstagram?: () => void;
}

export function ArunHomeScreen({
  pendingChatCount,
  pendingApprovalCount,
  pendingFollowUpCount,
  arunActionableCount,
  workspaceWaitingTotal,
  replySent,
  sentReplies,
  priyaDeferred,
  xpCollected,
  xpRewardEvent,
  postApproved,
  editedSchedule,
  cleanViewport = false,
  onSendPriyaReply,
  onDeferPriya,
  onRestorePriyaFromLater,
  onUndoSent,
  onApprovePost,
  onResetApproval,
  onOpenDesktopInstagram,
}: ArunHomeScreenProps) {
  const [screen, setScreen] = useState<MobileScreenState>({ kind: 'home' });
  const [isMoreOpen, setIsMoreOpen] = useState(false);
  const [isLeaderboardOpen, setIsLeaderboardOpen] = useState(false);
  const [showCompletionOverlay, setShowCompletionOverlay] = useState(false);
  const [localFlourishEvent, setLocalFlourishEvent] = useState<XpFlourishEvent | null>(null);
  const [deckQueue, setDeckQueue] = useState<DeckCardId[]>(INITIAL_DECK_QUEUE);

  const handleSkipCardToBack = useCallback(() => {
    setDeckQueue((prev) => (prev.length > 1 ? [...prev.slice(1), prev[0]] : prev));
  }, []);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const [desktopScale, setDesktopScale] = useState<number>(() => {
    if (typeof window === 'undefined' || cleanViewport) return MAX_DESKTOP_PREVIEW_SCALE;
    return computeFitScale(
      window.innerWidth - FALLBACK_STAGE_PAD_X,
      window.innerHeight - FALLBACK_STAGE_PAD_Y,
    );
  });

  useLayoutEffect(() => {
    if (cleanViewport) return;
    const stage = stageRef.current;
    if (!stage) return;

    const measure = () => {
      const cs = getComputedStyle(stage);
      const padX = (parseFloat(cs.paddingLeft) || 0) + (parseFloat(cs.paddingRight) || 0);
      const padY = (parseFloat(cs.paddingTop) || 0) + (parseFloat(cs.paddingBottom) || 0);
      const next = computeFitScale(stage.clientWidth - padX, stage.clientHeight - padY);
      setDesktopScale((prev) => (Math.abs(prev - next) > 0.001 ? next : prev));
    };

    measure();
    if (typeof ResizeObserver === 'undefined') {
      window.addEventListener('resize', measure);
      return () => window.removeEventListener('resize', measure);
    }

    const observer = new ResizeObserver(measure);
    observer.observe(stage);
    return () => observer.disconnect();
  }, [cleanViewport]);

  const arun = TEAM_MEMBERS.find((m) => m.id === 'arun')!;
  const activeXpEvent = xpRewardEvent ?? localFlourishEvent;

  const badgeOverrides: Partial<Record<ModuleId, number>> = {
    chats: pendingChatCount,
    marketing: pendingApprovalCount,
    orders: 1,
  };

  const activeNavModule: ModuleId | 'home' =
    screen.kind === 'home' || screen.kind === 'follow-ups'
      ? 'home'
      : screen.kind === 'chats-list' || screen.kind === 'chat-detail'
        ? 'chats'
        : screen.kind === 'approvals'
          ? 'marketing'
          : screen.moduleId;

  const handleSelectModule = (id: ModuleId) => {
    setIsMoreOpen(false);
    setIsLeaderboardOpen(false);
    if (id === 'chats') {
      setScreen({ kind: 'chats-list' });
    } else if (id === 'marketing') {
      setScreen({ kind: 'approvals' });
    } else {
      setScreen({ kind: 'module', moduleId: id });
    }
  };

  const handleGoHome = () => {
    setScreen({ kind: 'home' });
    setIsMoreOpen(false);
    setIsLeaderboardOpen(false);
  };

  const handleContinueHomeFromOverlay = useCallback(() => {
    setShowCompletionOverlay(false);
    setScreen({ kind: 'home' });
    setIsMoreOpen(false);
    setIsLeaderboardOpen(false);
    setLocalFlourishEvent({ id: Date.now() });
  }, []);

  const handleSendReply = (text: string) => {
    const isFirstReward = !xpCollected && sentReplies.length === 0;
    onSendPriyaReply(text);
    if (isFirstReward) {
      setShowCompletionOverlay(true);
    }
  };

  const waitingRows = [
    {
      id: 'chats',
      label: 'Chats',
      status: `${pendingChatCount} waiting`,
      iconSrc: GLASS_ASSETS.icons.chats,
      fallbackIcon: <MessageCircle size={16} strokeWidth={1.9} aria-hidden="true" />,
      onClick: () => setScreen({ kind: 'chats-list' }),
    },
    {
      id: 'follow-ups',
      label: 'Follow-ups',
      status: `${pendingFollowUpCount} waiting`,
      iconSrc: GLASS_ASSETS.icons.followUp,
      fallbackIcon: <Clock size={16} strokeWidth={1.9} aria-hidden="true" />,
      onClick: () => setScreen({ kind: 'follow-ups' }),
    },
    {
      id: 'approvals',
      label: 'Post approvals',
      status: `${pendingApprovalCount} waiting`,
      iconSrc: GLASS_ASSETS.icons.approvalChecklist,
      fallbackIcon: <Images size={16} strokeWidth={1.9} aria-hidden="true" />,
      onClick: () => setScreen({ kind: 'approvals' }),
    },
  ];

  const phoneBody = (
    <div
      className={cleanViewport ? 'phone-frame phone-frame-clean' : 'phone-frame'}
      role="region"
      aria-label="Arun mobile workspace"
      style={
        !cleanViewport && desktopScale < 1
          ? { transform: `scale(${desktopScale})`, transformOrigin: 'center center' }
          : undefined
      }
    >
      {/* 1. Pinned Greeting & Personal XP Header (Home view) */}
      {screen.kind === 'home' && (
        <header
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '10px',
            flexShrink: 0,
            padding: '12px 16px 6px',
            background: 'var(--t800-canvas)',
            zIndex: 5,
          }}
        >
          <h1
            style={{
              fontSize: '26px',
              fontWeight: 700,
              lineHeight: 1.12,
              color: 'var(--t800-ink)',
            }}
          >
            {/* unslop-anything-ignore welcome-back */}
            Good morning, Arun
          </h1>

          <button
            type="button"
            onClick={() => setIsLeaderboardOpen(true)}
            aria-label={`Personal XP: ${arun.xp} XP. Open team leaderboard`}
            style={{
              position: 'relative',
              minHeight: '44px',
              background: 'var(--t800-surface)',
              border: 'var(--t800-border-brass)',
              borderRadius: '999px',
              padding: '4px 12px 4px 8px',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px',
              flexShrink: 0,
            }}
          >
            <XpStarBurst event={activeXpEvent} />
            <img
              src={ASSETS.xpPillStar}
              alt=""
              width={20}
              height={20}
              style={{ width: '20px', height: '20px', objectFit: 'contain' }}
            />
            <span
              className="tabular-nums"
              style={{
                fontFamily: 'var(--t800-font-ui)',
                fontSize: '14px',
                fontWeight: 700,
                color: 'var(--t800-ink)',
              }}
            >
              {arun.xp} XP
            </span>
            {xpCollected && (
              <span
                role="status"
                aria-live="polite"
                style={{
                  fontSize: '11px',
                  fontWeight: 600,
                  color: 'var(--t800-cinnabar)',
                  marginLeft: '2px',
                }}
              >
                · collected
              </span>
            )}
          </button>
        </header>
      )}

      {/* Main Content */}
      <main
        style={{
          flex: 1,
          minHeight: 0,
          overflowY: screen.kind === 'chat-detail' ? 'hidden' : 'auto',
          overflowX: 'hidden',
          WebkitOverflowScrolling: 'touch',
          overscrollBehaviorY: 'contain',
          padding: screen.kind === 'home' ? '4px 16px 14px' : '0',
          display: 'flex',
          flexDirection: 'column',
          gap: screen.kind === 'home' ? '10px' : '0',
        }}
      >
        {screen.kind === 'home' && (
          <>
            {/* 2. Highlighted Team Reward Card */}
            <TeamMissionStrip onOpenLeaderboard={() => setIsLeaderboardOpen(true)} />

            {/* 3. Single Grouped "Today's work" Card (frosted glass surface, hairline rows) */}
            <section
              aria-label="Today's work"
              className="glass-card"
              style={{
                flexShrink: 0,
                borderRadius: 'var(--t800-radius-card)',
                overflow: 'hidden',
              }}
            >
              <div
                style={{
                  padding: '9px 14px 8px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '8px',
                  borderBottom: '1px solid rgba(39, 37, 34, 0.08)',
                }}
              >
                <div>
                  <h2 style={{ fontSize: '15px', fontWeight: 700, color: 'var(--t800-ink)' }}>
                    Today&apos;s work
                  </h2>
                  <p
                    className="tabular-nums"
                    style={{ fontSize: '12px', color: 'var(--t800-ink-soft)', marginTop: '1px' }}
                  >
                    Team total: <AnimatedCount value={workspaceWaitingTotal} /> waiting
                  </p>
                </div>
                <span
                  className="t800-badge t800-badge-waiting tabular-nums"
                  aria-label={`My work: ${arunActionableCount} actionable items`}
                >
                  My work: <AnimatedCount value={arunActionableCount} />
                </span>
              </div>

              <div>
                {waitingRows.map((row) => (
                  <button
                    key={row.id}
                    type="button"
                    className="t800-work-row"
                    style={{ padding: '7px 14px', minHeight: '46px' }}
                    onClick={row.onClick}
                    aria-label={`${row.label}, ${row.status}`}
                  >
                    <span style={{ display: 'flex', alignItems: 'center', gap: '10px', minWidth: 0 }}>
                      <span
                        className="illustration-well illustration-well--sm"
                        style={{ width: '30px', height: '30px', padding: '2px' }}
                        aria-hidden="true"
                      >
                        <GlassIllustration
                          src={row.iconSrc}
                          size={24}
                          fallback={row.fallbackIcon}
                        />
                      </span>
                      <span style={{ fontSize: '14px', fontWeight: 600, color: 'var(--t800-ink)', lineHeight: 1.2 }}>
                        {row.label}
                      </span>
                    </span>
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', flexShrink: 0 }}>
                      <span
                        className="tabular-nums"
                        style={{ fontSize: '13px', fontWeight: 600, color: 'var(--t800-ink)' }}
                      >
                        {row.status}
                      </span>
                      <ChevronRight size={16} color="var(--t800-ink-soft)" aria-hidden="true" />
                    </span>
                  </button>
                ))}

                {/* Orders row — distinct summary, not part of the 12 waiting total */}
                <button
                  type="button"
                  className="t800-work-row"
                  style={{
                    padding: '8px 14px',
                    minHeight: '46px',
                    borderBottom: 'none',
                    borderTop: '1px solid rgba(39, 37, 34, 0.12)',
                    background: 'rgba(232, 217, 200, 0.36)',
                  }}
                  onClick={() => setScreen({ kind: 'module', moduleId: 'orders' })}
                  aria-label={`Orders, ${ORDER_ATTENTION.openCount} open, ${ORDER_ATTENTION.advanceDueCount} advance due on ${ORDER_ATTENTION.advanceDueOrderId}`}
                >
                  <span style={{ display: 'flex', alignItems: 'center', gap: '10px', minWidth: 0 }}>
                    <span
                      className="illustration-well illustration-well--sm"
                      style={{ width: '30px', height: '30px', padding: '2px' }}
                      aria-hidden="true"
                    >
                      <GlassIllustration
                        src={GLASS_ASSETS.icons.orders}
                        size={24}
                        fallback={<ReceiptText size={16} strokeWidth={1.9} aria-hidden="true" />}
                      />
                    </span>
                    <span style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', minWidth: 0 }}>
                      <span style={{ fontSize: '14px', fontWeight: 600, color: 'var(--t800-ink)', lineHeight: 1.2 }}>
                        Orders
                      </span>
                      <span
                        className="tabular-nums"
                        style={{ fontSize: '12px', fontWeight: 500, color: 'var(--t800-waiting-text)', lineHeight: 1.25 }}
                      >
                        {ORDER_ATTENTION.openCount} open · {ORDER_ATTENTION.advanceDueCount} advance due ·{' '}
                        {ORDER_ATTENTION.advanceDueOrderId}
                      </span>
                    </span>
                  </span>
                  <ChevronRight size={16} color="var(--t800-ink-soft)" aria-hidden="true" />
                </button>
              </div>
            </section>

            {/* 4. "Your next reply" — fills reclaimed space down to Bottom Nav (Fitts's law + stacked deck) */}
            <div
              style={{
                flex: 1,
                minHeight: 'fit-content',
                paddingTop: '4px',
                display: 'flex',
                flexDirection: 'column',
                gap: '8px',
              }}
            >
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  flexWrap: 'wrap',
                  gap: '4px 8px',
                  padding: '0 2px',
                  flexShrink: 0,
                }}
              >
                <div
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '8px',
                    flexWrap: 'wrap',
                  }}
                >
                  <h2
                    style={{
                      fontSize: '15px',
                      fontWeight: 700,
                      color: 'var(--t800-ink)',
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '6px',
                    }}
                  >
                    <img
                      src={ASSETS.nextAction}
                      alt=""
                      aria-hidden="true"
                      width={16}
                      height={16}
                      style={{ width: '16px', height: '16px' }}
                    />
                    <span>Your next reply</span>
                  </h2>
                  <span
                    className="tabular-nums"
                    aria-live="polite"
                    style={{
                      padding: '2px 8px',
                      borderRadius: '999px',
                      background: 'rgba(226, 217, 206, 0.58)',
                      border: '1px solid var(--t800-line)',
                      fontSize: '12px',
                      fontWeight: 600,
                      lineHeight: 1.35,
                      color: 'var(--t800-ink-soft)',
                      whiteSpace: 'nowrap',
                    }}
                  >
                    {pendingChatCount === 0 ? 'All caught up' : `${pendingChatCount} to reply`}
                  </span>
                </div>
                <span style={{ fontSize: '12px', color: 'var(--t800-ink-soft)', whiteSpace: 'nowrap' }}>
                  {replySent ? 'Done' : 'Swipe left to skip'}
                </span>
              </div>
              <CustomerMessageCard
                activeCardId={deckQueue[0] ?? 'priya'}
                queueLength={deckQueue.length}
                sender={FEATURED_CUSTOMER_TASK.handle}
                message={FEATURED_CUSTOMER_TASK.message}
                messageCount={1 + sentReplies.length}
                replySent={replySent}
                xpCollected={xpCollected}
                remainingChatsCount={pendingChatCount}
                onReply={() => setScreen({ kind: 'chat-detail' })}
                onOpenChats={() => setScreen({ kind: 'chats-list' })}
                onSkipToBack={handleSkipCardToBack}
              />
            </div>
          </>
        )}

        {screen.kind === 'chats-list' && (
          <MobileChatsList
            pendingChatCount={pendingChatCount}
            replySent={replySent}
            priyaDeferred={priyaDeferred}
            onOpenPriyaDetail={() => setScreen({ kind: 'chat-detail' })}
            onDeferPriya={onDeferPriya}
            onRestorePriyaFromLater={onRestorePriyaFromLater}
            onUndoSent={onUndoSent}
            onBackHome={handleGoHome}
          />
        )}

        {screen.kind === 'chat-detail' && (
          <MobileChatDetail
            replySent={replySent}
            sentReplies={sentReplies}
            remainingChatsCount={pendingChatCount}
            xpCollected={xpCollected}
            onSendReply={handleSendReply}
            onUndoSent={onUndoSent}
            onBackToChats={() => setScreen({ kind: 'chats-list' })}
            onBackHome={handleGoHome}
          />
        )}

        {screen.kind === 'approvals' && (
          <MobileApprovalsView
            pendingApprovalCount={pendingApprovalCount}
            postApproved={postApproved}
            editedSchedule={editedSchedule}
            onApprovePost={onApprovePost}
            onResetApproval={onResetApproval}
            onBackHome={handleGoHome}
            onOpenDesktopInstagram={onOpenDesktopInstagram}
          />
        )}

        {screen.kind === 'follow-ups' && (
          <MobileFollowUpsView count={pendingFollowUpCount} onBackHome={handleGoHome} />
        )}

        {screen.kind === 'module' && (
          <ModulePlaceholderView
            moduleId={screen.moduleId}
            replySent={replySent}
            postApproved={postApproved}
            onBackHome={handleGoHome}
            compact
          />
        )}
      </main>

      <MoreSheet
        open={isMoreOpen}
        activeModule={activeNavModule}
        onClose={() => setIsMoreOpen(false)}
        onSelectModule={handleSelectModule}
        badgeOverrides={badgeOverrides}
      />

      <TeamLeaderboardSheet
        open={isLeaderboardOpen}
        onClose={() => setIsLeaderboardOpen(false)}
        currentUserId="arun"
      />

      <TaskCompletionOverlay
        open={showCompletionOverlay}
        xpCollected={xpCollected}
        onContinueHome={handleContinueHomeFromOverlay}
      />

      <MobileBottomNav
        activeModule={activeNavModule}
        isMoreOpen={isMoreOpen}
        onSelectModule={handleSelectModule}
        onToggleMore={() => {
          setIsLeaderboardOpen(false);
          setIsMoreOpen((prev) => !prev);
        }}
        badgeOverrides={badgeOverrides}
      />
    </div>
  );

  if (cleanViewport) {
    return phoneBody;
  }

  return (
    <div ref={stageRef} className="mobile-stage-backdrop">
      <div className="mobile-stage-caption">
        <span>Deliverable 1 · Arun&apos;s Mobile Home</span>
        <span className="mobile-stage-caption-sep" aria-hidden="true">·</span>
        <span className="tabular-nums">390 × 844 px</span>
      </div>
      <div
        className="phone-stage-slot"
        style={{
          width: `${Math.round(PHONE_OUTER_WIDTH * desktopScale)}px`,
          height: `${Math.round(PHONE_OUTER_HEIGHT * desktopScale)}px`,
        }}
      >
        {phoneBody}
      </div>
    </div>
  );
}
