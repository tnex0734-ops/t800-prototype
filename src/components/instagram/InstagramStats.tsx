import { motion, useReducedMotion } from 'motion/react';
import { ASSETS, INSTAGRAM_METRICS } from '../../data/demoData';
import { TrendIndicator, type TrendData } from '../ui/TrendIndicator';

interface InstagramStatsProps {
  trends?: Partial<Record<'followers' | 'posts' | 'engagement', TrendData>>;
}

function PostsMicroGrid({ count }: { count: number }) {
  const safeCount = Math.max(0, Math.min(count, 50));
  return (
    <div
      aria-hidden="true"
      style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(10, 5px)',
        gridTemplateRows: 'repeat(5, 5px)',
        gap: '3px',
        padding: '7px 9px',
        borderRadius: '10px',
        background: 'linear-gradient(180deg, rgba(244, 240, 232, 0.85) 0%, rgba(235, 228, 216, 0.72) 100%)',
        border: '1px solid rgba(39, 37, 34, 0.08)',
        flexShrink: 0,
      }}
    >
      {Array.from({ length: safeCount }).map((_, idx) => {
        const isCinnabarHighlight = idx === 0;
        const isWarmTone = idx > 0 && idx < 12;
        return (
          <span
            key={idx}
            style={{
              width: '5px',
              height: '5px',
              borderRadius: '1.5px',
              background: isCinnabarHighlight
                ? 'var(--t800-cinnabar)'
                : isWarmTone
                  ? 'rgba(39, 37, 34, 0.36)'
                  : 'rgba(39, 37, 34, 0.18)',
            }}
          />
        );
      })}
    </div>
  );
}

function EngagementRadialScale({ percentage }: { percentage: number }) {
  const prefersReducedMotion = useReducedMotion();
  const radius = 20;
  const circumference = 2 * Math.PI * radius;
  const clamped = Math.max(0, Math.min(percentage, 100));
  const strokeDashoffset = circumference * (1 - clamped / 100);

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: '3px',
        flexShrink: 0,
      }}
    >
      <svg
        width="54"
        height="54"
        viewBox="0 0 54 54"
        role="img"
        aria-label={`${percentage}% of 100% engagement scale`}
      >
        <circle
          cx="27"
          cy="27"
          r={radius}
          fill="none"
          stroke="rgba(39, 37, 34, 0.11)"
          strokeWidth="5"
        />
        <motion.circle
          cx="27"
          cy="27"
          r={radius}
          fill="none"
          stroke="var(--t800-cinnabar)"
          strokeWidth="5"
          strokeLinecap="round"
          strokeDasharray={circumference}
          initial={prefersReducedMotion ? false : { strokeDashoffset: circumference }}
          animate={{ strokeDashoffset }}
          transition={{ duration: prefersReducedMotion ? 0 : 0.36, ease: [0.22, 1, 0.36, 1] }}
          transform="rotate(-90 27 27)"
        />
      </svg>
      <span style={{ fontSize: '11px', color: 'var(--t800-ink-soft)' }}>100% scale</span>
    </div>
  );
}

export function InstagramStats({ trends }: InstagramStatsProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section aria-label="Instagram account statistics" className="ig-stats-grid">
      {/* Card A — Followers: 1,240 */}
      <motion.article
        className="ig-stat-card"
        initial={prefersReducedMotion ? false : { opacity: 0.92, y: 4 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: prefersReducedMotion ? 0 : 0.18, ease: [0.22, 1, 0.36, 1] }}
      >
        <div style={{ display: 'flex', flexDirection: 'column', gap: '4px', minWidth: 0 }}>
          <span style={{ fontSize: '13px', fontWeight: 500, color: 'var(--t800-ink-soft)' }}>
            Followers
          </span>
          <span
            className="tabular-nums"
            style={{
              fontFamily: 'var(--t800-font-display)',
              fontSize: '30px',
              fontWeight: 700,
              lineHeight: 1.1,
              color: 'var(--t800-ink)',
            }}
          >
            {INSTAGRAM_METRICS.followers.toLocaleString('en-US')}
          </span>
          <span style={{ fontSize: '12px', color: 'var(--t800-ink-soft)' }}>
            Instagram followers
          </span>
          {trends?.followers && (
            <div style={{ marginTop: '4px' }}>
              <TrendIndicator trend={trends.followers} />
            </div>
          )}
        </div>

        <div
          aria-hidden="true"
          style={{
            padding: '6px 8px',
            borderRadius: '12px',
            background: 'linear-gradient(180deg, rgba(244, 240, 232, 0.78) 0%, rgba(235, 228, 216, 0.56) 100%)',
            border: '1px solid rgba(39, 37, 34, 0.07)',
            flexShrink: 0,
          }}
        >
          <img
            src={ASSETS.metricFollowersMotif}
            alt=""
            width={68}
            height={44}
            style={{
              width: '68px',
              height: '44px',
              objectFit: 'contain',
              display: 'block',
              opacity: 0.8,
              pointerEvents: 'none',
            }}
          />
        </div>
      </motion.article>

      {/* Card B — Posts: 50 (5x10 micro-grid = 50 marks) */}
      <motion.article
        className="ig-stat-card"
        initial={prefersReducedMotion ? false : { opacity: 0.92, y: 4 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: prefersReducedMotion ? 0 : 0.18, ease: [0.22, 1, 0.36, 1] }}
      >
        <div style={{ display: 'flex', flexDirection: 'column', gap: '4px', minWidth: 0 }}>
          <span style={{ fontSize: '13px', fontWeight: 500, color: 'var(--t800-ink-soft)' }}>
            Posts
          </span>
          <span
            className="tabular-nums"
            style={{
              fontFamily: 'var(--t800-font-display)',
              fontSize: '30px',
              fontWeight: 700,
              lineHeight: 1.1,
              color: 'var(--t800-ink)',
            }}
          >
            {INSTAGRAM_METRICS.posts}
          </span>
          <span style={{ fontSize: '12px', color: 'var(--t800-ink-soft)' }}>
            Published on profile
          </span>
          {trends?.posts && (
            <div style={{ marginTop: '4px' }}>
              <TrendIndicator trend={trends.posts} />
            </div>
          )}
        </div>

        <PostsMicroGrid count={INSTAGRAM_METRICS.posts} />
      </motion.article>

      {/* Card C — Best post engagement: 4.1% (4.1/100 radial ring) */}
      <motion.article
        className="ig-stat-card"
        initial={prefersReducedMotion ? false : { opacity: 0.92, y: 4 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: prefersReducedMotion ? 0 : 0.18, ease: [0.22, 1, 0.36, 1] }}
      >
        <div style={{ display: 'flex', flexDirection: 'column', gap: '4px', minWidth: 0 }}>
          <span style={{ fontSize: '13px', fontWeight: 500, color: 'var(--t800-ink-soft)' }}>
            Best post engagement
          </span>
          <span
            className="tabular-nums"
            style={{
              fontFamily: 'var(--t800-font-display)',
              fontSize: '30px',
              fontWeight: 700,
              lineHeight: 1.1,
              color: 'var(--t800-ink)',
            }}
          >
            {INSTAGRAM_METRICS.bestPostEngagementPct}%
          </span>
          <span style={{ fontSize: '12px', color: 'var(--t800-ink-soft)' }}>
            Top recorded post
          </span>
          {trends?.engagement && (
            <div style={{ marginTop: '4px' }}>
              <TrendIndicator trend={trends.engagement} />
            </div>
          )}
        </div>

        <EngagementRadialScale percentage={INSTAGRAM_METRICS.bestPostEngagementPct} />
      </motion.article>
    </section>
  );
}
