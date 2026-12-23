import { MessageCircle, SkipForward } from 'lucide-react';
import { motion, useDragControls, useMotionValue, useReducedMotion } from 'motion/react';
import { ASSETS, GLASS_ASSETS } from '../../data/demoData';
import type { DeckCardId } from '../../types/t800';
import { GlassIllustration } from '../ui/GlassIllustration';

interface CustomerMessageCardProps {
  activeCardId: DeckCardId;
  queueLength: number;
  sender: string;
  message: string;
  messageCount: number;
  replySent: boolean;
  xpCollected: boolean;
  remainingChatsCount: number;
  onReply: () => void;
  onOpenChats: () => void;
  onSkipToBack: () => void;
}

/**
 * Restrained tone-on-tone speech-bubble watermark placed behind the trailing empty corner.
 */
function SubtleConversationMotif() {
  return (
    <svg
      width="84"
      height="68"
      viewBox="0 0 88 72"
      fill="none"
      aria-hidden="true"
      style={{
        position: 'absolute',
        right: '8px',
        top: '28px',
        opacity: 0.06,
        pointerEvents: 'none',
        zIndex: 0,
      }}
    >
      <path
        d="M14 14C14 9.58172 17.5817 6 22 6H68C72.4183 6 76 9.58172 76 14V42C76 46.4183 72.4183 50 68 50H36L20 62V50H22C17.5817 50 14 46.4183 14 42V14Z"
        stroke="#625A52"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      <circle cx="35" cy="28" r="2.5" fill="#B68A4B" />
      <circle cx="45" cy="28" r="2.5" fill="#B68A4B" />
      <circle cx="55" cy="28" r="2.5" fill="#B68A4B" />
    </svg>
  );
}

