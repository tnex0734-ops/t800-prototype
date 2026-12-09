import { ChevronRight, Eye } from 'lucide-react';
import { WATCHED_BRANDS } from '../../data/demoData';
import type { BrandWatchConfig } from '../../types/t800';

interface WatchedBrandsProps {
  brandConfigs: Record<string, BrandWatchConfig>;
  onSelectBrand: (handle: string) => void;
}

export function WatchedBrands({ brandConfigs, onSelectBrand }: WatchedBrandsProps) {
  return (
    <section
      aria-label="Brands we watch"
      style={{
        background: 'var(--t800-surface)',
        border: 'var(--t800-border)',
        borderRadius: 'var(--t800-radius-card)',
        padding: '18px 20px 10px',
        boxShadow: 'var(--t800-shadow-card)',
        display: 'flex',
        flexDirection: 'column',
        gap: '10px',
      }}
    >
      <div>
        <h2 style={{ fontSize: '17px', fontWeight: 600, color: 'var(--t800-ink)' }}>
          Brands we watch
        </h2>
        <p style={{ fontSize: '13px', color: 'var(--t800-ink-soft)', marginTop: '2px' }}>
          Tracked reference handles on Instagram
        </p>
      </div>

      <ul
        style={{
          listStyle: 'none',
          margin: 0,
          padding: 0,
          display: 'flex',
          flexDirection: 'column',
        }}
      >
        {WATCHED_BRANDS.map((handle) => {
          const cfg = brandConfigs[handle];
          const hasFocuses = Boolean(cfg && cfg.focuses.length > 0);
          const hasNotes = Boolean(cfg && cfg.notes.trim().length > 0);
          const summaryText = hasFocuses
            ? cfg!.focuses.join(', ')
            : hasNotes
              ? `Note: ${cfg!.notes.trim()}`
              : 'Watch focus not set';

          return (
            <li
              key={handle}
              style={{
                borderTop: '1px solid rgba(39, 37, 34, 0.09)',
              }}
            >
              <button
                type="button"
                className="ig-brand-row"
                onClick={() => onSelectBrand(handle)}
                aria-label={`${handle}, ${summaryText} — configure`}
              >
                <span style={{ display: 'flex', alignItems: 'flex-start', gap: '10px', minWidth: 0 }}>
                  <Eye
                    size={16}
                    color="var(--t800-ink-soft)"
                    aria-hidden="true"
                    style={{ marginTop: '3px', flexShrink: 0 }}
                  />
                  <span style={{ minWidth: 0 }}>
                    <span
                      style={{
                        display: 'block',
                        fontSize: '15px',
                        fontWeight: 600,
                        color: 'var(--t800-ink)',
                      }}
                    >
                      {handle}
                    </span>
                    <span
                      style={{
                        display: 'block',
                        fontSize: '13px',
                        color: hasFocuses || hasNotes ? 'var(--t800-ink)' : 'var(--t800-ink-soft)',
                        marginTop: '2px',
                        overflow: 'hidden',
                        textOverflow: 'ellipsis',
                        whiteSpace: 'nowrap',
                      }}
                    >
                      {summaryText}
                    </span>
                  </span>
                </span>

                <span
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '4px',
                    flexShrink: 0,
                    fontSize: '13px',
                    fontWeight: 600,
                    color: hasFocuses || hasNotes ? 'var(--t800-ink-soft)' : 'var(--t800-cinnabar)',
                  }}
                >
                  <span>{hasFocuses || hasNotes ? 'Edit' : 'Configure'}</span>
                  <ChevronRight size={16} aria-hidden="true" />
                </span>
              </button>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
