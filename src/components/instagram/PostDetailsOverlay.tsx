import { useEffect, useRef, useState } from 'react';
import {
  CalendarClock,
  Check,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Copy,
  Hash,
  Layers,
  Pencil,
  RotateCcw,
  X,
} from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ASSETS, GLASS_ASSETS, POST_APPROVALS, SILVER_DIYA_PHOTOS } from '../../data/demoData';
import type { ReviewChecklistState } from '../../types/t800';
import { GlassIllustration } from '../ui/GlassIllustration';
import { stepCarouselIndex, useDialogAccessibility } from './instagramHelpers';
import { SafeProductImage } from './SafeProductImage';

interface PostDetailsOverlayProps {
  open: boolean;
  activePhotoIndex: number;
  onSelectPhoto: (index: number) => void;
  postApproved: boolean;
  isApproving: boolean;
  scheduleLabel: string;
  demoCaption: string;
  reviewNote: string;
  checklist: ReviewChecklistState;
  onToggleChecklist: (key: keyof ReviewChecklistState) => void;
  onClose: () => void;
  onOpenEdit: () => void;
  onApprove: () => void;
  onResetApproval: () => void;
}

const CHECKLIST_ITEMS: readonly { key: keyof ReviewChecklistState; label: string }[] = [
  { key: 'photos', label: 'Photos reviewed' },
  { key: 'caption', label: 'Caption reviewed' },
  { key: 'hashtags', label: 'Hashtags reviewed' },
  { key: 'schedule', label: 'Schedule reviewed' },
];

