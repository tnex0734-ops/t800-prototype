import { useEffect, useRef, useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ASSETS } from '../../data/demoData';
import { ALL_ANALYTICS_METRICS, type AnalyticsMetricKey } from './instagramHelpers';

interface CustomizeMetricsMenuProps {
  visibleMetrics: readonly AnalyticsMetricKey[];
  onToggleMetric: (key: AnalyticsMetricKey) => void;
  onSelectAllMetrics: () => void;
  align?: 'left' | 'right';
}

const METRIC_FILTER_OPTIONS: readonly { key: AnalyticsMetricKey; label: string }[] = [
  { key: 'followers', label: 'Followers' },
  { key: 'posts', label: 'Posts' },
  { key: 'engagement', label: 'Best post engagement' },
];

/**
 * Anchored multi-select popover controlling visibility of the three KPI metrics.
 * Lives cleanly inside the page header toolbar to reclaim vertical space on laptop viewports.
 */
export function CustomizeMetricsMenu({
  visibleMetrics,
  onToggleMetric,
  onSelectAllMetrics,
  align = 'right',
}: CustomizeMetricsMenuProps) {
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

  const visibleSet = new Set(visibleMetrics);
  const allSelected = visibleMetrics.length === ALL_ANALYTICS_METRICS.length;

  return (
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
        <span>Customize overview</span>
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
            className={`ig-customize-popover ${align === 'right' ? 'is-right' : ''}`}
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
  );
}
