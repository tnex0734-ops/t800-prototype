import { ArrowLeft } from 'lucide-react';
import {
  ASSETS,
  GLASS_ASSETS,
  MODULES,
  ORDER_ATTENTION,
  TEAM_MEMBERS,
  TEAM_MISSION,
} from '../../data/demoData';
import type { ModuleId } from '../../types/t800';
import { GlassIllustration } from '../ui/GlassIllustration';
import { ModuleIcon } from './moduleIcons';

interface ModulePlaceholderViewProps {
  moduleId: ModuleId;
  replySent?: boolean;
  postApproved?: boolean;
  onBackHome: () => void;
  onOpenInstagramDeliverable?: () => void;
  compact?: boolean;
}

export function ModulePlaceholderView({
  moduleId,
  replySent = false,
  postApproved = false,
  onBackHome,
  onOpenInstagramDeliverable,
  compact = false,
}: ModulePlaceholderViewProps) {
  const mod = MODULES.find((m) => m.id === moduleId)!;
  const chatsRemaining = replySent ? 2 : 3;
  const postsRemaining = postApproved ? 1 : 2;
  const sortedTeam = [...TEAM_MEMBERS].sort((a, b) => b.xp - a.xp);

  return (
    <section
      aria-label={`${mod.label} module`}
      style={{
        padding: compact ? '16px' : '28px 32px',
        display: 'flex',
        flexDirection: 'column',
        gap: '16px',
      }}
    >
      <div
        style={{
          background: 'var(--t800-surface)',
          border: 'var(--t800-border)',
          borderRadius: 'var(--t800-radius-card)',
          padding: compact ? '18px' : '24px',
          boxShadow: 'var(--t800-shadow-card)',
          display: 'flex',
          flexDirection: 'column',
          gap: '16px',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '12px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <span className="illustration-well illustration-well--sm" aria-hidden="true">
              <GlassIllustration
                src={GLASS_ASSETS.icons[moduleId]}
                size={26}
                fallback={<ModuleIcon id={moduleId} size={20} />}
              />
            </span>
            <h2 style={{ fontSize: '20px', fontWeight: 700 }}>{mod.label}</h2>
          </div>

          {moduleId === 'chats' && (
            <span className="t800-badge t800-badge-waiting tabular-nums">
              {chatsRemaining} waiting
            </span>
          )}
          {moduleId === 'marketing' && (
            <span className="t800-badge t800-badge-waiting tabular-nums">
              {postsRemaining} awaiting approval
            </span>
          )}
          {moduleId === 'orders' && (
            <span className="t800-badge t800-badge-waiting tabular-nums">
              {ORDER_ATTENTION.advanceDueCount} advance due
            </span>
          )}
        </div>

        {moduleId === 'orders' && (
          <div
            style={{
              background: 'var(--t800-canvas)',
              borderRadius: 'var(--t800-radius-control)',
              padding: '14px',
              fontSize: '14px',
              display: 'flex',
              flexDirection: 'column',
              gap: '4px',
            }}
          >
            <strong className="tabular-nums">{ORDER_ATTENTION.openCount} open orders</strong>
            <span style={{ color: 'var(--t800-waiting-text)', fontWeight: 500 }}>
              {ORDER_ATTENTION.advanceDueCount} advance due · {ORDER_ATTENTION.advanceDueOrderId}
            </span>
          </div>
        )}

        {moduleId === 'team' && (
          <div
            style={{
              background: 'var(--t800-canvas)',
              borderRadius: 'var(--t800-radius-control)',
              padding: '14px',
              fontSize: '14px',
              display: 'flex',
              flexDirection: 'column',
              gap: '10px',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <img
                src={ASSETS.teamRewardGift}
                alt=""
                width={32}
                height={32}
                style={{ width: '32px', height: '32px', objectFit: 'contain', flexShrink: 0 }}
              />
              <div>
                <strong className="tabular-nums">{TEAM_MISSION.rewardDisplay}</strong>{' '}
                <span>· {TEAM_MISSION.conditionDisplay}</span>
              </div>
            </div>
            <div
              style={{
                display: 'flex',
                gap: '16px',
                flexWrap: 'wrap',
                paddingTop: '8px',
                borderTop: '1px solid rgba(39, 37, 34, 0.08)',
              }}
            >
              {sortedTeam.map((m) => (
                <span key={m.id} className="tabular-nums" style={{ fontWeight: 600 }}>
                  {m.name}: {m.xp} XP
                </span>
              ))}
            </div>
          </div>
        )}

        {moduleId === 'chats' && (
          <div
            style={{
              background: 'var(--t800-canvas)',
              borderRadius: 'var(--t800-radius-control)',
              padding: '14px',
              fontSize: '14px',
              color: 'var(--t800-ink)',
            }}
          >
            <strong className="tabular-nums">{chatsRemaining} chats waiting</strong>
            <div style={{ fontSize: '13px', color: 'var(--t800-ink-soft)', marginTop: '4px' }}>
              {replySent
                ? 'priya_gifts reply was recorded in this demo. Additional chat threads are not listed in this sample.'
                : 'priya_gifts Instagram DM is ready on Home.'}
            </div>
          </div>
        )}

        {moduleId !== 'orders' && moduleId !== 'team' && moduleId !== 'chats' && (
          <p style={{ fontSize: '14px', color: 'var(--t800-ink-soft)' }}>{mod.description}</p>
        )}

        <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
          <button type="button" className="t800-btn t800-btn-primary" onClick={onBackHome}>
            <ArrowLeft size={16} aria-hidden="true" />
            <span>Back to Home</span>
          </button>
          {moduleId === 'marketing' && onOpenInstagramDeliverable && (
            <button
              type="button"
              className="t800-btn t800-btn-secondary"
              onClick={onOpenInstagramDeliverable}
            >
              Open Instagram
            </button>
          )}
        </div>
      </div>
    </section>
  );
}
