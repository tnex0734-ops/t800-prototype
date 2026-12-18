import { useCallback, useEffect, useState } from 'react';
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
  ORDER_ATTENTION,
  TEAM_MEMBERS,
} from '../../data/demoData';
import type { ModuleId } from '../../types/t800';
import { TaskCompletionOverlay } from '../gamification/TaskCompletionOverlay';
import { TeamLeaderboardSheet } from '../gamification/TeamLeaderboardSheet';
import { XpStarBurst, type XpFlourishEvent } from '../gamification/XpStarBurst';
import { MobileBottomNav } from '../shell/MobileBottomNav';
import { ModulePlaceholderView } from '../shell/ModulePlaceholderView';
import { MoreSheet } from '../shell/MoreSheet';
import { AnimatedCount } from '../ui/AnimatedCount';
import { CustomerMessageCard } from './CustomerMessageCard';
import { MobileChatDetail } from './MobileChatDetail';
import { MobileChatsList } from './MobileChatsList';
import { MobileApprovalsView, MobileFollowUpsView } from './MobileSupportingViews';
import { TeamMissionStrip } from './TeamMissionStrip';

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
  const [desktopScale, setDesktopScale] = useState<number>(() => {
    if (typeof window === 'undefined' || cleanViewport || window.innerWidth <= 640) return 1;
    return Math.min(
      1,
      Math.max(0.62, Math.min((window.innerWidth - 48) / 412, (window.innerHeight - 118) / 866)),
    );
  });

  useEffect(() => {
    if (cleanViewport) return;
    const updateScale = () => {
      if (window.innerWidth <= 640) {
        setDesktopScale(1);
        return;
      }
      const next = Math.min(
        1,
        Math.max(0.62, Math.min((window.innerWidth - 48) / 412, (window.innerHeight - 118) / 866)),
      );
      setDesktopScale(next);
    };
    updateScale();
    window.addEventListener('resize', updateScale);
    return () => window.removeEventListener('resize', updateScale);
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
      ownerNote: 'Your queue',
      status: `${pendingChatCount} waiting`,
      icon: <MessageCircle size={18} strokeWidth={1.9} aria-hidden="true" />,
      onClick: () => setScreen({ kind: 'chats-list' }),
    },
    {
      id: 'follow-ups',
      label: 'Follow-ups',
      ownerNote: 'Your queue',
      status: `${pendingFollowUpCount} waiting`,
      icon: <Clock size={18} strokeWidth={1.9} aria-hidden="true" />,
      onClick: () => setScreen({ kind: 'follow-ups' }),
    },
    {
      id: 'approvals',
      label: 'Post approvals',
      ownerNote: 'Mohan · Owner',
      status: `${pendingApprovalCount} waiting`,
      icon: <Images size={18} strokeWidth={1.9} aria-hidden="true" />,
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
      {!cleanViewport && <div className="phone-hardware-notch" aria-hidden="true" />}
      {/* Main Content */}
      <main
        style={{
          flex: 1,
          overflowY: screen.kind === 'chat-detail' ? 'hidden' : 'auto',
          overflowX: 'hidden',
          padding: screen.kind === 'home' ? '16px 16px 14px' : '0',
          display: 'flex',
          flexDirection: 'column',
          gap: screen.kind === 'home' ? '14px' : '0',
        }}
      >
        {screen.kind === 'home' && (
          <>
            {/* 1. Greeting and personal XP in main content */}
            <header
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '10px',
                flexShrink: 0,
              }}
            >
              <h1
                style={{
                  fontSize: '23px',
                  fontWeight: 700,
                  lineHeight: 1.15,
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
                  padding: '4px 11px 4px 7px',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '5px',
                  flexShrink: 0,
                  boxShadow: 'var(--t800-shadow-card)',
                }}
              >
                <XpStarBurst event={activeXpEvent} />
                <img
                  src={ASSETS.xpDiya}
                  alt=""
                  width={22}
                  height={22}
                  style={{ width: '22px', height: '22px', objectFit: 'contain' }}
                />
                <span
                  className="tabular-nums"
                  style={{
                    fontFamily: 'var(--t800-font-display)',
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

            {/* 2. Highlighted Team Reward Card */}
            <TeamMissionStrip onOpenLeaderboard={() => setIsLeaderboardOpen(true)} />

            {/* 3. Single Grouped "Today's work" Card */}
            <section
              aria-label="Today's work"
              style={{
                flexShrink: 0,
                background: 'var(--t800-surface-raised)',
                border: 'var(--t800-border)',
                borderRadius: 'var(--t800-radius-card)',
                boxShadow: 'var(--t800-shadow-card)',
                overflow: 'hidden',
              }}
            >
              <div
                style={{
                  padding: '12px 14px 10px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '8px',
                  borderBottom: '1px solid rgba(39, 37, 34, 0.08)',
                }}
              >
                <div>
                  <h2 style={{ fontSize: '17px', fontWeight: 700, color: 'var(--t800-ink)' }}>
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
                    style={{ padding: '9px 14px', minHeight: '50px' }}
                    onClick={row.onClick}
                    aria-label={`${row.label}, ${row.status}, ${row.ownerNote}`}
                  >
                    <span style={{ display: 'flex', alignItems: 'center', gap: '10px', minWidth: 0 }}>
                      <span
                        aria-hidden="true"
                        style={{
                          width: '32px',
                          height: '32px',
                          borderRadius: '9px',
                          background: 'rgba(244, 240, 232, 0.85)',
                          border: '1px solid rgba(39, 37, 34, 0.08)',
                          color: 'var(--t800-ink-soft)',
                          display: 'grid',
                          placeItems: 'center',
                          flexShrink: 0,
                        }}
                      >
                        {row.icon}
                      </span>
                      <span style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', minWidth: 0 }}>
                        <span style={{ fontSize: '15px', fontWeight: 600, color: 'var(--t800-ink)', lineHeight: 1.25 }}>
                          {row.label}
                        </span>
                        <span style={{ fontSize: '12px', color: 'var(--t800-ink-soft)', lineHeight: 1.25 }}>
                          {row.ownerNote}
                        </span>
                      </span>
                    </span>
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', flexShrink: 0 }}>
                      <span
                        className="tabular-nums"
                        style={{ fontSize: '14px', fontWeight: 600, color: 'var(--t800-ink)' }}
                      >
                        {row.status}
                      </span>
                      <ChevronRight size={17} color="var(--t800-ink-soft)" aria-hidden="true" />
                    </span>
                  </button>
                ))}

                {/* Orders row — distinct summary, not part of the 12 waiting total */}
                <button
                  type="button"
                  className="t800-work-row"
                  style={{
                    padding: '11px 14px',
                    minHeight: '54px',
                    borderBottom: 'none',
                    borderTop: '1px solid rgba(39, 37, 34, 0.12)',
                    background: 'rgba(244, 240, 232, 0.55)',
                  }}
                  onClick={() => setScreen({ kind: 'module', moduleId: 'orders' })}
                  aria-label={`Orders, ${ORDER_ATTENTION.openCount} open, ${ORDER_ATTENTION.advanceDueCount} advance due on ${ORDER_ATTENTION.advanceDueOrderId}`}
                >
                  <span style={{ display: 'flex', alignItems: 'center', gap: '10px', minWidth: 0 }}>
                    <span
                      aria-hidden="true"
                      style={{
                        width: '32px',
                        height: '32px',
                        borderRadius: '9px',
                        background: 'rgba(244, 230, 209, 0.75)',
                        border: '1px solid rgba(182, 138, 75, 0.24)',
                        color: 'var(--t800-waiting-text)',
                        display: 'grid',
                        placeItems: 'center',
                        flexShrink: 0,
                      }}
                    >
                      <ReceiptText size={17} strokeWidth={1.9} aria-hidden="true" />
                    </span>
                    <span style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', minWidth: 0 }}>
                      <span style={{ fontSize: '15px', fontWeight: 600, color: 'var(--t800-ink)', lineHeight: 1.25 }}>
                        Orders
                      </span>
                      <span
                        className="tabular-nums"
                        style={{ fontSize: '13px', fontWeight: 500, color: 'var(--t800-waiting-text)', lineHeight: 1.3 }}
                      >
                        {ORDER_ATTENTION.openCount} open · {ORDER_ATTENTION.advanceDueCount} advance due ·{' '}
                        {ORDER_ATTENTION.advanceDueOrderId}
                      </span>
                    </span>
                  </span>
                  <ChevronRight size={17} color="var(--t800-ink-soft)" aria-hidden="true" />
                </button>
              </div>
            </section>

            {/* 4. Focused Customer Message + Thumb-Zone Reply CTA */}
            <CustomerMessageCard
              sender={FEATURED_CUSTOMER_TASK.handle}
              message={FEATURED_CUSTOMER_TASK.message}
              messageCount={1 + sentReplies.length}
              replySent={replySent}
              xpCollected={xpCollected}
              remainingChatsCount={pendingChatCount}
              onReply={() => setScreen({ kind: 'chat-detail' })}
              onOpenChats={() => setScreen({ kind: 'chats-list' })}
            />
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
    <div className="mobile-stage-backdrop">
      <div className="mobile-stage-caption">
        <span>Deliverable 1 · Arun&apos;s Mobile Home</span>
        <span aria-hidden="true">·</span>
        <span className="tabular-nums">390 × 844 px</span>
      </div>
      <div
        className="phone-stage-slot"
        style={
          desktopScale < 1
            ? {
                width: `${Math.round(410 * desktopScale)}px`,
                height: `${Math.round(864 * desktopScale)}px`,
              }
            : undefined
        }
      >
        {phoneBody}
      </div>
    </div>
  );
}
