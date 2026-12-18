import { useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  Check,
  Instagram,
  RotateCcw,
  Send,
} from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import {
  ASSETS,
  FEATURED_CUSTOMER_TASK,
  PRIYA_REPLY_SUGGESTIONS,
} from '../../data/demoData';
import type { ReplySuggestion } from '../../types/t800';

interface MobileChatDetailProps {
  replySent: boolean;
  sentReplies: string[];
  remainingChatsCount: number;
  xpCollected?: boolean;
  suggestionsAvailable?: boolean;
  onSendReply: (text: string) => void;
  onUndoSent: () => void;
  onBackToChats: () => void;
  onBackHome?: () => void;
}

export function MobileChatDetail({
  replySent,
  sentReplies,
  remainingChatsCount,
  xpCollected = false,
  suggestionsAvailable = true,
  onSendReply,
  onUndoSent,
  onBackToChats,
  onBackHome,
}: MobileChatDetailProps) {
  const prefersReducedMotion = useReducedMotion();
  const [draft, setDraft] = useState('');
  const [selectedSuggestionId, setSelectedSuggestionId] = useState<string | null>(null);
  const [savedCustomDraft, setSavedCustomDraft] = useState<string | null>(null);
  const [previewFallback, setPreviewFallback] = useState(false);
  const [validationError, setValidationError] = useState<string | null>(null);
  const [isSending, setIsSending] = useState(false);
  const timerRef = useRef<number | null>(null);
  const textareaRef = useRef<HTMLTextAreaElement | null>(null);
  const threadRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (sentReplies.length > 0 && threadRef.current) {
      threadRef.current.scrollTop = threadRef.current.scrollHeight;
    }
  }, [sentReplies.length]);

  const showSuggestions = suggestionsAvailable && !previewFallback;
  const activeSuggestion = PRIYA_REPLY_SUGGESTIONS.find(
    (item) => item.id === selectedSuggestionId,
  );
  const isEditedFromSuggestion =
    Boolean(activeSuggestion) && draft !== activeSuggestion?.text;

  useEffect(() => {
    return () => {
      if (timerRef.current) window.clearTimeout(timerRef.current);
    };
  }, []);

  const handleSelectSuggestion = (suggestion: ReplySuggestion) => {
    const hasCustomOrEditedDraft =
      draft.trim().length > 0 &&
      (selectedSuggestionId === null || isEditedFromSuggestion) &&
      draft !== suggestion.text;

    if (hasCustomOrEditedDraft) {
      setSavedCustomDraft(draft);
    }

    setDraft(suggestion.text);
    setSelectedSuggestionId(suggestion.id);
    if (validationError) setValidationError(null);
    textareaRef.current?.focus();
  };

  const handleRestorePreviousDraft = () => {
    if (savedCustomDraft === null) return;
    setDraft(savedCustomDraft);
    setSelectedSuggestionId(null);
    setSavedCustomDraft(null);
    textareaRef.current?.focus();
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (isSending) return;
    const trimmed = draft.trim();
    if (!trimmed) {
      setValidationError('Enter a reply before sending.');
      return;
    }
    setValidationError(null);
    setIsSending(true);
    timerRef.current = window.setTimeout(() => {
      setIsSending(false);
      setDraft('');
      setSelectedSuggestionId(null);
      setSavedCustomDraft(null);
      onSendReply(trimmed);
    }, 180);
  };

  const canSend = !isSending && draft.trim().length > 0;

  return (
    <div
      style={{
        flex: 1,
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        minHeight: 0,
      }}
    >
      {/* 1. Conversation header + 2. Scrollable customer message thread */}
      <div
        ref={threadRef}
        style={{
          padding: '10px 16px',
          overflowY: 'auto',
          display: 'flex',
          flexDirection: 'column',
          gap: '10px',
          flex: 1,
          minHeight: 0,
        }}
      >
        {/* Conversation header */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            paddingBottom: '8px',
            borderBottom: '1px solid rgba(39, 37, 34, 0.1)',
          }}
        >
          <button
            type="button"
            onClick={onBackToChats}
            aria-label="Back to Chats"
            style={{
              width: '44px',
              height: '44px',
              borderRadius: '10px',
              display: 'grid',
              placeItems: 'center',
              color: 'var(--t800-ink)',
              flexShrink: 0,
            }}
          >
            <ArrowLeft size={20} aria-hidden="true" />
          </button>
          <div style={{ minWidth: 0 }}>
            <h2
              style={{
                fontSize: '18px',
                fontWeight: 700,
                lineHeight: 1.2,
                color: 'var(--t800-ink)',
              }}
            >
              {FEATURED_CUSTOMER_TASK.handle}
            </h2>
            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '5px',
                fontSize: '13px',
                color: 'var(--t800-info-text)',
                fontWeight: 500,
              }}
            >
              <Instagram size={13} aria-hidden="true" />
              <span>{FEATURED_CUSTOMER_TASK.channel}</span>
            </div>
          </div>
        </div>

        {/* Full Incoming Customer Message */}
        <div
          style={{
            background: 'var(--t800-surface-raised)',
            border: 'var(--t800-border)',
            borderRadius: 'var(--t800-radius-card)',
            padding: '12px 14px',
          }}
        >
          <div
            style={{
              fontSize: '12px',
              color: 'var(--t800-ink-soft)',
              marginBottom: '3px',
            }}
          >
            Customer message
          </div>
          <p
            style={{
              fontSize: '15px',
              lineHeight: 1.42,
              fontWeight: 500,
              color: 'var(--t800-ink)',
            }}
          >
            “{FEATURED_CUSTOMER_TASK.message}”
          </p>
        </div>

        {/* Sent Demo Replies in Thread */}
        {sentReplies.map((replyText, index) => (
          <div
            key={`${index}-${replyText.slice(0, 16)}`}
            style={{
              alignSelf: 'flex-end',
              maxWidth: '90%',
              background: '#EFE7DA',
              border: '1px solid rgba(39, 37, 34, 0.14)',
              borderRadius: '14px',
              padding: '10px 13px',
            }}
          >
            <div
              style={{
                fontSize: '12px',
                fontWeight: 600,
                color: 'var(--t800-ink-soft)',
                marginBottom: '2px',
              }}
            >
              Your reply (demo)
            </div>
            <p
              style={{
                fontSize: '14px',
                lineHeight: 1.4,
                color: 'var(--t800-ink)',
                overflowWrap: 'anywhere',
              }}
            >
              {replyText}
            </p>
          </div>
        ))}

        {/* Local Demo Confirmation Banner + Task Gift & XP Collected Cue */}
        {replySent && (
          <motion.div
            role="status"
            aria-live="polite"
            initial={prefersReducedMotion ? false : { opacity: 0.88, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.18, ease: [0.22, 1, 0.36, 1] }}
            style={{
              background: 'var(--t800-task-reward-surface)',
              border: '1px solid var(--t800-task-reward-border)',
              borderRadius: 'var(--t800-radius-card)',
              padding: '9px 12px',
              display: 'flex',
              flexDirection: 'column',
              gap: '7px',
              flexShrink: 0,
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '8px', flexWrap: 'wrap' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '7px' }}>
                <img
                  src={ASSETS.completionCheck}
                  alt=""
                  aria-hidden="true"
                  width={20}
                  height={20}
                  style={{ width: '20px', height: '20px' }}
                />
                <strong style={{ fontSize: '14px', color: 'var(--t800-success-text)' }}>
                  Reply added to the conversation.
                </strong>
              </div>
              {xpCollected && (
                <span
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '4px',
                    padding: '2px 8px',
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
                    width={13}
                    height={13}
                    style={{ width: '13px', height: '13px' }}
                  />
                  <span>XP collected</span>
                </span>
              )}
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <motion.img
                src={ASSETS.taskRewardGift}
                alt=""
                aria-hidden="true"
                width={32}
                height={32}
                initial={prefersReducedMotion ? false : { scale: 0.78, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: prefersReducedMotion ? 0 : 0.2, ease: [0.22, 1, 0.36, 1] }}
                style={{ width: '32px', height: '32px', objectFit: 'contain', flexShrink: 0 }}
              />
              <p style={{ fontSize: '13px', color: 'var(--t800-ink-soft)', flex: 1 }}>
                Saved locally — not sent to Instagram. {remainingChatsCount}{' '}
                {remainingChatsCount === 1 ? 'chat' : 'chats'} waiting.
              </p>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
              {onBackHome && (
                <button
                  type="button"
                  className="t800-btn t800-btn-primary"
                  style={{ minHeight: '44px', flex: '1 1 auto' }}
                  onClick={onBackHome}
                >
                  <span>Back to today&apos;s work</span>
                </button>
              )}
              <button
                type="button"
                className="t800-btn t800-btn-secondary"
                style={{ minHeight: '44px' }}
                onClick={onUndoSent}
              >
                <RotateCcw size={15} aria-hidden="true" />
                <span>Undo</span>
              </button>
            </div>
          </motion.div>
        )}
      </div>

      {/* 3. All 3 Suggested replies stacked vertically + 4. Editable composer + 5. Send reply */}
      <form
        onSubmit={handleSubmit}
        style={{
          background: 'var(--t800-surface)',
          borderTop: 'var(--t800-border-strong)',
          padding: '8px 14px 10px',
          display: 'flex',
          flexDirection: 'column',
          gap: '8px',
          flexShrink: 0,
        }}
      >
        {/* 3. Compact vertically stacked Suggested replies (no horizontal scroll) */}
        <section aria-label="Suggested replies">
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '8px',
              marginBottom: '4px',
            }}
          >
            <span
              style={{
                fontSize: '13px',
                fontWeight: 600,
                color: 'var(--t800-ink)',
              }}
            >
              Suggested replies
            </span>

            {suggestionsAvailable && (
              <button
                type="button"
                onClick={() => setPreviewFallback((prev) => !prev)}
                style={{
                  minHeight: '44px',
                  padding: '0 6px',
                  margin: '-10px 0',
                  fontSize: '12px',
                  fontWeight: 600,
                  color: 'var(--t800-ink-soft)',
                  textDecoration: 'underline',
                  textUnderlineOffset: '3px',
                }}
              >
                {previewFallback ? 'Show suggestions' : 'Preview fallback'}
              </button>
            )}
          </div>

          {showSuggestions ? (
            <div
              role="group"
              aria-label="Three contextual reply choices"
              style={{
                display: 'flex',
                flexDirection: 'column',
                gap: '6px',
              }}
            >
              {PRIYA_REPLY_SUGGESTIONS.map((suggestion) => {
                const isSelected = selectedSuggestionId === suggestion.id;
                return (
                  <button
                    key={suggestion.id}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => handleSelectSuggestion(suggestion)}
                    style={{
                      width: '100%',
                      minHeight: '44px',
                      padding: '6px 11px',
                      borderRadius: '10px',
                      textAlign: 'left',
                      display: 'flex',
                      flexDirection: 'column',
                      justifyContent: 'center',
                      gap: '1px',
                      background: isSelected
                        ? '#FBF4F1'
                        : 'var(--t800-surface-raised)',
                      border: isSelected
                        ? '2px solid var(--t800-accent)'
                        : '1px solid rgba(39, 37, 34, 0.16)',
                      color: 'var(--t800-ink)',
                    }}
                  >
                    <span
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '5px',
                        fontSize: '13px',
                        fontWeight: 700,
                        color: isSelected
                          ? 'var(--t800-accent)'
                          : 'var(--t800-ink)',
                      }}
                    >
                      {isSelected && <Check size={13} aria-hidden="true" />}
                      <span>{suggestion.intentLabel}</span>
                    </span>
                    <span
                      style={{
                        fontSize: '12px',
                        lineHeight: 1.25,
                        color: 'var(--t800-ink-soft)',
                        whiteSpace: 'nowrap',
                        overflow: 'hidden',
                        textOverflow: 'ellipsis',
                        width: '100%',
                      }}
                    >
                      {suggestion.text}
                    </span>
                  </button>
                );
              })}
            </div>
          ) : (
            <div
              role="status"
              style={{
                background: 'var(--t800-surface-raised)',
                border: '1px dashed rgba(39, 37, 34, 0.24)',
                borderRadius: '10px',
                padding: '9px 12px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '10px',
              }}
            >
              <div>
                <p
                  style={{
                    fontSize: '13px',
                    fontWeight: 600,
                    color: 'var(--t800-ink)',
                  }}
                >
                  I couldn’t prepare a reliable suggestion for this message.
                </p>
                <p
                  style={{
                    fontSize: '12px',
                    color: 'var(--t800-ink-soft)',
                    marginTop: '2px',
                  }}
                >
                  You can write your reply below.
                </p>
              </div>
              {suggestionsAvailable && (
                <button
                  type="button"
                  className="t800-btn t800-btn-secondary"
                  style={{ minHeight: '44px', flexShrink: 0 }}
                  onClick={() => setPreviewFallback(false)}
                >
                  Retry
                </button>
              )}
            </div>
          )}
        </section>

        {/* 4. Permanently editable Your reply composer */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '8px',
            }}
          >
            <label
              htmlFor="chat-detail-reply-input"
              style={{
                fontSize: '14px',
                fontWeight: 600,
                color: 'var(--t800-ink)',
              }}
            >
              Your reply
            </label>
            {savedCustomDraft !== null ? (
              <button
                type="button"
                onClick={handleRestorePreviousDraft}
                style={{
                  minHeight: '44px',
                  padding: '0 6px',
                  margin: '-12px 0',
                  fontSize: '12px',
                  fontWeight: 600,
                  color: 'var(--t800-accent)',
                  textDecoration: 'underline',
                  textUnderlineOffset: '3px',
                }}
              >
                Restore previous draft
              </button>
            ) : (
              <span style={{ fontSize: '12px', color: 'var(--t800-ink-soft)' }}>
                {isEditedFromSuggestion
                  ? 'Edited suggestion · Demo only'
                  : 'Write your own reply · Demo only'}
              </span>
            )}
          </div>

          <textarea
            ref={textareaRef}
            id="chat-detail-reply-input"
            rows={2}
            value={draft}
            disabled={isSending}
            onChange={(e) => {
              setDraft(e.target.value);
              if (validationError) setValidationError(null);
            }}
            placeholder={`Write your own reply to ${FEATURED_CUSTOMER_TASK.handle}…`}
            style={{
              width: '100%',
              minHeight: '56px',
              padding: '8px 12px',
              borderRadius: '10px',
              border: validationError
                ? '1.5px solid var(--t800-accent)'
                : '1.5px solid rgba(39, 37, 34, 0.24)',
              background: 'var(--t800-surface-raised)',
              fontSize: '16px',
              lineHeight: 1.38,
              color: 'var(--t800-ink)',
              resize: 'vertical',
            }}
          />

          {validationError && (
            <div
              role="alert"
              style={{
                fontSize: '13px',
                color: 'var(--t800-accent)',
                fontWeight: 500,
              }}
            >
              {validationError}
            </div>
          )}
        </div>

        {/* 5. Send reply in lower thumb zone */}
        <button
          type="submit"
          className="t800-btn t800-btn-primary"
          disabled={!canSend}
          style={{
            width: '100%',
            minHeight: '48px',
            opacity: canSend ? 1 : 0.55,
            cursor: canSend ? 'pointer' : 'not-allowed',
          }}
        >
          <Send size={16} aria-hidden="true" />
          <span>{isSending ? 'Saving demo reply…' : 'Send reply'}</span>
        </button>
      </form>
    </div>
  );
}
