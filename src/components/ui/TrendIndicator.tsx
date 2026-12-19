import { Minus, TrendingDown, TrendingUp } from 'lucide-react';

export type TrendDirection = 'up' | 'down' | 'neutral';

export interface TrendData {
  direction: TrendDirection;
  value?: string;
  currentValue?: number;
  previousValue?: number;
  comparisonPeriod?: string;
  accessibleLabel: string;
  sourceLabel?: string;
}

interface TrendIndicatorProps {
  trend?: TrendData;
}

const TREND_COLORS: Record<TrendDirection, string> = {
  up: '#26734A',
  down: '#B94336',
  neutral: 'var(--t800-ink-soft)',
};

/**
 * Reusable compact change indicator styled after the two-column LTP / Change treatment:
 * restrained semantic green/red with icon + signed tabular value, or neutral when unavailable.
 * Never infers direction from a metric value.
 */
export function TrendIndicator({ trend }: TrendIndicatorProps) {
  if (!trend) return null;

  const color = TREND_COLORS[trend.direction];

  return (
    <span
      role="status"
      aria-label={trend.accessibleLabel}
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'flex-end',
        gap: '4px',
        fontSize: '13px',
        fontWeight: 600,
        lineHeight: 1.25,
        color,
        whiteSpace: 'nowrap',
      }}
    >
      {trend.direction === 'up' && <TrendingUp size={14} aria-hidden="true" />}
      {trend.direction === 'down' && <TrendingDown size={14} aria-hidden="true" />}
      {trend.direction === 'neutral' && <Minus size={14} aria-hidden="true" />}

      {trend.value ? (
        <span className="tabular-nums">{trend.value}</span>
      ) : (
        <span>
          {trend.direction === 'up'
            ? 'Rise'
            : trend.direction === 'down'
              ? 'Dip'
              : 'No comparison data'}
        </span>
      )}
      {trend.sourceLabel && (
        <span style={{ fontSize: '12px', fontWeight: 400, color: 'var(--t800-ink-soft)' }}>
          {trend.sourceLabel}
        </span>
      )}
    </span>
  );
}
