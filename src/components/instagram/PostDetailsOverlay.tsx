import { useEffect, useRef } from 'react';
import { CalendarClock, Check, CheckCircle2, Hash, Image as ImageIcon, Layers, Pencil, RotateCcw, X } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { POST_APPROVALS } from '../../data/demoData';

interface PostDetailsOverlayProps {
  open: boolean;
  postApproved: boolean;
  scheduleLabel: string;
  reviewNote: string;
  onClose: () => void;
  onOpenEdit: () => void;
  onApprove: () => void;
  onResetApproval: () => void;
}

export function PostDetailsOverlay({
  open,
  postApproved,
  scheduleLabel,
  reviewNote,
  onClose,
  onOpenEdit,
  onApprove,
  onResetApproval,
}: PostDetailsOverlayProps) {
  const prefersReducedMotion = useReducedMotion();
  const closeRef = useRef<HTMLButtonElement | null>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);
  const post = POST_APPROVALS.featuredPost;

  useEffect(() => {
    if (open) {
      previousFocusRef.current = document.activeElement as HTMLElement | null;
      const t = window.setTimeout(() => closeRef.current?.focus(), 20);
      const onKeyDown = (e: KeyboardEvent) => {
        if (e.key === 'Escape') {
          onClose();
        }
      };
      window.addEventListener('keydown', onKeyDown);
      return () => {
        window.clearTimeout(t);
        window.removeEventListener('keydown', onKeyDown);
      };
    } else if (previousFocusRef.current) {
      previousFocusRef.current.focus();
      previousFocusRef.current = null;
    }
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: prefersReducedMotion ? 0 : 0.18 }}
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 75,
            display: 'grid',
            placeItems: 'center',
            padding: '24px',
          }}
        >
          <button
            type="button"
            tabIndex={-1}
            aria-label="Close post details"
            onClick={onClose}
            style={{
              position: 'absolute',
              inset: 0,
              background: 'rgba(39, 37, 34, 0.48)',
              border: 'none',
            }}
          />
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="t800-post-details-title"
            initial={prefersReducedMotion ? false : { scale: 0.97, opacity: 0.9 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { scale: 0.97, opacity: 0 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.2, ease: [0.22, 1, 0.36, 1] }}
            style={{
              position: 'relative',
              zIndex: 1,
              width: '100%',
              maxWidth: '620px',
              background: 'var(--t800-surface)',
              borderRadius: 'var(--t800-radius-card)',
              border: 'var(--t800-border-strong)',
              boxShadow: 'var(--t800-shadow-overlay)',
              padding: '24px',
              display: 'flex',
              flexDirection: 'column',
              gap: '18px',
              maxHeight: '90vh',
              overflowY: 'auto',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: '12px' }}>
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
                  <h2 id="t800-post-details-title" style={{ fontSize: '22px', fontWeight: 700 }}>
                    {post.productName}
                  </h2>
                  {postApproved ? (
                    <span className="t800-badge t800-badge-success">
                      <CheckCircle2 size={13} aria-hidden="true" />
                      <span>Approved in demo</span>
                    </span>
                  ) : (
                    <span className="t800-badge t800-badge-waiting">Awaiting approval</span>
                  )}
                </div>
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '12px',
                    flexWrap: 'wrap',
                    marginTop: '6px',
                    fontSize: '14px',
                    color: 'var(--t800-ink-soft)',
                  }}
                >
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: '5px' }}>
                    <CalendarClock size={15} aria-hidden="true" />
                    <span>{scheduleLabel}</span>
                  </span>
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: '5px' }}>
                    <Layers size={15} aria-hidden="true" />
                    <span>
                      {post.formatLabel} · {post.photoCount} photos
                    </span>
                  </span>
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: '5px' }}>
                    <Hash size={15} aria-hidden="true" />
                    <span>{post.hashtagCount} hashtags</span>
                  </span>
                </div>
              </div>

              <button
                ref={closeRef}
                type="button"
                onClick={onClose}
                aria-label="Close post details"
                style={{
                  width: '44px',
                  height: '44px',
                  borderRadius: 'var(--t800-radius-control)',
                  display: 'grid',
                  placeItems: 'center',
                  color: 'var(--t800-ink-soft)',
                  flexShrink: 0,
                }}
              >
                <X size={20} aria-hidden="true" />
              </button>
            </div>

            {/* Three neutral photo slot placeholders */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <div style={{ fontSize: '14px', fontWeight: 600, color: 'var(--t800-ink)' }}>
                Carousel photo slots ({post.photoCount})
              </div>
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
                  gap: '10px',
                }}
              >
                {[1, 2, 3].map((slot) => (
                  <div
                    key={slot}
                    style={{
                      background: 'var(--t800-canvas)',
                      border: '1px dashed rgba(39, 37, 34, 0.25)',
                      borderRadius: 'var(--t800-radius-control)',
                      padding: '18px 10px',
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: '6px',
                      minHeight: '112px',
                      textAlign: 'center',
                    }}
                  >
                    <ImageIcon size={20} color="var(--t800-ink-soft)" aria-hidden="true" />
                    <span style={{ fontSize: '13px', fontWeight: 600, color: 'var(--t800-ink)' }}>
                      Photo {slot}
                    </span>
                  </div>
                ))}
              </div>
              <p style={{ fontSize: '12px', color: 'var(--t800-ink-soft)' }}>
                Photo assets for {post.productName} are not attached to this sample.
              </p>
            </div>

            {/* Caption metadata */}
            <div
              style={{
                background: 'var(--t800-canvas)',
                borderRadius: 'var(--t800-radius-control)',
                padding: '14px',
                border: 'var(--t800-border)',
                display: 'flex',
                flexDirection: 'column',
                gap: '4px',
              }}
            >
              <div style={{ fontSize: '14px', fontWeight: 600, color: 'var(--t800-ink)' }}>
                Caption · {post.hashtagCount} hashtags
              </div>
              <p style={{ fontSize: '13px', color: 'var(--t800-ink-soft)' }}>
                Caption text and hashtag strings are not included in this sample.
              </p>
              {reviewNote && (
                <div style={{ fontSize: '13px', color: 'var(--t800-ink)', marginTop: '6px' }}>
                  <strong>Demo note:</strong> {reviewNote}
                </div>
              )}
            </div>

            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'flex-end',
                gap: '10px',
                flexWrap: 'wrap',
                paddingTop: '8px',
                borderTop: '1px solid rgba(39, 37, 34, 0.08)',
              }}
            >
              <button
                type="button"
                className="t800-btn t800-btn-secondary"
                onClick={() => {
                  onClose();
                  onOpenEdit();
                }}
              >
                <Pencil size={15} aria-hidden="true" />
                <span>Edit</span>
              </button>

              {postApproved ? (
                <button
                  type="button"
                  className="t800-btn t800-btn-secondary"
                  onClick={onResetApproval}
                >
                  <RotateCcw size={15} aria-hidden="true" />
                  <span>Undo</span>
                </button>
              ) : (
                <button type="button" className="t800-btn t800-btn-primary" onClick={onApprove}>
                  <Check size={16} aria-hidden="true" />
                  <span>Approve</span>
                </button>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
