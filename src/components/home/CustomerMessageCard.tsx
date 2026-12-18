import { MessageCircle } from 'lucide-react';
import { ASSETS } from '../../data/demoData';

interface CustomerMessageCardProps {
  sender: string;
  message: string;
  messageCount: number;
  replySent: boolean;
  xpCollected: boolean;
  remainingChatsCount: number;
  onReply: () => void;
  onOpenChats: () => void;
}

/**
 * Restrained tone-on-tone speech-bubble watermark placed behind the trailing empty corner.
 */
function SubtleConversationMotif() {
  return (
    <svg
      width="88"
      height="72"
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
  sender,
  message,
  messageCount,
  replySent,
  xpCollected,
  remainingChatsCount,
  onReply,
  onOpenChats,
}: CustomerMessageCardProps) {
  const safeSender = sender.trim() || 'Customer';
  const initial = safeSender.charAt(0).toUpperCase();
  const countLabel = `${messageCount} ${messageCount === 1 ? 'message' : 'messages'}`;

  return (
    <section
      aria-label="Customer message"
      style={{
        position: 'relative',
        overflow: 'hidden',
        flexShrink: 0,
        background: replySent ? 'var(--t800-task-reward-surface)' : 'var(--t800-surface)',
        border: replySent
          ? '1px solid var(--t800-task-reward-border)'
          : '1px solid var(--t800-stone)',
        borderRadius: '20px',
        padding: '16px',
        boxShadow: 'var(--t800-shadow-card)',
        display: 'flex',
        flexDirection: 'column',
        gap: '12px',
      }}
    >
      {!replySent ? (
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
              gap: '8px',
            }}
          >
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '10px',
                minWidth: 0,
                flex: 1,
              }}
            >
              <span
                aria-hidden="true"
                style={{
                  width: '36px',
                  height: '36px',
                  borderRadius: '999px',
                  background: 'var(--t800-cinnabar-tint)',
                  border: '1px solid rgba(169, 67, 48, 0.2)',
                  color: 'var(--t800-cinnabar)',
                  fontFamily: 'var(--t800-font-display)',
                  fontSize: '15px',
                  fontWeight: 700,
                  display: 'grid',
                  placeItems: 'center',
                  flexShrink: 0,
                }}
              >
                {initial}
              </span>
              <span
                style={{
                  fontFamily: 'var(--t800-font-display)',
                  fontSize: '16px',
                  fontWeight: 600,
                  color: 'var(--t800-ink)',
                  lineHeight: 1.25,
                  overflowWrap: 'anywhere',
                }}
              >
                {safeSender}
              </span>
            </div>

            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', flexShrink: 0 }}>
              <img
                src={ASSETS.taskGiftMarker}
                alt=""
                aria-hidden="true"
                width={18}
                height={18}
                style={{ width: '18px', height: '18px', objectFit: 'contain', flexShrink: 0 }}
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
              background: 'rgba(244, 240, 232, 0.56)',
              borderRadius: '12px',
              padding: '12px 14px',
            }}
          >
            <p
              style={{
                fontFamily: 'var(--t800-font-ui)',
                fontSize: '16px',
                lineHeight: 1.42,
                fontWeight: 500,
                color: 'var(--t800-ink)',
                textAlign: 'left',
                overflowWrap: 'anywhere',
              }}
            >
              {message}
            </p>
          </div>

          {/* C. Primary Reply action */}
          <button
            type="button"
            className="t800-btn t800-btn-primary t800-reply-cta"
            style={{
              position: 'relative',
              zIndex: 1,
              width: '100%',
              minHeight: '52px',
              fontSize: '16px',
              fontWeight: 600,
            }}
            onClick={onReply}
          >
            <MessageCircle size={18} aria-hidden="true" />
            <span>Reply</span>
          </button>
        </>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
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
                <span>XP collected</span>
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
              Saved locally for {safeSender} · {remainingChatsCount} chats waiting in queue.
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
      )}
    </section>
  );
}
