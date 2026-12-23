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
  const [sendError, setSendError] = useState<string | null>(null);
  const [isSending, setIsSending] = useState(false);
  const timerRef = useRef<number | null>(null);
  const textareaRef = useRef<HTMLTextAreaElement | null>(null);
  const threadRef = useRef<HTMLDivElement | null>(null);

  const totalMessages = 1 + sentReplies.length;
  const senderInitial = FEATURED_CUSTOMER_TASK.handle.charAt(0).toUpperCase();

  const activeSuggestion = PRIYA_REPLY_SUGGESTIONS.find(
    (item) => item.id === selectedSuggestionId,
  );
  const isEditedFromSuggestion =
    Boolean(activeSuggestion) && draft !== activeSuggestion?.text;

  useEffect(() => {
    if (sentReplies.length > 0 && threadRef.current) {
      threadRef.current.scrollTop = threadRef.current.scrollHeight;
    }
  }, [sentReplies.length]);

  useEffect(() => {
    const el = textareaRef.current;
    if (!el) return;
    el.style.height = 'auto';
    el.style.height = `${Math.min(el.scrollHeight, 104)}px`;
  }, [draft]);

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
    if (sendError) setSendError(null);
    textareaRef.current?.focus();
  };

  const handleRestorePreviousDraft = () => {
    if (savedCustomDraft === null) return;
    setDraft(savedCustomDraft);
    setSelectedSuggestionId(null);
    setSavedCustomDraft(null);
    textareaRef.current?.focus();
  };

  const attemptLocalSend = (text: string) => {
    setSendError(null);
    setIsSending(true);
    timerRef.current = window.setTimeout(() => {
      try {
        onSendReply(text);
        setIsSending(false);
        setDraft('');
        setSelectedSuggestionId(null);
        setSavedCustomDraft(null);
      } catch {
        setIsSending(false);
        setSendError('Could not save reply locally. Your draft is kept.');
      }
    }, 150);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (isSending) return;
    const trimmed = draft.trim();
    if (!trimmed) return;
    attemptLocalSend(trimmed);
  };

  const canSend = !isSending && draft.trim().length > 0;

  return (
    <div
      style={{
        flex: 1,
        display: 'flex',
        flexDirection: 'column',
        minHeight: 0,
        background: 'var(--t800-canvas)',
      }}
    >
      {/* A. Pinned Conversation Header */}
      <header
        style={{
          background: 'var(--t800-surface)',
          borderBottom: '1px solid rgba(39, 37, 34, 0.1)',
          padding: '8px 12px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '8px',
          flexShrink: 0,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', minWidth: 0, flex: 1 }}>
          <button
            type="button"
            onClick={onBackToChats}
            aria-label="Back to Chats"
            style={{
              width: '44px',
              height: '44px',
              marginLeft: '-6px',
              borderRadius: '10px',
              display: 'grid',
              placeItems: 'center',
              color: 'var(--t800-ink)',
              flexShrink: 0,
            }}
          >
            <ArrowLeft size={20} aria-hidden="true" />
          </button>

          <span
            aria-hidden="true"
            style={{
              width: '34px',
              height: '34px',
              borderRadius: '999px',
              background: 'var(--t800-cinnabar-tint)',
              border: '1px solid rgba(169, 67, 48, 0.22)',
              color: 'var(--t800-cinnabar)',
              fontFamily: 'var(--t800-font-ui)',
              fontSize: '14px',
              fontWeight: 700,
              display: 'grid',
              placeItems: 'center',
              flexShrink: 0,
            }}
          >
            {senderInitial}
          </span>

          <div style={{ minWidth: 0 }}>
            <h2
              style={{
                fontFamily: 'var(--t800-font-ui)',
                fontSize: '16px',
                fontWeight: 700,
                lineHeight: 1.2,
                color: 'var(--t800-ink)',
                whiteSpace: 'nowrap',
                overflow: 'hidden',
                textOverflow: 'ellipsis',
              }}
            >
              {FEATURED_CUSTOMER_TASK.handle}
            </h2>
            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '4px',
                fontSize: '12px',
                color: 'var(--t800-info-text)',
                fontWeight: 500,
              }}
            >
              <Instagram size={12} aria-hidden="true" />
              <span>{FEATURED_CUSTOMER_TASK.channel}</span>
            </div>
          </div>
        </div>

        <span
          className="tabular-nums"
          style={{
            fontSize: '12px',
            fontWeight: 500,
            color: 'var(--t800-ink-soft)',
            flexShrink: 0,
          }}
        >
          {totalMessages} {totalMessages === 1 ? 'message' : 'messages'}
        </span>
      </header>

      {/* B. Scrollable Message Thread */}
      <div
        ref={threadRef}
        aria-label="Conversation thread"
        style={{
          flex: 1,
          minHeight: 0,
          overflowY: 'auto',
          padding: '12px 14px 12px',
          display: 'flex',
          flexDirection: 'column',
          gap: '10px',
        }}
      >
        {/* Grounded conversation divider (no fabricated date/timestamp) */}
        <div
          style={{
            alignSelf: 'center',
            padding: '3px 10px',
            borderRadius: '999px',
            background: 'rgba(216, 208, 197, 0.35)',
            fontSize: '11px',
            fontWeight: 600,
            color: 'var(--t800-ink-soft)',
          }}
        >
          Instagram DM · Customer request
        </div>

        {/* Left-aligned Incoming Bubble */}
        <div
          style={{
            display: 'flex',
            alignItems: 'flex-end',
            gap: '8px',
            alignSelf: 'flex-start',
            maxWidth: '84%',
          }}
        >
          <span
            aria-hidden="true"
            style={{
              width: '26px',
              height: '26px',
              borderRadius: '999px',
              background: 'var(--t800-cinnabar-tint)',
              border: '1px solid rgba(169, 67, 48, 0.2)',
              color: 'var(--t800-cinnabar)',
              fontFamily: 'var(--t800-font-ui)',
              fontSize: '11px',
              fontWeight: 700,
              display: 'grid',
              placeItems: 'center',
              flexShrink: 0,
            }}
          >
            {senderInitial}
          </span>
          <div
            style={{
              background: '#FFFFFF',
              border: '1px solid rgba(39, 37, 34, 0.18)',
              boxShadow: '0 1px 4px rgba(39, 37, 34, 0.07)',
              borderRadius: '18px 18px 18px 4px',
              padding: '11px 14px',
            }}
          >
            <div
              style={{
                fontSize: '11px',
                fontWeight: 700,
                color: 'var(--t800-cinnabar)',
                marginBottom: '3px',
              }}
            >
              {FEATURED_CUSTOMER_TASK.handle}
            </div>
            <p
              style={{
                fontSize: '15px',
                lineHeight: 1.42,
                color: 'var(--t800-ink)',
                overflowWrap: 'anywhere',
              }}
            >
              {FEATURED_CUSTOMER_TASK.message}
            </p>
          </div>
        </div>

        {/* Right-aligned Outgoing Bubbles */}
        {sentReplies.map((replyText, index) => (
          <motion.div
            key={`${index}-${replyText.slice(0, 16)}`}
            initial={prefersReducedMotion ? false : { opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.18, ease: [0.22, 1, 0.36, 1] }}
            style={{
              alignSelf: 'flex-end',
              maxWidth: '82%',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'flex-end',
              gap: '3px',
            }}
          >
            <div
              style={{
                background: 'var(--t800-cinnabar)',
                color: '#FFFFFF',
                borderRadius: '18px 18px 4px 18px',
                padding: '11px 14px',
                boxShadow: '0 1px 4px rgba(39, 37, 34, 0.14)',
              }}
            >
              <p
                style={{
                  fontSize: '15px',
                  lineHeight: 1.42,
                  color: '#FFFFFF',
                  overflowWrap: 'anywhere',
                }}
              >
                {replyText}
              </p>
            </div>
            <span style={{ fontSize: '11px', fontWeight: 500, color: 'var(--t800-ink-soft)', paddingRight: '4px' }}>
              You · Sent in demo
            </span>
          </motion.div>
        ))}

        {/* Restrained Local Send Confirmation */}
        {replySent && (
          <div
            role="status"
            aria-live="polite"
            style={{
              alignSelf: 'stretch',
              marginTop: '2px',
              padding: '8px 10px',
              borderRadius: '12px',
              background: 'var(--t800-task-reward-surface)',
              border: '1px solid var(--t800-task-reward-border)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '8px',
              flexWrap: 'wrap',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px', flexWrap: 'wrap' }}>
              <img
                src={ASSETS.completionCheck}
                alt=""
                aria-hidden="true"
                width={17}
                height={17}
                style={{ width: '17px', height: '17px' }}
              />
              <span style={{ fontSize: '12px', fontWeight: 600, color: 'var(--t800-success-text)' }}>
                Saved locally · {remainingChatsCount} {remainingChatsCount === 1 ? 'chat' : 'chats'} waiting
              </span>
              {xpCollected && (
                <span
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '4px',
                    padding: '2px 7px',
                    borderRadius: '999px',
                    background: '#F4E6D0',
                    fontSize: '11px',
                    fontWeight: 600,
                    color: 'var(--t800-ink)',
                  }}
                >
                  <img
                    src={ASSETS.xpPillStar}
                    alt=""
                    aria-hidden="true"
                    width={12}
                    height={12}
                    style={{ width: '12px', height: '12px' }}
                  />
                  <span>Star collected</span>
                </span>
              )}
            </div>

            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
              {onBackHome && (
                <button
                  type="button"
                  onClick={onBackHome}
                  style={{
                    minHeight: '44px',
                    padding: '0 8px',
                    fontSize: '12px',
                    fontWeight: 600,
                    color: 'var(--t800-cinnabar)',
                  }}
                >
                  Today&apos;s work
                </button>
              )}
              <button
                type="button"
                onClick={onUndoSent}
                aria-label="Undo demo reply"
                style={{
                  minHeight: '44px',
                  padding: '0 8px',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '4px',
                  fontSize: '12px',
                  fontWeight: 600,
                  color: 'var(--t800-ink-soft)',
                }}
              >
                <RotateCcw size={13} aria-hidden="true" />
                <span>Undo</span>
              </button>
            </div>
          </div>
        )}
      </div>

      {/* C. Contextual Suggested Replies + D. Bottom-Anchored Composer */}
      <div
        style={{
          background: 'var(--t800-surface)',
          borderTop: '1px solid rgba(39, 37, 34, 0.1)',
          flexShrink: 0,
        }}
      >
        {/* C. Three Suggested Replies directly above composer */}
        <section
          aria-label="Suggested replies"
          style={{
            padding: '8px 12px 6px',
            borderBottom: '1px solid rgba(39, 37, 34, 0.06)',
          }}
        >
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '8px',
              marginBottom: '5px',
            }}
          >
            <span
              style={{
                fontSize: '12px',
                fontWeight: 600,
                color: 'var(--t800-ink-soft)',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '5px',
              }}
            >
              <img
                src={ASSETS.aiSpark}
                alt=""
                aria-hidden="true"
                width={13}
                height={13}
                style={{ width: '13px', height: '13px' }}
              />
              <span>Suggested replies</span>
            </span>
            {savedCustomDraft !== null && (
              <button
                type="button"
                onClick={handleRestorePreviousDraft}
                style={{
                  minHeight: '44px',
                  padding: '0 4px',
                  margin: '-14px 0',
                  fontSize: '12px',
                  fontWeight: 600,
                  color: 'var(--t800-cinnabar)',
                  textDecoration: 'underline',
                  textUnderlineOffset: '2px',
                }}
              >
                Restore draft
              </button>
            )}
          </div>

          {suggestionsAvailable ? (
            <div
              role="group"
              aria-label="Three contextual reply choices"
              style={{
                display: 'flex',
                flexDirection: 'column',
                gap: '5px',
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
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: '8px',
                      background: isSelected ? 'var(--t800-cinnabar-tint)' : 'var(--t800-canvas)',
                      border: isSelected
                        ? '1.5px solid var(--t800-cinnabar)'
                        : '1px solid rgba(39, 37, 34, 0.12)',
                      color: 'var(--t800-ink)',
                      transition:
                        'background-color var(--t800-duration-micro) var(--t800-ease-out), border-color var(--t800-duration-micro) var(--t800-ease-out)',
                    }}
                  >
                    <span
                      style={{
                        minWidth: 0,
                        flex: 1,
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '1px',
                      }}
                    >
                      <span
                        style={{
                          fontSize: '13px',
                          fontWeight: 700,
                          color: isSelected ? 'var(--t800-cinnabar)' : 'var(--t800-ink)',
                          lineHeight: 1.2,
                        }}
                      >
                        {suggestion.intentLabel}
                      </span>
                      <span
                        style={{
                          fontSize: '12px',
                          lineHeight: 1.25,
                          color: 'var(--t800-ink-soft)',
                          whiteSpace: 'nowrap',
                          overflow: 'hidden',
                          textOverflow: 'ellipsis',
                        }}
                      >
                        {suggestion.text}
                      </span>
                    </span>
                    {isSelected && (
                      <Check
                        size={15}
                        aria-hidden="true"
                        style={{ color: 'var(--t800-cinnabar)', flexShrink: 0 }}
                      />
                    )}
                  </button>
                );
              })}
            </div>
          ) : (
            <div
              role="status"
              style={{
                background: 'var(--t800-canvas)',
                border: '1px dashed rgba(39, 37, 34, 0.22)',
                borderRadius: '10px',
                padding: '9px 11px',
              }}
            >
              <p style={{ fontSize: '13px', fontWeight: 600, color: 'var(--t800-ink)' }}>
                Suggestions unavailable right now.
              </p>
              <p style={{ fontSize: '12px', color: 'var(--t800-ink-soft)', marginTop: '2px' }}>
                Write your reply below.
              </p>
            </div>
          )}
        </section>

        {/* D. Bottom-Anchored Composer Dock */}
        <form
          onSubmit={handleSubmit}
          style={{
            padding: '8px 12px 10px',
            display: 'flex',
            flexDirection: 'column',
            gap: '6px',
          }}
        >
          {sendError && (
            <div
              role="alert"
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '8px',
                padding: '6px 10px',
                borderRadius: '8px',
                background: 'var(--t800-error-bg)',
                color: 'var(--t800-error-text)',
                fontSize: '12px',
                fontWeight: 600,
              }}
            >
              <span>{sendError}</span>
              <button
                type="button"
                onClick={() => attemptLocalSend(draft.trim())}
                style={{
                  minHeight: '44px',
                  padding: '0 6px',
                  margin: '-10px 0',
                  fontSize: '12px',
                  fontWeight: 700,
                  textDecoration: 'underline',
                }}
              >
                Retry
              </button>
            </div>
          )}

          <div
            style={{
              display: 'flex',
              alignItems: 'flex-end',
              gap: '8px',
            }}
          >
            <textarea
              ref={textareaRef}
              id="chat-detail-reply-input"
              className="t800-chat-input"
              aria-label={`Message ${FEATURED_CUSTOMER_TASK.handle}`}
              rows={1}
              value={draft}
              disabled={isSending}
              onChange={(e) => {
                setDraft(e.target.value);
                if (sendError) setSendError(null);
              }}
              placeholder={`Write a reply to ${FEATURED_CUSTOMER_TASK.handle}…`}
              style={{
                flex: 1,
                minHeight: '44px',
                maxHeight: '104px',
                padding: '10px 14px',
                borderRadius: '22px',
                border: '1.5px solid rgba(39, 37, 34, 0.34)',
                background: '#FFFFFF',
                boxShadow: 'inset 0 1px 2px rgba(39, 37, 34, 0.05)',
                fontSize: '16px',
                lineHeight: 1.38,
                color: 'var(--t800-ink)',
                resize: 'none',
                overflowY: 'auto',
              }}
            />

            <button
              type="submit"
              aria-label="Send reply"
              disabled={!canSend}
              style={{
                width: '44px',
                height: '44px',
                borderRadius: '999px',
                background: canSend ? 'var(--t800-cinnabar)' : '#E7E0D5',
                border: canSend ? '1px solid var(--t800-cinnabar-deep)' : '1px solid rgba(39, 37, 34, 0.2)',
                color: canSend ? '#FFFFFF' : 'var(--t800-ink-soft)',
                display: 'grid',
                placeItems: 'center',
                flexShrink: 0,
                cursor: canSend ? 'pointer' : 'not-allowed',
                transition:
                  'background-color var(--t800-duration-micro) var(--t800-ease-out), transform var(--t800-duration-press) var(--t800-ease-out)',
              }}
            >
              <Send size={18} aria-hidden="true" />
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
