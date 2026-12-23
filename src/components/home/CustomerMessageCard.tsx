import { useCallback, useEffect, useRef, useState } from 'react';
import { MessageCircle, SkipForward } from 'lucide-react';
import {
  animate,
  motion,
  useDragControls,
  useMotionValue,
  useReducedMotion,
  useTransform,
} from 'motion/react';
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
  const cardRef = useRef<HTMLElement | null>(null);
  const cardWidthRef = useRef(358);
  const [cardWidth, setCardWidth] = useState(358);
  const isSkippingRef = useRef(false);
  const mountedRef = useRef(true);
  const hasSkippedOnceRef = useRef(false);
  const activeAnimRef = useRef<{ stop: () => void } | null>(null);
  const activeOpacityAnimRef = useRef<{ stop: () => void } | null>(null);
  const [isExiting, setIsExiting] = useState(false);

  const x = useMotionValue(0);
  const cardOpacity = useMotionValue(1);
  const rotate = useTransform(x, [-240, 0, 120], [-1.7, 0, 0.7]);
  const dragDim = useTransform(x, [-260, -140, 0], [0.76, 0.94, 1]);
  const combinedOpacity = useTransform(
    [cardOpacity, dragDim],
    ([op, dim]) => (op as number) * (dim as number),
  );

  const safeSender = sender.trim() || 'Customer';
  const initial = safeSender.charAt(0).toUpperCase();
  const countLabel = `${messageCount} ${messageCount === 1 ? 'message' : 'messages'}`;
  const isPriya = activeCardId === 'priya';
  const unseenNumber = activeCardId === 'unseen-1' ? 2 : 3;

  const canSwipeDeck = !replySent && queueLength > 1;

  useEffect(() => {
    mountedRef.current = true;
    return () => {
      mountedRef.current = false;
      activeAnimRef.current?.stop();
      activeOpacityAnimRef.current?.stop();
    };
  }, []);

  useEffect(() => {
    const el = cardRef.current;
    if (!el) return;
    const measure = () => {
      const w = Math.round(el.getBoundingClientRect().width);
      if (w > 0 && Math.abs(w - cardWidthRef.current) > 1) {
        cardWidthRef.current = w;
        setCardWidth(w);
      }
    };
    measure();
    if (typeof ResizeObserver === 'undefined') return;
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, [activeCardId, replySent]);

  // Single source of truth for entrance and reset when the active card changes
  useEffect(() => {
    activeAnimRef.current?.stop();
    activeOpacityAnimRef.current?.stop();
    isSkippingRef.current = false;
    setIsExiting(false);

    if (!hasSkippedOnceRef.current) {
      x.set(0);
      cardOpacity.set(1);
      return;
    }

    if (prefersReducedMotion) {
      x.set(0);
      cardOpacity.set(0);
      activeOpacityAnimRef.current = animate(cardOpacity, 1, {
        duration: 0.14,
        ease: [0.22, 1, 0.36, 1],
      });
      return;
    }

    x.set(14);
    cardOpacity.set(0);
    activeAnimRef.current = animate(x, 0, {
      duration: 0.22,
      ease: [0.22, 1, 0.36, 1],
    });
    activeOpacityAnimRef.current = animate(cardOpacity, 1, {
      duration: 0.2,
      ease: [0.22, 1, 0.36, 1],
    });
  }, [activeCardId, replySent, prefersReducedMotion, x, cardOpacity]);

  const springBack = useCallback(() => {
    activeAnimRef.current?.stop();
    activeAnimRef.current = animate(x, 0, {
      type: 'spring',
      stiffness: 420,
      damping: 34,
      mass: 0.9,
    });
  }, [x]);

  const commitSkip = useCallback(() => {
    if (!canSwipeDeck || isSkippingRef.current) return;
    isSkippingRef.current = true;
    hasSkippedOnceRef.current = true;
    setIsExiting(true);

    activeAnimRef.current?.stop();
    activeOpacityAnimRef.current?.stop();

    const width = cardWidthRef.current || 358;

    if (prefersReducedMotion) {
      x.set(0);
      const opAnim = animate(cardOpacity, 0, {
        duration: 0.12,
        ease: [0.4, 0, 1, 1],
      });
      activeOpacityAnimRef.current = opAnim;
      opAnim.finished.then(() => {
        if (!mountedRef.current || !isSkippingRef.current) return;
        onSkipToBack();
      });
      return;
    }

    const xAnim = animate(x, -(width + 32), {
      duration: 0.2,
      ease: [0.32, 0.72, 0, 1],
    });
    const opAnim = animate(cardOpacity, 0, {
      duration: 0.18,
      ease: [0.4, 0, 1, 1],
    });
    activeAnimRef.current = xAnim;
    activeOpacityAnimRef.current = opAnim;

    xAnim.finished.then(() => {
      if (!mountedRef.current || !isSkippingRef.current) return;
      onSkipToBack();
    });
  }, [canSwipeDeck, prefersReducedMotion, x, cardOpacity, onSkipToBack]);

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
              top: '12px',
              bottom: '0px',
              borderRadius: '16px',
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
              top: '6px',
              bottom: '5px',
              borderRadius: '17px',
              background: '#F2ECE1',
              border: '1px solid var(--t800-line)',
              zIndex: 1,
            }}
          />
        </>
      )}

      <motion.section
        ref={cardRef}
        key={`${activeCardId}-${replySent ? 'done' : 'pending'}`}
        aria-label="Customer message card"
        className="glass-card"
        drag={canSwipeDeck && !prefersReducedMotion && !isExiting ? 'x' : false}
        dragListener={false}
        dragControls={dragControls}
        dragDirectionLock
        dragMomentum={false}
        dragConstraints={{ left: -cardWidth, right: 0 }}
        dragElastic={{ left: 0.12, right: 0.08 }}
        onPointerDown={(e) => {
          if (!canSwipeDeck || prefersReducedMotion || isSkippingRef.current) return;
          if ((e.target as HTMLElement).closest('button, a, input, textarea, [data-no-drag]')) return;
          activeAnimRef.current?.stop();
          activeOpacityAnimRef.current?.stop();
          cardOpacity.set(1);
          dragControls.start(e);
        }}
        onPointerCancel={() => {
          if (isSkippingRef.current) return;
          springBack();
        }}
        onDragEnd={(_, info) => {
          if (!canSwipeDeck || isSkippingRef.current) return;
          const width = cardWidthRef.current || 358;
          // Deliberate leftward threshold: 25% of card width (~89px at 358px) OR
          // leftward fling faster than 560 px/s with intentional leftward offset.
          const distanceThreshold = Math.max(76, Math.min(104, width * 0.25));
          const velocityThreshold = -560;
          const shouldSkip =
            info.offset.x < -distanceThreshold ||
            (info.velocity.x < velocityThreshold && info.offset.x < -16);
          if (shouldSkip) {
            commitSkip();
          } else {
            springBack();
          }
        }}
        style={{
          x: prefersReducedMotion ? 0 : x,
          rotate: prefersReducedMotion ? 0 : rotate,
          opacity: prefersReducedMotion ? cardOpacity : combinedOpacity,
          touchAction: canSwipeDeck && !prefersReducedMotion ? 'pan-y' : 'auto',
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
          userSelect: canSwipeDeck ? 'none' : undefined,
          WebkitUserSelect: canSwipeDeck ? 'none' : undefined,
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
                  aria-disabled={isExiting || undefined}
                  title="Skip to back of stack (or swipe left)"
                  style={{
                    minWidth: '48px',
                    minHeight: '52px',
                    padding: '0 14px',
                    flexShrink: 0,
                  }}
                  onClick={commitSkip}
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
                aria-disabled={isExiting || undefined}
                style={{ minHeight: '48px', padding: '0 14px', flexShrink: 0 }}
                onClick={commitSkip}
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
