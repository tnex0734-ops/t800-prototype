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
} from 'lucide-react';
import { GLASS_ASSETS, POST_APPROVALS, SILVER_DIYA_PHOTOS } from '../../data/demoData';
import { stepCarouselIndex } from './instagramHelpers';
import { SafeProductImage } from './SafeProductImage';

interface PostApprovalCardProps {
  activePhotoIndex: number;
  onSelectPhoto: (index: number) => void;
  postApproved: boolean;
  isApproving: boolean;
  approvalNotice: string | null;
  editedSchedule: string;
  demoCaption: string;
  reviewNote: string;
  onOpenDetails: () => void;
  onEdit: () => void;
  onApprove: () => void;
  onResetApproval: () => void;
}

export function PostApprovalCard({
  activePhotoIndex,
  onSelectPhoto,
  postApproved,
  isApproving,
  approvalNotice,
  editedSchedule,
  demoCaption,
  reviewNote,
  onOpenDetails,
  onEdit,
  onApprove,
  onResetApproval,
}: PostApprovalCardProps) {
  const post = POST_APPROVALS.featuredPost;
  const currentPhoto = SILVER_DIYA_PHOTOS[activePhotoIndex] ?? SILVER_DIYA_PHOTOS[0];
  const remainingAwaiting = postApproved
    ? POST_APPROVALS.totalAwaiting - 1
    : POST_APPROVALS.totalAwaiting;
  const effectiveCaption = demoCaption.trim() || post.captionText || '';

  return (
    <section aria-labelledby="upcoming-approvals-heading" className="ig-approvals-section">
      <div className="ig-approvals-header">
        <div className="ig-approvals-title-group">
          <h2 id="upcoming-approvals-heading" className="ig-section-heading">
            Upcoming post approvals
          </h2>
          {remainingAwaiting > 0 && (
            <span className="ig-review-cue">
              <span className="ig-review-cue-dot" aria-hidden="true" />
              <span>Needs your review</span>
            </span>
          )}
        </div>
        <span
          aria-live="polite"
          className={`t800-badge tabular-nums ${
            postApproved ? 't800-badge-info' : 't800-badge-waiting'
          }`}
        >
          {remainingAwaiting} awaiting approval
        </span>
      </div>

      {approvalNotice && (
        <div
          role="status"
          aria-live="polite"
          className={`ig-inline-feedback ${postApproved ? 'is-success' : 'is-neutral'}`}
        >
          <span className="ig-inline-feedback-text">
            {postApproved && <CheckCircle2 size={15} aria-hidden="true" />}
            <span>{approvalNotice}</span>
          </span>
          {postApproved && (
            <button
              type="button"
              className="ig-inline-feedback-action"
              onClick={onResetApproval}
            >
              <RotateCcw size={13} aria-hidden="true" />
              <span>Undo</span>
            </button>
          )}
        </div>
      )}

      {/* Three-zone editorial featured approval card */}
      <article className={`ig-post-card glass-card ${postApproved ? 'ig-post-card--approved' : ''}`}>
        <img
          src={GLASS_ASSETS.patterns.facetedGlass}
          alt=""
          aria-hidden="true"
          className="glass-pattern-corner glass-pattern-corner--faceted"
          style={{ width: '36%', opacity: 0.14 }}
        />
        {/* Zone 1: Media & 3-photo carousel preview */}
        <div className="ig-post-media-col">
          <button
            type="button"
            className="ig-post-hero-trigger"
            onClick={onOpenDetails}
            aria-label={`View full details and photos for ${post.productName}`}
          >
            <SafeProductImage
              src={currentPhoto.src}
              alt={currentPhoto.alt}
              className="ig-post-hero-img"
            />
            <span className="ig-post-photo-count tabular-nums">
              {post.photoCount} photos
            </span>
          </button>

          <div
            className="ig-carousel-controls"
            role="group"
            aria-label={`${post.productName} carousel photos`}
          >
            <button
              type="button"
              className="ig-carousel-arrow"
              onClick={() =>
                onSelectPhoto(stepCarouselIndex(activePhotoIndex, -1, SILVER_DIYA_PHOTOS.length))
              }
              aria-label="Previous post photo"
            >
              <ChevronLeft size={16} aria-hidden="true" />
            </button>

            <div className="ig-carousel-thumbs">
              {SILVER_DIYA_PHOTOS.map((photo, index) => {
                const isSelected = index === activePhotoIndex;
                return (
                  <button
                    key={photo.id}
                    type="button"
                    className={`ig-carousel-thumb ${isSelected ? 'is-selected' : ''}`}
                    onClick={() => onSelectPhoto(index)}
                    aria-label={`Show ${photo.shortLabel} of ${SILVER_DIYA_PHOTOS.length}`}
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
                onSelectPhoto(stepCarouselIndex(activePhotoIndex, 1, SILVER_DIYA_PHOTOS.length))
              }
              aria-label="Next post photo"
            >
              <ChevronRight size={16} aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Zone 2: Post information */}
        <div className="ig-post-info-col">
          <div className="ig-post-copy">
            <div className="ig-post-title-row">
              <h3 className="ig-post-title">{post.productName}</h3>

              {postApproved && (
                <span className="t800-badge t800-badge-success t800-check-pop">
                  <CheckCircle2 size={13} aria-hidden="true" />
                  <span>{post.productName} approved</span>
                </span>
              )}
            </div>

            <div className="ig-post-meta-list">
              <div className="ig-post-meta-item">
                <CalendarClock size={16} aria-hidden="true" />
                <span>{editedSchedule}</span>
              </div>
              <div className="ig-post-meta-item">
                <Layers size={16} aria-hidden="true" />
                <span>
                  {post.formatLabel} · {post.photoCount} photos
                </span>
              </div>
            </div>

            {postApproved && (
              <p className="ig-post-status-note">
                Local demo approval only — not published to Instagram.
              </p>
            )}

            {reviewNote && (
              <div className="ig-post-review-note">
                <strong>Demo note:</strong> {reviewNote}
              </div>
            )}
          </div>

          <div className="ig-post-info-footer">
            <button
              type="button"
              className="t800-btn t800-btn-ghost"
              onClick={onOpenDetails}
            >
              View details
            </button>
          </div>
        </div>

        {/* Zone 3: Caption review & approval actions */}
        <div className="ig-post-caption-col">
          <div className="ig-caption-section">
            <h4 className="ig-caption-heading">Caption</h4>

            {effectiveCaption ? (
              <div className="ig-caption-present">
                <p className="ig-caption-preview">{effectiveCaption}</p>
                <button
                  type="button"
                  className="ig-caption-link-btn"
                  onClick={onOpenDetails}
                >
                  View full caption
                </button>
              </div>
            ) : (
              <p className="ig-caption-missing">
                Caption text not supplied in sample data.
              </p>
            )}

            <div className="ig-hashtag-box">
              <div className="ig-hashtag-count-row">
                <Hash size={14} aria-hidden="true" />
                <span className="tabular-nums">{post.hashtagCount} hashtags included</span>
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
                <span className="ig-hashtag-missing">
                  Individual hashtag names were not supplied in the sample data.
                </span>
              )}
            </div>
          </div>

          <div className="ig-post-actions-primary">
            <button
              type="button"
              className="t800-btn t800-btn-secondary"
              onClick={onEdit}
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
      </article>

      {/* Unspecified second pending post — truthful minimal row without invented details */}
      <div className="ig-secondary-pending">
        <span className="ig-secondary-pending-title">
          {POST_APPROVALS.unspecifiedCount} other post awaiting approval
        </span>
        <span className="ig-secondary-pending-sub">
          Media, caption and schedule are not provided in the sample data.
        </span>
      </div>
    </section>
  );
}