export function CustomerMessageCard({
  activeCardId,
  queueLength,
  sender,
  message,
  messageCount,
  replySent,
  xpCollected,
  remainingChatsCount,
  onReply,
  onOpenChats,
  onSkipToBack,
}: CustomerMessageCardProps) {
  const prefersReducedMotion = Boolean(useReducedMotion());
  const dragControls = useDragControls();
  const x = useMotionValue(0);

  const safeSender = sender.trim() || 'Customer';
  const initial = safeSender.charAt(0).toUpperCase();
  const countLabel = `${messageCount} ${messageCount === 1 ? 'message' : 'messages'}`;
  const isPriya = activeCardId === 'priya';
  const unseenNumber = activeCardId === 'unseen-1' ? 2 : 3;

  const canSwipeDeck = !replySent && queueLength > 1;

  return (
    <div
      style={{
        position: 'relative',
        flex: '1 1 auto',
        minHeight: 'fit-content',
        maxHeight: '286px',
        display: 'flex',
        flexDirection: 'column',
        paddingBottom: canSwipeDeck ? '10px' : 0,
      }}
    >
      {/* Stacked background card layers (visible depth cue when multiple chats are queued) */}
      {canSwipeDeck && (
        <>
          <div
            aria-hidden="true"
            style={{
              position: 'absolute',
              left: '16px',
              right: '16px',
              bottom: '0px',
              height: '20px',
              borderRadius: '0 0 16px 16px',
              background: '#EAE2D3',
              border: '1px solid var(--t800-line)',
              zIndex: 0,
            }}
          />
          <div
            aria-hidden="true"
            style={{
              position: 'absolute',
              left: '8px',
              right: '8px',
              bottom: '5px',
              height: '20px',
              borderRadius: '0 0 17px 17px',
              background: '#F2ECE1',
              border: '1px solid var(--t800-line)',
              zIndex: 1,
            }}
          />
        </>
      )}

      <motion.section
        key={`${activeCardId}-${replySent ? 'done' : 'pending'}`}
        aria-label="Customer message card"
        className="glass-card"
        drag={canSwipeDeck && !prefersReducedMotion ? 'x' : false}
        dragListener={false}
        dragControls={dragControls}
        dragDirectionLock
        dragConstraints={{ left: 0, right: 0 }}
        dragElastic={{ left: 0.42, right: 0.14 }}
        onPointerDown={(e) => {
          if (!canSwipeDeck || prefersReducedMotion) return;
          if ((e.target as HTMLElement).closest('button')) return;
          dragControls.start(e);
        }}
        onDragEnd={(_, info) => {
          if (canSwipeDeck && (info.offset.x < -72 || info.velocity.x < -380)) {
            x.set(0);
            onSkipToBack();
          } else {
            x.set(0);
          }
        }}
        initial={prefersReducedMotion ? false : { opacity: 0.92, y: 4 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: prefersReducedMotion ? 0 : 0.18, ease: [0.22, 1, 0.36, 1] }}
        style={{
          x: prefersReducedMotion ? 0 : x,
          touchAction: canSwipeDeck ? 'pan-y' : 'auto',
          position: 'relative',
          zIndex: 2,
          overflow: 'hidden',
          flex: '1 1 auto',
          background: replySent ? 'var(--t800-task-reward-surface)' : undefined,
          borderColor: replySent ? 'var(--t800-task-reward-border)' : undefined,
          borderRadius: '18px',
          padding: '14px 16px',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          gap: '12px',
        }}
      >
        <img
          src={GLASS_ASSETS.patterns.facetedGlass}
          alt=""
          aria-hidden="true"
          className="glass-pattern-corner glass-pattern-corner--faceted"
        />
        <img
          src={GLASS_ASSETS.patterns.jaliFine}
          alt=""
          aria-hidden="true"
          className="glass-pattern-corner glass-pattern-corner--jali"
        />
        {replySent ? (
          <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', flex: 1, gap: '12px' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '8px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <img
                  src={ASSETS.completionCheck}
                  alt=""
                  aria-hidden="true"
                  width={22}
                  height={22}
                  style={{ width: '22px', height: '22px', objectFit: 'contain' }}
                />
                <span style={{ fontSize: '15px', fontWeight: 700, color: 'var(--t800-success-text)' }}>
                  Reply added in this demo
                </span>
              </div>
              {xpCollected && (
                <span
                  role="status"
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '5px',
                    padding: '3px 9px',
                    borderRadius: '999px',
                    background: '#F4E6D0',
                    border: '1px solid rgba(182, 138, 75, 0.35)',
                    fontSize: '12px',
                    fontWeight: 600,
                    color: 'var(--t800-ink)',
                    whiteSpace: 'nowrap',
                    flexShrink: 0,
                  }}
                >
                  <img
                    src={ASSETS.xpPillStar}
                    alt=""
                    aria-hidden="true"
                    width={14}
                    height={14}
                    style={{ width: '14px', height: '14px' }}
                  />
                  <span>Star collected</span>
                </span>
              )}
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <img
                src={ASSETS.taskRewardGift}
                alt=""
                aria-hidden="true"
                width={32}
                height={32}
                style={{ width: '32px', height: '32px', objectFit: 'contain', flexShrink: 0 }}
              />
              <p style={{ fontSize: '14px', color: 'var(--t800-ink-soft)' }}>
                Saved locally for {safeSender} · {remainingChatsCount}{' '}
                {remainingChatsCount === 1 ? 'chat' : 'chats'} waiting in queue.
              </p>
            </div>

            <button
              type="button"
              className="t800-btn t800-btn-secondary"
              style={{ width: '100%', minHeight: '48px' }}
              onClick={onOpenChats}
            >
              <span>Open Chats</span>
            </button>
          </div>
        ) : isPriya ? (
          <>
            <SubtleConversationMotif />

            {/* A. Sender and message-count row + static task gift cue */}
            <div
              style={{
                position: 'relative',
                zIndex: 1,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                flexWrap: 'wrap',
                gap: '6px 8px',
              }}
            >
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '10px',
                  minWidth: 0,
                  flex: '1 1 160px',
                }}
              >
                <span
                  aria-hidden="true"
                  style={{
                    width: '38px',
                    height: '38px',
                    borderRadius: '999px',
                    background: 'var(--t800-cinnabar-tint)',
                    border: '1px solid rgba(169, 67, 48, 0.2)',
                    color: 'var(--t800-cinnabar)',
                    fontFamily: 'var(--t800-font-ui)',
                    fontSize: '15px',
                    fontWeight: 700,
                    display: 'grid',
                    placeItems: 'center',
                    flexShrink: 0,
                  }}
                >
                  {initial}
                </span>
                <div style={{ minWidth: 0, display: 'flex', flexDirection: 'column', gap: '1px' }}>
                  <span
                    style={{
                      fontFamily: 'var(--t800-font-ui)',
                      fontSize: '16px',
                      fontWeight: 700,
                      color: 'var(--t800-ink)',
                      lineHeight: 1.2,
                      whiteSpace: 'nowrap',
                    }}
                  >
                    {safeSender}
                  </span>
                  <span
                    style={{
                      fontSize: '12px',
                      fontWeight: 500,
                      color: 'var(--t800-ink-soft)',
                      lineHeight: 1.25,
                      whiteSpace: 'nowrap',
                    }}
                  >
                    Wedding · 60 pieces
                  </span>
                </div>
              </div>

              <div style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', flexShrink: 0 }}>
                <GlassIllustration
                  src={GLASS_ASSETS.icons.chats}
                  size={24}
                  fallback={
                    <img
                      src={ASSETS.taskGiftMarker}
                      alt=""
                      aria-hidden="true"
                      width={18}
                      height={18}
                      style={{ width: '18px', height: '18px', objectFit: 'contain', flexShrink: 0 }}
                    />
                  }
                />
                <span
                  className="tabular-nums"
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '5px',
                    padding: '4px 10px',
                    borderRadius: '999px',
                    background: 'rgba(226, 217, 206, 0.45)',
                    border: '1px solid rgba(182, 138, 75, 0.24)',
                    fontSize: '12px',
                    fontWeight: 500,
                    color: 'var(--t800-ink-soft)',
                    whiteSpace: 'nowrap',
                  }}
                >
                  <MessageCircle size={13} aria-hidden="true" />
                  <span>{countLabel}</span>
                </span>
              </div>
            </div>

            {/* B. Complete customer message */}
            <div
              style={{
                position: 'relative',
                zIndex: 1,
                background: 'rgba(244, 240, 232, 0.62)',
                borderRadius: '14px',
                padding: '14px 15px',
                display: 'flex',
                alignItems: 'center',
              }}
            >
              <p
                style={{
                  fontFamily: 'var(--t800-font-ui)',
                  fontSize: '16px',
                  lineHeight: 1.44,
                  fontWeight: 500,
                  color: 'var(--t800-ink)',
                  textAlign: 'left',
                  overflowWrap: 'anywhere',
                }}
              >
                {message}
              </p>
            </div>

            {/* C. Primary Reply + Accessible Skip-to-Back control (Fitts's law lower dock) */}
            <div
              style={{
                position: 'relative',
                zIndex: 1,
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
              }}
            >
              <button
                type="button"
                className="t800-btn t800-btn-primary t800-reply-cta"
                style={{
                  flex: 1,
                  minHeight: '52px',
                  fontSize: '15px',
                  fontWeight: 600,
                }}
                onClick={onReply}
              >
                <MessageCircle size={18} aria-hidden="true" />
                <span>{isPriya && safeSender === 'priya_gifts' ? 'Reply to Priya' : 'Reply'}</span>
              </button>

              {canSwipeDeck && (
                <button
                  type="button"
                  className="t800-btn t800-btn-secondary"
                  aria-label="Skip card to back of queue"
                  title="Skip to back of stack (or swipe left)"
                  style={{
                    minWidth: '48px',
                    minHeight: '52px',
                    padding: '0 14px',
                    flexShrink: 0,
                  }}
                  onClick={onSkipToBack}
                >
                  <SkipForward size={16} aria-hidden="true" />
                  <span>Skip</span>
                </button>
              )}
            </div>
          </>
        ) : (
          <>
            {/* Honest unspecified queued conversation card (2 of 3 or 3 of 3) */}
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '8px',
              }}
            >
              <span style={{ fontSize: '15px', fontWeight: 700, color: 'var(--t800-ink)' }}>
                Pending chat {unseenNumber} of {queueLength}
              </span>
              <span
                className="t800-badge t800-badge-waiting tabular-nums"
                style={{ fontSize: '12px' }}
              >
                In queue
              </span>
            </div>

            <div
              style={{
                background: 'rgba(244, 240, 232, 0.56)',
                borderRadius: '12px',
                padding: '10px 12px',
              }}
            >
              <p style={{ fontSize: '14px', lineHeight: 1.4, color: 'var(--t800-ink-soft)' }}>
                Customer details are not included in this sample. Open Chats to inspect, or skip left to cycle back to {safeSender}.
              </p>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <button
                type="button"
                className="t800-btn t800-btn-secondary"
                style={{ flex: 1, minHeight: '48px' }}
                onClick={onOpenChats}
              >
                <span>Open Chats</span>
              </button>
              <button
                type="button"
                className="t800-btn t800-btn-primary t800-reply-cta"
                aria-label="Skip card to back of queue"
                style={{ minHeight: '48px', padding: '0 14px', flexShrink: 0 }}
                onClick={onSkipToBack}
              >
                <SkipForward size={16} aria-hidden="true" />
                <span>Next card</span>
              </button>
            </div>
          </>
        )}
      </motion.section>
    </div>
  );
}
