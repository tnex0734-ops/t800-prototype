import {
  CalendarClock,
  Check,
  CheckCircle2,
  Hash,
  Image as ImageIcon,
  Layers,
  Pencil,
  RotateCcw,
} from 'lucide-react';
import { POST_APPROVALS } from '../../data/demoData';

interface PostApprovalCardProps {
  postApproved: boolean;
  editedSchedule: string;
  reviewNote: string;
  onOpenDetails: () => void;
  onEdit: () => void;
  onApprove: () => void;
  onResetApproval: () => void;
}

export function PostApprovalCard({
  postApproved,
  editedSchedule,
  reviewNote,
  onOpenDetails,
  onEdit,
  onApprove,
  onResetApproval,
}: PostApprovalCardProps) {
  const post = POST_APPROVALS.featuredPost;
  const remainingAwaiting = postApproved
    ? POST_APPROVALS.totalAwaiting - 1
    : POST_APPROVALS.totalAwaiting;

  return (
    <section
      aria-label="Upcoming post approvals"
      style={{
        display: 'flex',
        flexDirection: 'column',
        gap: '14px',
      }}
    >
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '12px',
          flexWrap: 'wrap',
        }}
      >
        <h2 style={{ fontSize: '18px', fontWeight: 600, color: 'var(--t800-ink)' }}>
          Upcoming post approvals
        </h2>
        <span
          aria-live="polite"
          className={`t800-badge tabular-nums ${
            postApproved ? 't800-badge-info' : 't800-badge-waiting'
          }`}
        >
          {remainingAwaiting} awaiting approval
        </span>
      </div>

      {/* Featured Silver diya pair card */}
      <article
        className="ig-post-card"
        style={{
          border: postApproved
            ? '1px solid rgba(36, 87, 58, 0.28)'
            : 'var(--t800-border-strong)',
        }}
      >
        {/* Clickable preview opening PostDetailsOverlay */}
        <button
          type="button"
          onClick={onOpenDetails}
          aria-label={`Open post details for ${post.productName}`}
          style={{
            background: 'var(--t800-canvas)',
            border: '1px dashed rgba(39, 37, 34, 0.24)',
            borderRadius: 'var(--t800-radius-control)',
            padding: '14px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            minHeight: '204px',
            textAlign: 'left',
          }}
        >
          <div
            style={{
              width: '100%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              fontSize: '12px',
              fontWeight: 600,
              color: 'var(--t800-ink-soft)',
            }}
          >
            <span>{post.formatLabel}</span>
            <span className="tabular-nums">{post.photoCount} photos</span>
          </div>

          <div
            style={{
              width: '100%',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              textAlign: 'center',
              gap: '8px',
              padding: '10px 4px',
            }}
          >
            <ImageIcon size={24} color="var(--t800-ink-soft)" aria-hidden="true" />
            <div style={{ fontSize: '13px', fontWeight: 600, color: 'var(--t800-ink)' }}>
              {post.productName}
            </div>
            <div style={{ fontSize: '12px', color: 'var(--t800-ink-soft)', lineHeight: 1.35 }}>
              View 3 photo slots &amp; details
            </div>
          </div>

          <div
            aria-hidden="true"
            style={{
              width: '100%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '6px',
            }}
          >
            <span
              style={{
                width: '18px',
                height: '5px',
                borderRadius: '999px',
                background: 'var(--t800-ink)',
              }}
            />
            <span
              style={{
                width: '6px',
                height: '5px',
                borderRadius: '999px',
                background: 'var(--t800-silver)',
              }}
            />
            <span
              style={{
                width: '6px',
                height: '5px',
                borderRadius: '999px',
                background: 'var(--t800-silver)',
              }}
            />
          </div>
        </button>

        {/* Post details and direct actions */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            gap: '14px',
          }}
        >
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            <div
              style={{
                display: 'flex',
                alignItems: 'flex-start',
                justifyContent: 'space-between',
                gap: '12px',
                flexWrap: 'wrap',
              }}
            >
              <button
                type="button"
                onClick={onOpenDetails}
                style={{
                  textAlign: 'left',
                  fontFamily: 'var(--t800-font-display)',
                  fontSize: '21px',
                  fontWeight: 700,
                  color: 'var(--t800-ink)',
                }}
              >
                {post.productName}
              </button>

              {postApproved && (
                <span className="t800-badge t800-badge-success t800-check-pop">
                  <CheckCircle2 size={13} aria-hidden="true" />
                  <span>Approved in demo · Not published</span>
                </span>
              )}
            </div>

            {/* Clean typographic metadata instead of duplicate pills */}
            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                gap: '6px',
                fontSize: '14px',
                color: 'var(--t800-ink)',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <CalendarClock size={15} color="var(--t800-ink-soft)" aria-hidden="true" />
                <span>{editedSchedule}</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Layers size={15} color="var(--t800-ink-soft)" aria-hidden="true" />
                <span>
                  {post.formatLabel} · {post.photoCount} photos
                </span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Hash size={15} color="var(--t800-ink-soft)" aria-hidden="true" />
                <span>Caption · {post.hashtagCount} hashtags</span>
              </div>
            </div>

            {postApproved && (
              <p style={{ fontSize: '13px', color: 'var(--t800-success-text)' }}>
                Approved locally in this demo — not published to Instagram.
              </p>
            )}

            {reviewNote && (
              <div
                style={{
                  borderLeft: '2px solid var(--t800-brass)',
                  paddingLeft: '10px',
                  fontSize: '13px',
                  color: 'var(--t800-ink)',
                }}
              >
                <strong>Demo note:</strong> {reviewNote}
              </div>
            )}
          </div>

          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '10px',
              flexWrap: 'wrap',
              paddingTop: '10px',
              borderTop: '1px solid rgba(39, 37, 34, 0.08)',
            }}
          >
            <button
              type="button"
              className="t800-btn t800-btn-ghost"
              style={{ padding: '8px 10px', fontSize: '13px' }}
              onClick={onOpenDetails}
            >
              View details
            </button>

            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <button type="button" className="t800-btn t800-btn-secondary" onClick={onEdit}>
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
          </div>
        </div>
      </article>

      {/* Unspecified second awaiting post — lightweight hairline row */}
      <div
        style={{
          padding: '10px 4px',
          borderTop: '1px solid rgba(39, 37, 34, 0.1)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '12px',
          flexWrap: 'wrap',
        }}
      >
        <span style={{ fontSize: '14px', fontWeight: 600, color: 'var(--t800-ink)' }}>
          {POST_APPROVALS.unspecifiedCount} other post awaiting approval
        </span>
        <span style={{ fontSize: '13px', color: 'var(--t800-ink-soft)' }}>
          Schedule and media pending
        </span>
      </div>
    </section>
  );
}
