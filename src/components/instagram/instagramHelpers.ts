import { useEffect, useRef, type RefObject } from 'react';
import { OTHER_WATCH_FOCUS_LABEL } from '../../data/demoData';
import type { BrandWatchConfig, WatchedBrandItem } from '../../types/t800';
import type { TrendData } from '../ui/TrendIndicator';

export type AnalyticsMetricKey = 'followers' | 'posts' | 'engagement';
export type BrandFocusFilter = 'all' | 'focus-set' | 'needs-focus';

export const ALL_ANALYTICS_METRICS: readonly AnalyticsMetricKey[] = [
  'followers',
  'posts',
  'engagement',
] as const;

const FOCUSABLE_SELECTOR = [
  'a[href]',
  'button:not([disabled])',
  'input:not([disabled])',
  'textarea:not([disabled])',
  'select:not([disabled])',
  '[tabindex]:not([tabindex="-1"])',
].join(', ');

/**
 * Toggles a metric key while keeping the canonical display order intact.
 */
export function toggleMetricSelection(
  selected: AnalyticsMetricKey[],
  key: AnalyticsMetricKey
): AnalyticsMetricKey[] {
  const nextSet = new Set(selected);
  if (nextSet.has(key)) {
    nextSet.delete(key);
  } else {
    nextSet.add(key);
  }
  return ALL_ANALYTICS_METRICS.filter((item) => nextSet.has(item));
}

/**
 * Returns true once at least one editable watch focus choice has been assigned locally.
 */
export function hasBrandFocusConfigured(config?: BrandWatchConfig): boolean {
  if (!config) return false;
  return config.focuses.length > 0;
}

/**
 * Formats saved watch focus labels (including optional Other free text) for brand row display.
 */
export function formatBrandFocusSummary(config?: BrandWatchConfig): string {
  if (!config || config.focuses.length === 0) {
    return 'Focus not configured';
  }
  const otherText = config.otherFocusText?.trim() ?? '';
  return config.focuses
    .map((item) =>
      item === OTHER_WATCH_FOCUS_LABEL && otherText ? `Other: ${otherText}` : item
    )
    .join(', ');
}

/**
 * Filters watched reference handles by focus status and partial handle search.
 */
export function filterWatchedBrands(
  brands: WatchedBrandItem[],
  brandConfigs: Record<string, BrandWatchConfig>,
  focusFilter: BrandFocusFilter,
  query: string
): WatchedBrandItem[] {
  const normalizedQuery = query.trim().toLowerCase();
  return brands.filter((brand) => {
    const hasFocus = hasBrandFocusConfigured(brandConfigs[brand.handle]);
    if (focusFilter === 'focus-set' && !hasFocus) {
      return false;
    }
    if (focusFilter === 'needs-focus' && hasFocus) {
      return false;
    }
    if (!normalizedQuery) {
      return true;
    }
    return (
      brand.handle.toLowerCase().includes(normalizedQuery) ||
      brand.monogram.toLowerCase().includes(normalizedQuery) ||
      brand.status.toLowerCase().includes(normalizedQuery)
    );
  });
}

/**
 * Steps a carousel index forward or backward while wrapping cleanly within bounds.
 */
export function stepCarouselIndex(current: number, delta: number, total: number): number {
  if (total <= 0) return 0;
  return (((current + delta) % total) + total) % total;
}

/**
 * Guards comparison trend rendering so unverified or period-less deltas never appear.
 */
export function isValidComparisonTrend(trend?: TrendData): trend is TrendData {
  if (!trend) return false;
  if (trend.direction === 'neutral') return false;
  if (typeof trend.currentValue !== 'number' || !Number.isFinite(trend.currentValue)) return false;
  if (typeof trend.previousValue !== 'number' || !Number.isFinite(trend.previousValue)) return false;
  return Boolean(trend.comparisonPeriod && trend.comparisonPeriod.trim().length > 0);
}

/**
 * Manages modal/drawer Escape handling, initial focus, focus trapping, and focus restoration.
 * Depends strictly on `open` for focus capture/restore so parent re-renders do not clobber the trigger ref.
 */
export function useDialogAccessibility(
  open: boolean,
  onClose: () => void,
  dialogRef: RefObject<HTMLElement | null>,
  initialFocusRef?: RefObject<HTMLElement | null>
) {
  const previousFocusRef = useRef<HTMLElement | null>(null);
  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;

  useEffect(() => {
    if (!open) {
      if (previousFocusRef.current && previousFocusRef.current.isConnected) {
        previousFocusRef.current.focus();
      }
      previousFocusRef.current = null;
      return;
    }

    previousFocusRef.current = document.activeElement as HTMLElement | null;
    const focusTimer = window.setTimeout(() => {
      if (initialFocusRef?.current) {
        initialFocusRef.current.focus();
        return;
      }
      const container = dialogRef.current;
      const firstFocusable = container?.querySelector<HTMLElement>(FOCUSABLE_SELECTOR);
      firstFocusable?.focus();
    }, 20);

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onCloseRef.current();
        return;
      }

      if (event.key === 'Tab') {
        const container = dialogRef.current;
        if (!container) return;
        const focusables = Array.from(container.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR)).filter(
          (el) => el.offsetParent !== null || container === document.activeElement
        );
        if (focusables.length === 0) return;

        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        const active = document.activeElement;

        if (event.shiftKey && (active === first || !container.contains(active))) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && (active === last || !container.contains(active))) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.clearTimeout(focusTimer);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [open, dialogRef, initialFocusRef]);
}
