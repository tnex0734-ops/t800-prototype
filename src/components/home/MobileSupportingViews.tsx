import { ArrowLeft, CalendarClock, Check, CheckCircle2, Layers, RotateCcw } from 'lucide-react';
import { POST_APPROVALS } from '../../data/demoData';

interface MobileFollowUpsViewProps {
  count: number;
  onBackHome: () => void;
}

export function MobileFollowUpsView({ count, onBackHome }: MobileFollowUpsViewProps) {
  return (
    <section
      aria-label="Follow-ups"
      style={{
        padding: '12px 16px 18px',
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
          paddingBottom: '8px',
          borderBottom: '1px solid rgba(39, 37, 34, 0.1)',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <button
            type="button"
            onClick={onBackHome}
            aria-label="Back to Home"
            style={{
              width: '44px',
              height: '44px',
              borderRadius: '10px',
              display: 'grid',
              placeItems: 'center',
              color: 'var(--t800-ink)',
            }}
          >
            <ArrowLeft size={20} aria-hidden="true" />
          </button>
          <h2 style={{ fontSize: '20px', fontWeight: 700 }}>Follow-ups</h2>
        </div>

        <span className="t800-badge t800-badge-waiting tabular-nums">{count} waiting</span>
      </div>

      <div
        style={{
          padding: '14px',
          background: 'var(--t800-surface)',
          border: 'var(--t800-border)',
          borderRadius: 'var(--t800-radius-card)',
          display: 'flex',
          flexDirection: 'column',
          gap: '6px',
        }}
      >
        <strong className="tabular-nums" style={{ fontSize: '16px', color: 'var(--t800-ink)' }}>
          {count} follow-ups waiting
        </strong>
        <p style={{ fontSize: '14px', color: 'var(--t800-ink-soft)', lineHeight: 1.45 }}>
          Individual follow-up records and module assignments are not included in this sample.
        </p>
      </div>

      <button type="button" className="t800-btn t800-btn-primary" onClick={onBackHome}>
        <ArrowLeft size={16} aria-hidden="true" />
        <span>Return to Home</span>
      </button>
    </section>
  );
}

interface MobileApprovalsViewProps {
  pendingApprovalCount: number;
  postApproved: boolean;
  editedSchedule: string;
  onApprovePost: () => void;
  onResetApproval: () => void;
  onBackHome: () => void;
  onOpenDesktopInstagram?: () => void;
}

export function MobileApprovalsView({
  pendingApprovalCount,
  postApproved,
  editedSchedule,
  onApprovePost,
  onResetApproval,
  onBackHome,
  onOpenDesktopInstagram,
}: MobileApprovalsViewProps) {
  const post = POST_APPROVALS.featuredPost;

  return (
    <section
      aria-label="Marketing Instagram post approvals"
      style={{
        padding: '12px 16px 18px',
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
          paddingBottom: '8px',
          borderBottom: '1px solid rgba(39, 37, 34, 0.1)',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <button
            type="button"
            onClick={onBackHome}
            aria-label="Back to Home"
            style={{
              width: '44px',
              height: '44px',
              borderRadius: '10px',
              display: 'grid',
              placeItems: 'center',
              color: 'var(--t800-ink)',
            }}
          >
            <ArrowLeft size={20} aria-hidden="true" />
          </button>
          <div>
            <h2 style={{ fontSize: '18px', fontWeight: 700, lineHeight: 1.2 }}>
              Marketing → Instagram
            </h2>
            <span style={{ fontSize: '13px', color: 'var(--t800-ink-soft)' }}>
              Upcoming post approvals
            </span>
          </div>
        </div>

        <span className="t800-badge t800-badge-waiting tabular-nums">
          {pendingApprovalCount} waiting
        </span>
      </div>

      <article
        style={{
          background: 'var(--t800-surface-raised)',
          border: 'var(--t800-border-strong)',
          borderRadius: 'var(--t800-radius-card)',
          padding: '16px',
          display: 'flex',
          flexDirection: 'column',
          gap: '10px',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '8px' }}>
          <h3 style={{ fontSize: '18px', fontWeight: 700 }}>{post.productName}</h3>
          {postApproved && (
            <span className="t800-badge t800-badge-success">
              <CheckCircle2 size={13} aria-hidden="true" />
              <span>Approved in demo</span>
            </span>
          )}
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '5px', fontSize: '14px', color: 'var(--t800-ink-soft)' }}>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
            <CalendarClock size={15} aria-hidden="true" />
            <span>{editedSchedule}</span>
          </span>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
            <Layers size={15} aria-hidden="true" />
            <span>
              {post.formatLabel} · {post.photoCount} photos · Caption with {post.hashtagCount} hashtags
            </span>
          </span>
        </div>

        <div style={{ display: 'flex', gap: '8px', paddingTop: '4px' }}>
          {postApproved ? (
            <button
              type="button"
              className="t800-btn t800-btn-secondary"
              style={{ flex: 1, minHeight: '46px' }}
              onClick={onResetApproval}
            >
              <RotateCcw size={15} aria-hidden="true" />
              <span>Undo demo approval</span>
            </button>
          ) : (
            <button
              type="button"
              className="t800-btn t800-btn-primary"
              style={{ flex: 1, minHeight: '46px' }}
              onClick={onApprovePost}
            >
              <Check size={16} aria-hidden="true" />
              <span>Approve</span>
            </button>
          )}
        </div>
      </article>

      <div
        style={{
          padding: '12px 4px',
          borderTop: '1px solid rgba(39, 37, 34, 0.1)',
          fontSize: '14px',
          color: 'var(--t800-ink-soft)',
        }}
      >
        <strong style={{ color: 'var(--t800-ink)' }}>
          {POST_APPROVALS.unspecifiedCount} other post awaiting approval
        </strong>{' '}
        — details not included in sample.
      </div>

      {onOpenDesktopInstagram && (
        <button type="button" className="t800-btn t800-btn-secondary" onClick={onOpenDesktopInstagram}>
          Open full desktop Instagram view
        </button>
      )}
    </section>
  );
}
