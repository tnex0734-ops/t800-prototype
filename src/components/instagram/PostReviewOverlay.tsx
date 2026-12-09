import { useEffect, useRef, useState } from 'react';
import { X } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { POST_APPROVALS } from '../../data/demoData';

interface PostReviewOverlayProps {
  open: boolean;
  scheduleValue: string;
  noteValue: string;
  onClose: () => void;
  onSave: (nextSchedule: string, nextNote: string) => void;
}

export function PostReviewOverlay({
  open,
  scheduleValue,
  noteValue,
  onClose,
  onSave,
}: PostReviewOverlayProps) {
  const [scheduleDraft, setScheduleDraft] = useState(scheduleValue);
  const [noteDraft, setNoteDraft] = useState(noteValue);
  const prefersReducedMotion = useReducedMotion();
  const previousFocusRef = useRef<HTMLElement | null>(null);
  const post = POST_APPROVALS.featuredPost;

  useEffect(() => {
    if (open) {
      setScheduleDraft(scheduleValue);
      setNoteDraft(noteValue);
    }
  }, [open, scheduleValue, noteValue]);

  useEffect(() => {
    if (open) {
      previousFocusRef.current = document.activeElement as HTMLElement | null;
      const onKeyDown = (e: KeyboardEvent) => {
        if (e.key === 'Escape') {
          onClose();
        }
      };
      window.addEventListener('keydown', onKeyDown);
      return () => window.removeEventListener('keydown', onKeyDown);
    } else if (previousFocusRef.current) {
      previousFocusRef.current.focus();
      previousFocusRef.current = null;
    }
  }, [open, onClose]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(scheduleDraft.trim() || post.scheduleLabel, noteDraft.trim());
    onClose();
  };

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
            zIndex: 80,
            display: 'flex',
            justifyContent: 'flex-end',
          }}
        >
          <button
            type="button"
            tabIndex={-1}
            aria-label="Close post review drawer"
            onClick={onClose}
            style={{
              position: 'absolute',
              inset: 0,
              background: 'rgba(39, 37, 34, 0.48)',
              border: 'none',
            }}
          />
          <motion.aside
            role="dialog"
            aria-modal="true"
            aria-label={`Review ${post.productName} post`}
            initial={prefersReducedMotion ? false : { x: 40, opacity: 0.9 }}
            animate={{ x: 0, opacity: 1 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { x: 32, opacity: 0 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.24, ease: [0.22, 1, 0.36, 1] }}
            style={{
              position: 'relative',
              zIndex: 1,
              width: '440px',
              maxWidth: '100vw',
              height: '100%',
              background: 'var(--t800-surface)',
              borderLeft: 'var(--t800-border-strong)',
              boxShadow: 'var(--t800-shadow-overlay)',
              padding: '24px',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              gap: '20px',
              overflowY: 'auto',
            }}
          >
            <div style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <div>
                  <h2 style={{ fontSize: '20px', fontWeight: 700 }}>Review post details</h2>
                  <p style={{ fontSize: '13px', color: 'var(--t800-ink-soft)', marginTop: '2px' }}>
                    {post.productName}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close post review drawer"
                  style={{
                    width: '44px',
                    height: '44px',
                    borderRadius: 'var(--t800-radius-control)',
                    display: 'grid',
                    placeItems: 'center',
                    color: 'var(--t800-ink-soft)',
                  }}
                >
                  <X size={20} aria-hidden="true" />
                </button>
              </div>

              <div
                style={{
                  background: 'var(--t800-canvas)',
                  borderRadius: 'var(--t800-radius-control)',
                  padding: '14px',
                  border: 'var(--t800-border)',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '8px',
                  fontSize: '14px',
                }}
              >
                <div style={{ fontWeight: 600 }}>Supplied metadata</div>
                <div>Product: {post.productName}</div>
                <div>
                  Format: {post.formatLabel} · {post.photoCount} photos
                </div>
                <div>Caption: {post.hashtagCount} hashtags (copy not provided in brief)</div>
              </div>

              <form
                id="post-review-form"
                onSubmit={handleSubmit}
                style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}
              >
                <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                  <label
                    htmlFor="post-schedule-input"
                    style={{ fontSize: '14px', fontWeight: 600, color: 'var(--t800-ink)' }}
                  >
                    Scheduled slot
                  </label>
                  <input
                    id="post-schedule-input"
                    type="text"
                    value={scheduleDraft}
                    onChange={(e) => setScheduleDraft(e.target.value)}
                    style={{
                      minHeight: '44px',
                      padding: '10px 12px',
                      borderRadius: 'var(--t800-radius-control)',
                      border: 'var(--t800-border-strong)',
                      background: 'var(--t800-surface-raised)',
                      fontSize: '14px',
                    }}
                  />
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                  <label
                    htmlFor="post-note-input"
                    style={{ fontSize: '14px', fontWeight: 600, color: 'var(--t800-ink)' }}
                  >
                    Owner review note (demo only)
                  </label>
                  <textarea
                    id="post-note-input"
                    rows={3}
                    value={noteDraft}
                    onChange={(e) => setNoteDraft(e.target.value)}
                    placeholder="Add a local review note..."
                    style={{
                      padding: '10px 12px',
                      borderRadius: 'var(--t800-radius-control)',
                      border: 'var(--t800-border-strong)',
                      background: 'var(--t800-surface-raised)',
                      fontSize: '14px',
                      resize: 'vertical',
                    }}
                  />
                </div>
              </form>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              <div style={{ fontSize: '12px', color: 'var(--t800-ink-soft)' }}>
                Changes are stored locally in this demo and are not sent to Instagram.
              </div>
              <div style={{ display: 'flex', gap: '10px' }}>
                <button
                  type="button"
                  className="t800-btn t800-btn-secondary"
                  style={{ flex: 1 }}
                  onClick={onClose}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  form="post-review-form"
                  className="t800-btn t800-btn-primary"
                  style={{ flex: 1 }}
                >
                  Save demo changes
                </button>
              </div>
            </div>
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
