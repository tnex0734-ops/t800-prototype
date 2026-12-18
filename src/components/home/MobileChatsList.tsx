import { useState } from 'react';
import { ArrowLeft, CheckCircle2, Clock, Instagram, RotateCcw } from 'lucide-react';
import { motion, useDragControls, useMotionValue, useReducedMotion } from 'motion/react';
import { FEATURED_CUSTOMER_TASK } from '../../data/demoData';

interface MobileChatsListProps {
  pendingChatCount: number;
  replySent: boolean;
  priyaDeferred: boolean;
  onOpenPriyaDetail: () => void;
  onDeferPriya: () => void;
  onRestorePriyaFromLater: () => void;
  onUndoSent: () => void;
  onBackHome: () => void;
}

export function MobileChatsList({
  pendingChatCount,
  replySent,
  priyaDeferred,
  onOpenPriyaDetail,
  onDeferPriya,
  onRestorePriyaFromLater,
  onUndoSent,
  onBackHome,
}: MobileChatsListProps) {
  const prefersReducedMotion = Boolean(useReducedMotion());
  const dragControls = useDragControls();
  const x = useMotionValue(0);
  const [showLaterToast, setShowLaterToast] = useState(false);

  const unspecifiedCount = replySent ? pendingChatCount : Math.max(pendingChatCount - 1, 0);

  const handleDefer = () => {
    x.set(0);
    onDeferPriya();
    setShowLaterToast(true);
  };

  const renderPriyaRow = (inLaterSection: boolean) => (
    <motion.div
      drag={!inLaterSection ? 'x' : false}
      dragListener={false}
      dragControls={dragControls}
      dragDirectionLock
      dragConstraints={{ left: 0, right: 0 }}
      dragElastic={{ left: 0.06, right: 0.4 }}
      onPointerDown={(e) => {
        if (inLaterSection) return;
        if ((e.target as HTMLElement).closest('button')) return;
        dragControls.start(e);
      }}
      onDragEnd={(_, info) => {
        if (!inLaterSection && (info.offset.x > 84 || info.velocity.x > 420)) {
          handleDefer();
        } else {
          x.set(0);
        }
      }}
      style={{
        x: prefersReducedMotion || inLaterSection ? 0 : x,
        touchAction: 'pan-y',
        borderBottom: '1px solid rgba(39, 37, 34, 0.1)',
        padding: '12px 0',
        display: 'flex',
        flexDirection: 'column',
        gap: '10px',
      }}
    >
      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: '10px' }}>
        <button
          type="button"
          onClick={onOpenPriyaDetail}
          style={{
            flex: 1,
            minHeight: '48px',
            textAlign: 'left',
            display: 'flex',
            flexDirection: 'column',
            gap: '4px',
          }}
        >
          <span style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
            <strong style={{ fontSize: '16px', color: 'var(--t800-ink)' }}>
              {FEATURED_CUSTOMER_TASK.handle}
            </strong>
            <span
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '4px',
                fontSize: '13px',
                fontWeight: 500,
                color: 'var(--t800-info-text)',
              }}
            >
              <Instagram size={13} aria-hidden="true" />
              <span>{FEATURED_CUSTOMER_TASK.channel}</span>
            </span>
          </span>
          <span style={{ fontSize: '14px', color: 'var(--t800-ink)', lineHeight: 1.4 }}>
            “{FEATURED_CUSTOMER_TASK.message}”
          </span>
        </button>

        <button
          type="button"
          className="t800-btn t800-btn-primary"
          style={{ minHeight: '44px', padding: '8px 14px', flexShrink: 0 }}
          onClick={onOpenPriyaDetail}
        >
          Reply
        </button>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '8px' }}>
        <span style={{ fontSize: '13px', color: 'var(--t800-ink-soft)' }}>
          {inLaterSection ? 'Moved to Later' : 'Swipe right for Reply later'}
        </span>
        {inLaterSection ? (
          <button
            type="button"
            className="t800-btn t800-btn-ghost"
            style={{ minHeight: '44px', padding: '6px 10px', fontSize: '13px' }}
            onClick={() => {
              setShowLaterToast(false);
              onRestorePriyaFromLater();
            }}
          >
            <RotateCcw size={14} aria-hidden="true" />
            <span>Move to pending</span>
          </button>
        ) : (
          <button
            type="button"
            className="t800-btn t800-btn-ghost"
            style={{ minHeight: '44px', padding: '6px 10px', fontSize: '13px', color: 'var(--t800-ink-soft)' }}
            onClick={handleDefer}
          >
            <Clock size={14} aria-hidden="true" />
            <span>Reply later</span>
          </button>
        )}
      </div>
    </motion.div>
  );

  return (
    <section
      aria-label="Chats waiting list"
      style={{
        padding: '12px 16px 18px',
        display: 'flex',
        flexDirection: 'column',
        gap: '12px',
      }}
    >
      {/* Header */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '10px',
          paddingBottom: '8px',
          borderBottom: '1px solid rgba(39, 37, 34, 0.1)',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <button
            type="button"
            onClick={onBackHome}
            aria-label="Back to Home"
            style={{
              width: '44px',
              height: '44px',
              borderRadius: '10px',
              display: 'grid',
              placeItems: 'center',
              color: 'var(--t800-ink)',
            }}
          >
            <ArrowLeft size={20} aria-hidden="true" />
          </button>
          <h2 style={{ fontSize: '20px', fontWeight: 700 }}>Chats</h2>
        </div>

        <span className="t800-badge t800-badge-waiting tabular-nums">
          {pendingChatCount} waiting
        </span>
      </div>

      {/* Moved-to-Later Undo toast */}
      {showLaterToast && priyaDeferred && (
        <div
          role="status"
          aria-live="polite"
          style={{
            background: 'var(--t800-waiting-bg)',
            color: 'var(--t800-waiting-text)',
            borderRadius: 'var(--t800-radius-control)',
            padding: '6px 12px',
            minHeight: '44px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '8px',
            fontSize: '13px',
            fontWeight: 600,
          }}
        >
          <span>Moved {FEATURED_CUSTOMER_TASK.handle} to Later</span>
          <button
            type="button"
            onClick={() => {
              setShowLaterToast(false);
              onRestorePriyaFromLater();
            }}
            style={{
              minHeight: '44px',
              padding: '0 8px',
              fontWeight: 700,
              color: 'var(--t800-waiting-text)',
            }}
          >
            Undo
          </button>
        </div>
      )}

      {/* Completed demo notice */}
      {replySent && (
        <div
          role="status"
          aria-live="polite"
          style={{
            background: 'var(--t800-success-bg)',
            color: 'var(--t800-success-text)',
            borderRadius: 'var(--t800-radius-control)',
            padding: '8px 12px',
            minHeight: '48px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '8px',
            fontSize: '14px',
            fontWeight: 600,
          }}
        >
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
            <CheckCircle2 size={16} aria-hidden="true" />
            <span>Reply recorded in this demo</span>
          </span>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
            <button
              type="button"
              onClick={onOpenPriyaDetail}
              style={{
                minHeight: '44px',
                padding: '0 10px',
                fontWeight: 700,
                color: 'var(--t800-cinnabar)',
              }}
            >
              View
            </button>
            <button
              type="button"
              onClick={onUndoSent}
              style={{
                minHeight: '44px',
                padding: '0 10px',
                fontWeight: 700,
                color: 'var(--t800-success-text)',
              }}
            >
              Undo
            </button>
          </div>
        </div>
      )}

      {/* Pending list */}
      <div>
        {!replySent && !priyaDeferred && renderPriyaRow(false)}

        <div
          style={{
            padding: '14px 2px',
            borderBottom: '1px solid rgba(39, 37, 34, 0.1)',
            display: 'flex',
            flexDirection: 'column',
            gap: '4px',
          }}
        >
          <strong className="tabular-nums" style={{ fontSize: '15px', color: 'var(--t800-ink)' }}>
            {unspecifiedCount} more {unspecifiedCount === 1 ? 'conversation' : 'conversations'}
          </strong>
          <span style={{ fontSize: '14px', color: 'var(--t800-ink-soft)' }}>
            Conversation details are not included in this sample.
          </span>
        </div>
      </div>

      {/* Later section */}
      {!replySent && priyaDeferred && (
        <div style={{ marginTop: '4px' }}>
          <div
            style={{
              fontSize: '14px',
              fontWeight: 700,
              color: 'var(--t800-ink-soft)',
              paddingBottom: '4px',
            }}
          >
            Later
          </div>
          {renderPriyaRow(true)}
        </div>
      )}
    </section>
  );
}