export function PostDetailsOverlay({
  open,
  activePhotoIndex,
  onSelectPhoto,
  postApproved,
  isApproving,
  scheduleLabel,
  demoCaption,
  reviewNote,
  checklist,
  onToggleChecklist,
  onClose,
  onOpenEdit,
  onApprove,
  onResetApproval,
}: PostDetailsOverlayProps) {
  const prefersReducedMotion = useReducedMotion();
  const dialogRef = useRef<HTMLDivElement | null>(null);
  const closeRef = useRef<HTMLButtonElement | null>(null);
  const [copiedTag, setCopiedTag] = useState<string | null>(null);
  const copyTimerRef = useRef<number | null>(null);
  const post = POST_APPROVALS.featuredPost;
  const activePhoto = SILVER_DIYA_PHOTOS[activePhotoIndex] ?? SILVER_DIYA_PHOTOS[0];
  const effectiveCaption = demoCaption.trim() || post.captionText || '';
  const checkedCount = CHECKLIST_ITEMS.filter((item) => checklist[item.key]).length;

  useDialogAccessibility(open, onClose, dialogRef, closeRef);

  useEffect(() => {
    if (!open) return;
    const handleArrowNav = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      if (target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA')) {
        return;
      }
      if (event.key === 'ArrowLeft') {
        event.preventDefault();
        onSelectPhoto(stepCarouselIndex(activePhotoIndex, -1, SILVER_DIYA_PHOTOS.length));
      } else if (event.key === 'ArrowRight') {
        event.preventDefault();
        onSelectPhoto(stepCarouselIndex(activePhotoIndex, 1, SILVER_DIYA_PHOTOS.length));
      }
    };
    window.addEventListener('keydown', handleArrowNav);
    return () => window.removeEventListener('keydown', handleArrowNav);
  }, [open, activePhotoIndex, onSelectPhoto]);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
    };
  }, []);

  const handleCopyHashtag = async (tag: string) => {
    try {
      await navigator.clipboard.writeText(tag);
    } catch {
      // Clipboard may be unavailable in restricted contexts; still give local selection feedback.
    }
    setCopiedTag(tag);
    if (copyTimerRef.current !== null) window.clearTimeout(copyTimerRef.current);
    copyTimerRef.current = window.setTimeout(() => setCopiedTag(null), 1600);
  };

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
            className="ig-post-modal ig-post-modal--review"
          >
            <div className="ig-modal-header ig-modal-header--decorated">
              <img
                src={ASSETS.patternRadialRosette}
                alt=""
                aria-hidden="true"
                className="ig-modal-rosette-accent"
              />
              <div style={{ position: 'relative', zIndex: 1 }}>
                <div className="ig-modal-title-group">
                  <GlassIllustration src={GLASS_ASSETS.icons.diyaPair} size={28} />
                  <h2 id="t800-post-details-title" className="ig-modal-title">
                    {post.productName}
                  </h2>
                  {postApproved ? (
                    <span className="t800-badge t800-badge-success t800-check-pop">
                      <CheckCircle2 size={13} aria-hidden="true" />
                      <span>{post.productName} approved</span>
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
                    <span>{post.hashtagCount} hashtags</span>
                  </span>
                </div>
              </div>

              <button
                ref={closeRef}
                type="button"
                onClick={onClose}
                aria-label="Close post details"
                className="ig-modal-close-btn"
                style={{ position: 'relative', zIndex: 1 }}
              >
                <X size={20} aria-hidden="true" />
              </button>
            </div>

            <img
              src={ASSETS.patternCraftDivider}
              alt=""
              aria-hidden="true"
              className="ig-craft-divider"
            />

            {/* Balanced two-column review layout */}
            <div className="ig-modal-review-grid">
              {/* Left: Media review carousel */}
              <div className="ig-modal-carousel">
                <div className="ig-modal-stage ig-modal-stage--review">
                  <AnimatePresence mode="wait" initial={false}>
                    <motion.div
                      key={activePhoto.id}
                      initial={prefersReducedMotion ? false : { opacity: 0.4 }}
                      animate={{ opacity: 1 }}
                      exit={prefersReducedMotion ? undefined : { opacity: 0.4 }}
                      transition={{ duration: prefersReducedMotion ? 0 : 0.16, ease: [0.22, 1, 0.36, 1] }}
                      className="ig-modal-stage-inner"
                    >
                      <SafeProductImage src={activePhoto.src} alt={activePhoto.alt} />
                    </motion.div>
                  </AnimatePresence>
                </div>

                <div className="ig-modal-stage-meta">
                  <span className="tabular-nums">
                    Photo {activePhotoIndex + 1} of {SILVER_DIYA_PHOTOS.length}
                  </span>
                  <span>Use ← / → keys · Prototype imagery</span>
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
                          <SafeProductImage src={photo.src} alt="" compact />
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

              {/* Right: Caption, hashtags, schedule & optional publishing checklist */}
              <div className="ig-modal-details-col">
                <div className="ig-modal-caption-box">
                  <div className="ig-detail-subhead">Caption</div>
                  {effectiveCaption ? (
                    <p className="ig-modal-caption-text">{effectiveCaption}</p>
                  ) : (
                    <p className="ig-caption-missing">
                      Caption text not supplied in sample data.
                    </p>
                  )}

                  <div className="ig-modal-divider-block">
                    <div className="ig-detail-subhead">
                      <Hash size={13} aria-hidden="true" />
                      <span>{post.hashtagCount} hashtags included</span>
                    </div>
                    {post.hashtagNames && post.hashtagNames.length > 0 ? (
                      <div className="ig-hashtag-tags" role="group" aria-label="Post hashtags">
                        {post.hashtagNames.map((tag) => {
                          const isCopied = copiedTag === tag;
                          return (
                            <button
                              key={tag}
                              type="button"
                              className={`ig-hashtag-chip-btn ${isCopied ? 'is-copied' : ''}`}
                              onClick={() => handleCopyHashtag(tag)}
                              aria-label={isCopied ? `${tag} copied` : `Copy hashtag ${tag}`}
                            >
                              <span>{isCopied ? `${tag} · Copied` : tag}</span>
                              {isCopied ? (
                                <Check size={12} aria-hidden="true" />
                              ) : (
                                <Copy size={12} aria-hidden="true" />
                              )}
                            </button>
                          );
                        })}
                      </div>
                    ) : (
                      <span className="ig-hashtag-missing">
                        Individual hashtag names were not supplied in the sample data.
                      </span>
                    )}
                  </div>

                  <div className="ig-modal-divider-block">
                    <div className="ig-detail-subhead">Schedule</div>
                    <div className="ig-modal-schedule-value">
                      <CalendarClock size={15} aria-hidden="true" />
                      <span>{scheduleLabel}</span>
                    </div>
                  </div>

                  {reviewNote && (
                    <div className="ig-post-review-note" style={{ marginTop: '6px' }}>
                      <strong>Demo note:</strong> {reviewNote}
                    </div>
                  )}
                </div>

                {/* Lightweight optional publishing checklist (never blocks approval) */}
                <fieldset className="ig-review-checklist">
                  <legend className="ig-review-checklist-legend">
                    <span>Publishing checklist</span>
                    <span className="ig-review-checklist-meta tabular-nums">
                      Optional · {checkedCount}/{CHECKLIST_ITEMS.length}
                    </span>
                  </legend>
                  <div className="ig-review-checklist-grid">
                    {CHECKLIST_ITEMS.map((item) => {
                      const checked = checklist[item.key];
                      return (
                        <label
                          key={item.key}
                          className={`ig-checklist-row ${checked ? 'is-checked' : ''}`}
                        >
                          <input
                            type="checkbox"
                            checked={checked}
                            onChange={() => onToggleChecklist(item.key)}
                            className="ig-popover-checkbox"
                          />
                          <span>{item.label}</span>
                        </label>
                      );
                    })}
                  </div>
                </fieldset>
              </div>
            </div>

            <div className="ig-modal-footer">
              <span className="ig-modal-footer-note" role="status" aria-live="polite">
                {postApproved
                  ? `${post.productName} approved (local demo — not published to Instagram).`
                  : 'Local demo preview — closing will not approve or discard.'}
              </span>
              <div className="ig-modal-footer-actions">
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
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
