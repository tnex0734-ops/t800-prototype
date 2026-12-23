import { useState } from 'react';
import { BarChart3, ChevronRight, Megaphone, Users } from 'lucide-react';
import { ASSETS, GLASS_ASSETS, INSTAGRAM_METRICS } from '../../data/demoData';
import { GlassIllustration } from '../ui/GlassIllustration';
import { TrendIndicator, type TrendData } from '../ui/TrendIndicator';
import {
  ALL_ANALYTICS_METRICS,
  type AnalyticsMetricKey,
  isValidComparisonTrend,
} from './instagramHelpers';
import { CustomizeMetricsMenu } from './CustomizeMetricsMenu';
import { MetricDrilldownOverlay } from './MetricDrilldownOverlay';

interface InstagramStatsProps {
  trends?: Partial<Record<AnalyticsMetricKey, TrendData>>;
  visibleMetrics?: readonly AnalyticsMetricKey[];
  onToggleMetric?: (key: AnalyticsMetricKey) => void;
  onSelectAllMetrics?: () => void;
  hideToolbar?: boolean;
}

/**
 * Filterable Instagram snapshot band with clickable KPI drill-down triggers.
 * Preserves the approved green/red trend indicators and metric layouts.
 */
export function InstagramStats({
  trends,
  visibleMetrics = ALL_ANALYTICS_METRICS,
  onToggleMetric,
  onSelectAllMetrics,
  hideToolbar = false,
}: InstagramStatsProps) {
  const [selectedMetric, setSelectedMetric] = useState<AnalyticsMetricKey | null>(null);

  const showFollowersTrend = isValidComparisonTrend(trends?.followers);
  const showPostsTrend = isValidComparisonTrend(trends?.posts);
  const showEngagementTrend = isValidComparisonTrend(trends?.engagement);

  const visibleSet = new Set(visibleMetrics);

  return (
    <section aria-labelledby="instagram-snapshot-heading" className="ig-snapshot-section">
      <h2 id="instagram-snapshot-heading" className="sr-only">
        Instagram snapshot
      </h2>

      {!hideToolbar && onToggleMetric && onSelectAllMetrics && (
        <div className="ig-snapshot-toolbar">
          <CustomizeMetricsMenu
            visibleMetrics={visibleMetrics}
            onToggleMetric={onToggleMetric}
            onSelectAllMetrics={onSelectAllMetrics}
            align="left"
          />
        </div>
      )}

      {visibleMetrics.length === 0 ? (
        <div className="ig-snapshot-empty">
          <img
            src={ASSETS.patternGatewayArches}
            alt=""
            aria-hidden="true"
            className="ig-empty-arch-accent"
          />
          <span
            style={{
              position: 'relative',
              zIndex: 1,
              fontSize: '14px',
              fontWeight: 500,
              color: 'var(--t800-ink)',
            }}
          >
            No metrics selected
          </span>
          {onSelectAllMetrics && (
            <button
              type="button"
              className="t800-btn t800-btn-secondary"
              style={{ position: 'relative', zIndex: 1 }}
              onClick={onSelectAllMetrics}
            >
              Reset to default
            </button>
          )}
        </div>
      ) : (
        <div className={`ig-snapshot-strip glass-card ig-snapshot-strip--${visibleMetrics.length}`}>
          <img
            src={GLASS_ASSETS.patterns.facetedGlass}
            alt=""
            aria-hidden="true"
            className="glass-pattern-corner glass-pattern-corner--faceted"
            style={{ opacity: 0.14, width: '48%' }}
          />
          {/* Metric 1 — Followers */}
          {visibleSet.has('followers') && (
            <button
              type="button"
              className="ig-snapshot-cell"
              onClick={() => setSelectedMetric('followers')}
              aria-label={`Inspect Followers details: ${INSTAGRAM_METRICS.followers.toLocaleString('en-US')}${showFollowersTrend ? `, ${trends!.followers!.accessibleLabel}` : ''}`}
            >
              <img
                src={GLASS_ASSETS.patterns.jaliFine}
                alt=""
                aria-hidden="true"
                className="glass-pattern-corner glass-pattern-corner--jali"
                style={{ opacity: 0.16, width: '98px', height: '98px', right: '-14px', bottom: '-18px' }}
              />
              <span className="ig-snapshot-copy" style={{ position: 'relative', zIndex: 1 }}>
                <span className="ig-snapshot-label">Followers</span>
                <strong className="ig-snapshot-value tabular-nums">
                  {INSTAGRAM_METRICS.followers.toLocaleString('en-US')}
                </strong>
                <span className="ig-snapshot-support">Instagram followers</span>
                {showFollowersTrend && (
                  <span style={{ marginTop: '4px' }}>
                    <TrendIndicator trend={trends!.followers} />
                  </span>
                )}
              </span>

              <span className="ig-snapshot-trailing" style={{ position: 'relative', zIndex: 1 }}>
                <span className="illustration-well illustration-well--lg" aria-hidden="true">
                  <GlassIllustration
                    src={GLASS_ASSETS.icons.customers}
                    size={46}
                    fallback={<Users size={24} color="var(--t800-cinnabar)" aria-hidden="true" />}
                  />
                </span>
                <ChevronRight size={14} className="ig-snapshot-chevron" aria-hidden="true" />
              </span>
            </button>
          )}

          {/* Metric 2 — Posts */}
          {visibleSet.has('posts') && (
            <button
              type="button"
              className="ig-snapshot-cell"
              onClick={() => setSelectedMetric('posts')}
              aria-label={`Inspect Posts details: ${INSTAGRAM_METRICS.posts}${showPostsTrend ? `, ${trends!.posts!.accessibleLabel}` : ''}`}
            >
              <img
                src={GLASS_ASSETS.patterns.jaliFine}
                alt=""
                aria-hidden="true"
                className="glass-pattern-corner glass-pattern-corner--jali"
                style={{ opacity: 0.16, width: '98px', height: '98px', right: '-14px', bottom: '-18px' }}
              />
              <span className="ig-snapshot-copy" style={{ position: 'relative', zIndex: 1 }}>
                <span className="ig-snapshot-label">Posts</span>
                <strong className="ig-snapshot-value tabular-nums">
                  {INSTAGRAM_METRICS.posts}
                </strong>
                <span className="ig-snapshot-support">Published on profile</span>
                {showPostsTrend && (
                  <span style={{ marginTop: '4px' }}>
                    <TrendIndicator trend={trends!.posts} />
                  </span>
                )}
              </span>

              <span className="ig-snapshot-trailing" style={{ position: 'relative', zIndex: 1 }}>
                <span className="illustration-well illustration-well--lg" aria-hidden="true">
                  <GlassIllustration
                    src={GLASS_ASSETS.icons.marketing}
                    size={46}
                    fallback={<Megaphone size={24} color="var(--t800-cinnabar)" aria-hidden="true" />}
                  />
                </span>
                <ChevronRight size={14} className="ig-snapshot-chevron" aria-hidden="true" />
              </span>
            </button>
          )}

          {/* Metric 3 — Best post engagement */}
          {visibleSet.has('engagement') && (
            <button
              type="button"
              className="ig-snapshot-cell"
              onClick={() => setSelectedMetric('engagement')}
              aria-label={`Inspect Best post engagement details: ${INSTAGRAM_METRICS.bestPostEngagementPct.toFixed(1)}%${showEngagementTrend ? `, ${trends!.engagement!.accessibleLabel}` : ''}`}
            >
              <img
                src={GLASS_ASSETS.patterns.jaliFine}
                alt=""
                aria-hidden="true"
                className="glass-pattern-corner glass-pattern-corner--jali"
                style={{ opacity: 0.16, width: '98px', height: '98px', right: '-14px', bottom: '-18px' }}
              />
              <span className="ig-snapshot-copy" style={{ position: 'relative', zIndex: 1 }}>
                <span className="ig-snapshot-label">Best post engagement</span>
                <span className="ig-snapshot-value-row">
                  <strong className="ig-snapshot-value tabular-nums">
                    {INSTAGRAM_METRICS.bestPostEngagementPct.toFixed(1)}%
                  </strong>
                  <span className="ig-best-post-marker">Best post</span>
                </span>
                <span className="ig-snapshot-support">Top recorded post</span>
                {showEngagementTrend && (
                  <span style={{ marginTop: '4px' }}>
                    <TrendIndicator trend={trends!.engagement} />
                  </span>
                )}
              </span>

              <span className="ig-snapshot-trailing" style={{ position: 'relative', zIndex: 1 }}>
                <span className="illustration-well illustration-well--lg" aria-hidden="true">
                  <GlassIllustration
                    src={GLASS_ASSETS.icons.reports}
                    size={46}
                    fallback={<BarChart3 size={24} color="var(--t800-cinnabar)" aria-hidden="true" />}
                  />
                </span>
                <ChevronRight size={14} className="ig-snapshot-chevron" aria-hidden="true" />
              </span>
            </button>
          )}
        </div>
      )}

      <MetricDrilldownOverlay
        metric={selectedMetric}
        trend={selectedMetric ? trends?.[selectedMetric] : undefined}
        onClose={() => setSelectedMetric(null)}
      />
    </section>
  );
}
