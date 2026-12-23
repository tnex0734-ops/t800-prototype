import { useEffect, useRef, useState } from 'react';
import { X } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { POST_APPROVALS } from '../../data/demoData';
import { useDialogAccessibility } from './instagramHelpers';

interface PostReviewOverlayProps {
  open: boolean;
  scheduleValue: string;
  captionValue: string;
  noteValue: string;
  onClose: () => void;
  onSave: (nextSchedule: string, nextCaption: string, nextNote: string) => void;
}

export function PostReviewOverlay({
  open,
  scheduleValue,
  captionValue,
  noteValue,
  onClose,
  onSave,
}: PostReviewOverlayProps) {
  const [scheduleDraft, setScheduleDraft] = useState(scheduleValue);
  const [captionDraft, setCaptionDraft] = useState(captionValue);
  const [noteDraft, setNoteDraft] = useState(noteValue);
  const prefersReducedMotion = useReducedMotion();
  const drawerRef = useRef<HTMLElement | null>(null);
  const closeRef = useRef<HTMLButtonElement | null>(null);
  const post = POST_APPROVALS.featuredPost;

  useEffect(() => {
    if (open) {
      setScheduleDraft(scheduleValue);
      setCaptionDraft(captionValue);
      setNoteDraft(noteValue);
    }
  }, [open, scheduleValue, captionValue, noteValue]);

  useDialogAccessibility(open, onClose, drawerRef, closeRef);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(
      scheduleDraft.trim() || post.scheduleLabel,
      captionDraft.trim(),
      noteDraft.trim()
    );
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
            className="ig-modal-scrim"
          />

          <motion.aside
            ref={drawerRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="t800-post-review-title"
            initial={prefersReducedMotion ? false : { x: 40, opacity: 0.92 }}
            animate={{ x: 0, opacity: 1 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { x: 32, opacity: 0 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="ig-review-drawer"
          >
            <div style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <div>
                  <h2 id="t800-post-review-title" style={{ fontSize: '20px', fontWeight: 700 }}>
                    Edit post preview
                  </h2>
                  <p style={{ fontSize: '13px', color: 'var(--t800-ink-soft)', marginTop: '2px' }}>
                    {post.productName}
                  </p>
                </div>
                <button
                  ref={closeRef}
                  type="button"
                  onClick={onClose}
                  aria-label="Close post review drawer"
                  className="ig-modal-close-btn"
                >
                  <X size={20} aria-hidden="true" />
                </button>
              </div>

              <div className="ig-modal-caption-box" style={{ gap: '6px', fontSize: '14px' }}>
                <div style={{ fontWeight: 600 }}>Supplied metadata</div>
                <div>Title: {post.productName}</div>
                <div>
                  Format: {post.formatLabel} · {post.photoCount} photos
                </div>
                <div>{post.hashtagCount} hashtags · {post.hashtagCount} hashtag values not supplied</div>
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
                    className="ig-form-control"
                  />
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                  <label
                    htmlFor="post-caption-input"
                    style={{ fontSize: '14px', fontWeight: 600, color: 'var(--t800-ink)' }}
                  >
                    Caption preview (local demo only)
                  </label>
                  <textarea
                    id="post-caption-input"
                    rows={3}
                    value={captionDraft}
                    onChange={(e) => setCaptionDraft(e.target.value)}
                    placeholder="No supplied caption — leave blank or type local preview text..."
                    className="ig-form-control"
                    style={{ resize: 'vertical' }}
                  />
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                  <label
                    htmlFor="post-note-input"
                    style={{ fontSize: '14px', fontWeight: 600, color: 'var(--t800-ink)' }}
                  >
                    Owner review note (local demo only)
                  </label>
                  <textarea
                    id="post-note-input"
                    rows={2}
                    value={noteDraft}
                    onChange={(e) => setNoteDraft(e.target.value)}
                    placeholder="Optional local review note..."
                    className="ig-form-control"
                    style={{ resize: 'vertical' }}
                  />
                </div>
              </form>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              <div style={{ fontSize: '12px', color: 'var(--t800-ink-soft)' }}>
                Changes are stored in local demo state only and are not saved to Instagram.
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
