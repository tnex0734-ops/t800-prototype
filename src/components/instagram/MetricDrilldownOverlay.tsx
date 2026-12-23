import { useRef } from 'react';
import { Award, X } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ASSETS, INSTAGRAM_METRICS } from '../../data/demoData';
import { TrendIndicator, type TrendData } from '../ui/TrendIndicator';
import {
  type AnalyticsMetricKey,
  isValidComparisonTrend,
  useDialogAccessibility,
} from './instagramHelpers';

interface MetricDrilldownOverlayProps {
  metric: AnalyticsMetricKey | null;
  trend?: TrendData;
  onClose: () => void;
}

const METRIC_META: Record<
  AnalyticsMetricKey,
  { title: string; subtitle: string; description: string }
> = {
  followers: {
    title: 'Followers',
    subtitle: 'Instagram followers',
    description:
      'Total supplied follower count for the account. Historical daily or weekly follower series are not included in the sample data.',
  },
  posts: {
    title: 'Posts',
    subtitle: 'Published on profile',
    description:
      '50 published posts shown as a 5 × 10 post-inventory grid (one mark per post — not a time-series chart).',
  },
  engagement: {
    title: 'Best post engagement',
    subtitle: 'Top recorded post',
    description:
      'Highest recorded single-post engagement rate supplied in the brief. The radial ring shows 4.1% against a 100% scale with no target or benchmark implied.',
  },
};

function EngagementRadialRing({ percentage }: { percentage: number }) {
  const radius = 34;
  const circumference = 2 * Math.PI * radius;
  const clamped = Math.max(0, Math.min(100, percentage));
  const strokeDashoffset = circumference * (1 - clamped / 100);

  return (
    <div
      className="ig-drilldown-radial"
      role="img"
      aria-label={`${clamped.toFixed(1)} percent on a 100 percent scale`}
    >
      <svg width="88" height="88" viewBox="0 0 88 88" aria-hidden="true">
        <circle
          cx="44"
          cy="44"
          r={radius}
          fill="none"
          stroke="var(--t800-stone)"
          strokeWidth="7"
        />
        <circle
          cx="44"
          cy="44"
          r={radius}
          fill="none"
          stroke="var(--t800-cinnabar)"
          strokeWidth="7"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={strokeDashoffset}
          transform="rotate(-90 44 44)"
        />
      </svg>
      <span className="ig-drilldown-radial-label tabular-nums">{clamped.toFixed(1)}%</span>
    </div>
  );
}

export function MetricDrilldownOverlay({
  metric,
  trend,
  onClose,
}: MetricDrilldownOverlayProps) {
  const prefersReducedMotion = useReducedMotion();
  const dialogRef = useRef<HTMLDivElement | null>(null);
  const closeRef = useRef<HTMLButtonElement | null>(null);

  useDialogAccessibility(Boolean(metric), onClose, dialogRef, closeRef);

  const meta = metric ? METRIC_META[metric] : null;
  const showTrend = isValidComparisonTrend(trend);

  return (
    <AnimatePresence>
      {metric && meta && (
        <motion.div
          className="ig-modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: prefersReducedMotion ? 0 : 0.18 }}
        >
          <button
            type="button"
            tabIndex={-1}
            aria-label={`Close ${meta.title} detail`}
            onClick={onClose}
            className="ig-modal-scrim"
          />

          <motion.div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="ig-metric-drilldown-title"
            initial={prefersReducedMotion ? false : { scale: 0.98, opacity: 0.92 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { scale: 0.98, opacity: 0 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="ig-drilldown-modal"
          >
            <div className="ig-modal-header">
              <div>
                <div className="ig-modal-title-group">
                  <h2 id="ig-metric-drilldown-title" className="ig-modal-title">
                    {meta.title}
                  </h2>
                  {metric === 'engagement' && (
                    <span className="ig-best-post-marker">
                      <Award size={12} aria-hidden="true" style={{ marginRight: '4px' }} />
                      Best post
                    </span>
                  )}
                </div>
                <p className="ig-drilldown-subtitle">{meta.subtitle}</p>
              </div>

              <button
                ref={closeRef}
                type="button"
                onClick={onClose}
                aria-label={`Close ${meta.title} detail`}
                className="ig-modal-close-btn"
              >
                <X size={20} aria-hidden="true" />
              </button>
            </div>

            <div className="ig-drilldown-hero">
              <div>
                <div className="ig-drilldown-value tabular-nums">
                  {metric === 'followers' && INSTAGRAM_METRICS.followers.toLocaleString('en-US')}
                  {metric === 'posts' && INSTAGRAM_METRICS.posts}
                  {metric === 'engagement' && `${INSTAGRAM_METRICS.bestPostEngagementPct.toFixed(1)}%`}
                </div>
                {showTrend && (
                  <div className="ig-drilldown-trend-wrap">
                    <TrendIndicator trend={trend} />
                  </div>
                )}
              </div>

              <div className="ig-drilldown-visual">
                {metric === 'followers' && (
                  <img
                    src={ASSETS.followersOutline}
                    alt=""
                    aria-hidden="true"
                    width={96}
                    height={64}
                  />
                )}
                {metric === 'posts' && (
                  <img
                    src={ASSETS.postsGrid50}
                    alt="50 marks in a 5 by 10 grid representing 50 published posts"
                    width={160}
                    height={80}
                    style={{ width: '160px', height: '80px', objectFit: 'contain' }}
                  />
                )}
                {metric === 'engagement' && (
                  <div className="ig-drilldown-engagement-pair">
                    <EngagementRadialRing percentage={INSTAGRAM_METRICS.bestPostEngagementPct} />
                    <img
                      src={ASSETS.bestPostMedal}
                      alt=""
                      aria-hidden="true"
                      width={56}
                      height={56}
                    />
                  </div>
                )}
              </div>
            </div>

            <div className="ig-modal-caption-box">
              <p className="ig-drilldown-desc">{meta.description}</p>
              {showTrend && (
                <p className="ig-drilldown-caveat">
                  Comparison indicator ({trend!.value} {trend!.sourceLabel}) is an illustrative
                  prototype value — not verified live Instagram analytics.
                </p>
              )}
              {metric === 'followers' && (
                <p className="ig-drilldown-caveat">
                  No dated time-series chart is plotted because historical follower counts are not
                  supplied.
                </p>
              )}
              {metric === 'posts' && (
                <p className="ig-drilldown-caveat">
                  Inventory count only — no monthly or post-by-post breakdown is supplied.
                </p>
              )}
            </div>

            <div className="ig-modal-footer">
              <span className="ig-modal-footer-note">Press Escape to return to overview.</span>
              <button type="button" className="t800-btn t800-btn-secondary" onClick={onClose}>
                Back to overview
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
