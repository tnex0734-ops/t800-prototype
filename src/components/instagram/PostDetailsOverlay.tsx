import { useRef } from 'react';
import {
  CalendarClock,
  Check,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Hash,
  Layers,
  Pencil,
  RotateCcw,
  X,
} from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { POST_APPROVALS, SILVER_DIYA_PHOTOS } from '../../data/demoData';
import { stepCarouselIndex, useDialogAccessibility } from './instagramHelpers';

interface PostDetailsOverlayProps {
  open: boolean;
  activePhotoIndex: number;
  onSelectPhoto: (index: number) => void;
  postApproved: boolean;
  isApproving: boolean;
  scheduleLabel: string;
  demoCaption: string;
  reviewNote: string;
  onClose: () => void;
  onOpenEdit: () => void;
  onApprove: () => void;
  onResetApproval: () => void;
}

export function PostDetailsOverlay({
  open,
  activePhotoIndex,
  onSelectPhoto,
  postApproved,
  isApproving,
  scheduleLabel,
  demoCaption,
  reviewNote,
  onClose,
  onOpenEdit,
  onApprove,
  onResetApproval,
}: PostDetailsOverlayProps) {
  const prefersReducedMotion = useReducedMotion();
  const dialogRef = useRef<HTMLDivElement | null>(null);
  const closeRef = useRef<HTMLButtonElement | null>(null);
  const post = POST_APPROVALS.featuredPost;
  const activePhoto = SILVER_DIYA_PHOTOS[activePhotoIndex] ?? SILVER_DIYA_PHOTOS[0];
  const effectiveCaption = demoCaption.trim() || post.captionText || '';

  useDialogAccessibility(open, onClose, dialogRef, closeRef);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: prefersReducedMotion ? 0 : 0.18 }}
          className="ig-modal-backdrop"
        >
          <button
            type="button"
            tabIndex={-1}
            aria-label="Close post details"
            onClick={onClose}
            className="ig-modal-scrim"
          />

          <motion.div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="t800-post-details-title"
            initial={prefersReducedMotion ? false : { scale: 0.98, opacity: 0.92 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { scale: 0.98, opacity: 0 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="ig-post-modal"
          >
            <div className="ig-modal-header">
              <div>
                <div className="ig-modal-title-group">
                  <h2 id="t800-post-details-title" className="ig-modal-title">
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

                <div className="ig-modal-meta-row">
                  <span>
                    <CalendarClock size={15} aria-hidden="true" />
                    <span>{scheduleLabel}</span>
                  </span>
                  <span>
                    <Layers size={15} aria-hidden="true" />
                    <span>
                      {post.formatLabel} · {post.photoCount} photos
                    </span>
                  </span>
                  <span>
                    <Hash size={15} aria-hidden="true" />
                    <span>{post.hashtagCount} hashtags included</span>
                  </span>
                </div>
              </div>

              <button
                ref={closeRef}
                type="button"
                onClick={onClose}
                aria-label="Close post details"
                className="ig-modal-close-btn"
              >
                <X size={20} aria-hidden="true" />
              </button>
            </div>

            {/* Large selected product image + carousel controls */}
            <div className="ig-modal-carousel">
              <div className="ig-modal-stage">
                <img src={activePhoto.src} alt={activePhoto.alt} />
              </div>

              <div className="ig-modal-stage-meta">
                <span className="tabular-nums">
                  Photo {activePhotoIndex + 1} of {SILVER_DIYA_PHOTOS.length}
                </span>
                <span>Prototype demo imagery</span>
              </div>

              <div className="ig-modal-thumb-row" role="group" aria-label="Select post photo">
                <button
                  type="button"
                  className="ig-carousel-arrow"
                  onClick={() =>
                    onSelectPhoto(
                      stepCarouselIndex(activePhotoIndex, -1, SILVER_DIYA_PHOTOS.length)
                    )
                  }
                  aria-label="Previous photo"
                >
                  <ChevronLeft size={18} aria-hidden="true" />
                </button>

                <div className="ig-modal-thumbs">
                  {SILVER_DIYA_PHOTOS.map((photo, index) => {
                    const isSelected = index === activePhotoIndex;
                    return (
                      <button
                        key={photo.id}
                        type="button"
                        onClick={() => onSelectPhoto(index)}
                        className={`ig-modal-thumb ${isSelected ? 'is-selected' : ''}`}
                        aria-label={`Select ${photo.shortLabel}`}
                        aria-pressed={isSelected}
                      >
                        <img src={photo.src} alt="" aria-hidden="true" />
                      </button>
                    );
                  })}
                </div>

                <button
                  type="button"
                  className="ig-carousel-arrow"
                  onClick={() =>
                    onSelectPhoto(
                      stepCarouselIndex(activePhotoIndex, 1, SILVER_DIYA_PHOTOS.length)
                    )
                  }
                  aria-label="Next photo"
                >
                  <ChevronRight size={18} aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* Caption & hashtags details on the same single overlay surface */}
            <div className="ig-modal-caption-box">
              <div style={{ fontSize: '14px', fontWeight: 600, color: 'var(--t800-ink)' }}>
                Caption
              </div>
              {effectiveCaption ? (
                <p
                  style={{
                    fontSize: '14px',
                    color: 'var(--t800-ink)',
                    whiteSpace: 'pre-wrap',
                    overflowWrap: 'anywhere',
                    lineHeight: 1.45,
                  }}
                >
                  {effectiveCaption}
                </p>
              ) : (
                <p style={{ fontSize: '13px', color: 'var(--t800-ink-soft)' }}>
                  Caption copy isn&apos;t included in the supplied sample data.
                </p>
              )}

              <div
                style={{
                  marginTop: '8px',
                  paddingTop: '8px',
                  borderTop: '1px solid var(--t800-line)',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '4px',
                }}
              >
                <div style={{ fontSize: '13px', fontWeight: 600, color: 'var(--t800-ink)' }}>
                  {post.hashtagCount} hashtags included
                </div>
                {post.hashtagNames && post.hashtagNames.length > 0 ? (
                  <div className="ig-hashtag-tags">
                    {post.hashtagNames.map((tag) => (
                      <span key={tag} className="ig-hashtag-pill">
                        {tag}
                      </span>
                    ))}
                  </div>
                ) : (
                  <span style={{ fontSize: '13px', color: 'var(--t800-ink-soft)' }}>
                    Hashtag names aren&apos;t supplied
                  </span>
                )}
              </div>

              {reviewNote && (
                <div style={{ fontSize: '13px', color: 'var(--t800-ink)', marginTop: '6px' }}>
                  <strong>Demo note:</strong> {reviewNote}
                </div>
              )}
            </div>

            <div className="ig-modal-footer">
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
                <button
                  type="button"
                  className="t800-btn t800-btn-primary"
                  onClick={onApprove}
                  disabled={isApproving}
                >
                  <Check size={16} aria-hidden="true" />
                  <span>{isApproving ? 'Approving…' : 'Approve'}</span>
                </button>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
