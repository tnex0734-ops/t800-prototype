import { useEffect, useRef, useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ASSETS, INSTAGRAM_METRICS } from '../../data/demoData';
import { TrendIndicator, type TrendData } from '../ui/TrendIndicator';
import {
  ALL_ANALYTICS_METRICS,
  type AnalyticsMetricKey,
  isValidComparisonTrend,
} from './instagramHelpers';

interface InstagramStatsProps {
  trends?: Partial<Record<AnalyticsMetricKey, TrendData>>;
  visibleMetrics?: readonly AnalyticsMetricKey[];
  onToggleMetric?: (key: AnalyticsMetricKey) => void;
  onSelectAllMetrics?: () => void;
}

const METRIC_FILTER_OPTIONS: readonly { key: AnalyticsMetricKey; label: string }[] = [
  { key: 'followers', label: 'Followers' },
  { key: 'posts', label: 'Posts' },
  { key: 'engagement', label: 'Best post engagement' },
];

/**
 * Filterable Instagram snapshot band with an anchored multi-select visibility popover.
 * Preserves the approved green/red trend indicators and metric layouts.
 */
export function InstagramStats({
  trends,
  visibleMetrics = ALL_ANALYTICS_METRICS,
  onToggleMetric,
  onSelectAllMetrics,
}: InstagramStatsProps) {
  const prefersReducedMotion = useReducedMotion();
  const [popoverOpen, setPopoverOpen] = useState(false);
  const anchorRef = useRef<HTMLDivElement | null>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (!popoverOpen) return;

    const handlePointerDown = (event: MouseEvent) => {
      if (anchorRef.current && !anchorRef.current.contains(event.target as Node)) {
        setPopoverOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        setPopoverOpen(false);
        triggerRef.current?.focus();
      }
    };

    document.addEventListener('mousedown', handlePointerDown);
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handlePointerDown);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [popoverOpen]);

  const showFollowersTrend = isValidComparisonTrend(trends?.followers);
  const showPostsTrend = isValidComparisonTrend(trends?.posts);
  const showEngagementTrend = isValidComparisonTrend(trends?.engagement);

  const visibleSet = new Set(visibleMetrics);
  const allSelected = visibleMetrics.length === ALL_ANALYTICS_METRICS.length;

  return (
    <section aria-labelledby="instagram-snapshot-heading" className="ig-snapshot-section">
      <h2 id="instagram-snapshot-heading" className="sr-only">
        Instagram snapshot
      </h2>

      {onToggleMetric && onSelectAllMetrics && (
        <div className="ig-snapshot-toolbar">
          <div ref={anchorRef} className="ig-customize-anchor">
            <button
              ref={triggerRef}
              type="button"
              id="customize-metrics-trigger"
              className="ig-customize-trigger"
              aria-expanded={popoverOpen}
              aria-haspopup="dialog"
              aria-controls="customize-metrics-popover"
              onClick={() => setPopoverOpen((prev) => !prev)}
            >
              <img src={ASSETS.filterIcon} alt="" aria-hidden="true" width={16} height={16} />
              <span>Customize metrics</span>
              <span className="ig-customize-count tabular-nums">
                {visibleMetrics.length} of {ALL_ANALYTICS_METRICS.length}
              </span>
              <ChevronDown
                size={15}
                aria-hidden="true"
                className={`ig-customize-caret ${popoverOpen ? 'is-open' : ''}`}
              />
            </button>

            <AnimatePresence>
              {popoverOpen && (
                <motion.div
                  id="customize-metrics-popover"
                  role="dialog"
                  aria-label="Show metrics"
                  initial={prefersReducedMotion ? false : { opacity: 0, y: -4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -4 }}
                  transition={{ duration: prefersReducedMotion ? 0 : 0.14, ease: [0.22, 1, 0.36, 1] }}
                  className="ig-customize-popover"
                >
                  <div className="ig-popover-header">
                    <span className="ig-popover-title">Show metrics</span>
                    <span className="ig-popover-count tabular-nums" aria-live="polite">
                      {visibleMetrics.length} of {ALL_ANALYTICS_METRICS.length} shown
                    </span>
                  </div>

                  <div className="ig-popover-options" role="group" aria-label="Visible KPI metrics">
                    {METRIC_FILTER_OPTIONS.map((option) => {
                      const checked = visibleSet.has(option.key);
                      return (
                        <label
                          key={option.key}
                          className={`ig-popover-row ${checked ? 'is-checked' : ''}`}
                        >
                          <input
                            type="checkbox"
                            checked={checked}
                            onChange={() => onToggleMetric(option.key)}
                            className="ig-popover-checkbox"
                          />
                          <span>{option.label}</span>
                        </label>
                      );
                    })}
                  </div>

                  <div className="ig-popover-footer">
                    <button
                      type="button"
                      className="ig-popover-action"
                      onClick={onSelectAllMetrics}
                      disabled={allSelected}
                    >
                      Select all
                    </button>
                    <button
                      type="button"
                      className="ig-popover-action ig-popover-action--reset"
                      onClick={onSelectAllMetrics}
                      disabled={allSelected}
                    >
                      Reset to default
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      )}

      {visibleMetrics.length === 0 ? (
        <div className="ig-snapshot-empty">
          <span style={{ fontSize: '14px', fontWeight: 500, color: 'var(--t800-ink)' }}>
            No metrics selected
          </span>
          {onSelectAllMetrics && (
            <button
              type="button"
              className="t800-btn t800-btn-secondary"
              onClick={onSelectAllMetrics}
            >
              Reset to default
            </button>
          )}
        </div>
      ) : (
        <div className={`ig-snapshot-strip ig-snapshot-strip--${visibleMetrics.length}`}>
          {/* Metric 1 — Followers */}
          {visibleSet.has('followers') && (
            <article className="ig-snapshot-cell">
              <div className="ig-snapshot-copy">
                <span className="ig-snapshot-label">Followers</span>
                <strong className="ig-snapshot-value tabular-nums">
                  {INSTAGRAM_METRICS.followers.toLocaleString('en-US')}
                </strong>
                <span className="ig-snapshot-support">Instagram followers</span>
                {showFollowersTrend && (
                  <div style={{ marginTop: '6px' }}>
                    <TrendIndicator trend={trends!.followers} />
                  </div>
                )}
              </div>

              <img
                src={ASSETS.followersOutline}
                alt=""
                aria-hidden="true"
                width={70}
                height={47}
                className="ig-snapshot-visual ig-snapshot-visual--followers"
              />
            </article>
          )}

          {/* Metric 2 — Posts */}
          {visibleSet.has('posts') && (
            <article className="ig-snapshot-cell">
              <div className="ig-snapshot-copy">
                <span className="ig-snapshot-label">Posts</span>
                <strong className="ig-snapshot-value tabular-nums">
                  {INSTAGRAM_METRICS.posts}
                </strong>
                <span className="ig-snapshot-support">Published on profile</span>
                {showPostsTrend && (
                  <div style={{ marginTop: '6px' }}>
                    <TrendIndicator trend={trends!.posts} />
                  </div>
                )}
              </div>

              <img
                src={ASSETS.postsGrid50}
                alt="50 marks representing the 50 published posts"
                width={96}
                height={48}
                className="ig-snapshot-visual ig-snapshot-visual--posts"
              />
            </article>
          )}

          {/* Metric 3 — Best post engagement */}
          {visibleSet.has('engagement') && (
            <article className="ig-snapshot-cell">
              <div className="ig-snapshot-copy">
                <span className="ig-snapshot-label">Best post engagement</span>
                <div className="ig-snapshot-value-row">
                  <strong className="ig-snapshot-value tabular-nums">
                    {INSTAGRAM_METRICS.bestPostEngagementPct.toFixed(1)}%
                  </strong>
                  <span className="ig-best-post-marker">Best post</span>
                </div>
                <span className="ig-snapshot-support">Top recorded post</span>
                {showEngagementTrend && (
                  <div style={{ marginTop: '6px' }}>
                    <TrendIndicator trend={trends!.engagement} />
                  </div>
                )}
              </div>

              <img
                src={ASSETS.bestPostMedal}
                alt=""
                aria-hidden="true"
                width={56}
                height={56}
                className="ig-snapshot-visual ig-snapshot-visual--medal"
              />
            </article>
          )}
        </div>
      )}
    </section>
  );
}
