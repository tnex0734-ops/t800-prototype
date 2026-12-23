import { CheckCircle2, ChevronRight, Search, X } from 'lucide-react';
import { ASSETS, GLASS_ASSETS, WATCHED_BRAND_ITEMS } from '../../data/demoData';
import type { BrandWatchConfig, WatchedBrandItem } from '../../types/t800';
import {
  type BrandFocusFilter,
  filterWatchedBrands,
  formatBrandFocusSummary,
  hasBrandFocusConfigured,
} from './instagramHelpers';

interface WatchedBrandsProps {
  brandConfigs: Record<string, BrandWatchConfig>;
  focusFilter: BrandFocusFilter;
  searchQuery: string;
  brandNotice: string | null;
  onChangeFocusFilter: (filter: BrandFocusFilter) => void;
  onChangeQuery: (query: string) => void;
  onResetFilters: () => void;
  onSelectBrand: (brand: WatchedBrandItem) => void;
}

export function WatchedBrands({
  brandConfigs,
  focusFilter,
  searchQuery,
  brandNotice,
  onChangeFocusFilter,
  onChangeQuery,
  onResetFilters,
  onSelectBrand,
}: WatchedBrandsProps) {
  const filteredBrands = filterWatchedBrands(
    WATCHED_BRAND_ITEMS,
    brandConfigs,
    focusFilter,
    searchQuery
  );

  const focusSetCount = WATCHED_BRAND_ITEMS.filter((b) =>
    hasBrandFocusConfigured(brandConfigs[b.handle])
  ).length;
  const needsFocusCount = WATCHED_BRAND_ITEMS.length - focusSetCount;
  const isFiltered = focusFilter !== 'all' || searchQuery.trim().length > 0;

  return (
    <section aria-labelledby="brands-watched-heading" className="ig-watched-card glass-card">
      <img
        src={GLASS_ASSETS.patterns.jaliFine}
        alt=""
        aria-hidden="true"
        className="glass-pattern-corner glass-pattern-corner--jali"
        style={{ top: '-26px', right: '-26px', bottom: 'auto', opacity: 0.18, width: '140px', height: '140px' }}
      />
      <div className="ig-watched-header-row" style={{ position: 'relative', zIndex: 1 }}>
        <div>
          <h2 id="brands-watched-heading" className="ig-watched-heading">
            Brands we watch
          </h2>
          <p className="ig-watched-subtitle">Search and filter by watch focus</p>
        </div>
        <div className="ig-watched-meta-right">
          {isFiltered && (
            <button type="button" className="ig-clear-link" onClick={onResetFilters}>
              Clear
            </button>
          )}
          <span className="ig-filter-summary tabular-nums" aria-live="polite">
            {filteredBrands.length} of {WATCHED_BRAND_ITEMS.length}
          </span>
        </div>
      </div>

      {brandNotice && (
        <div role="status" aria-live="polite" className="ig-brand-notice">
          <CheckCircle2 size={14} aria-hidden="true" />
          <span>{brandNotice}</span>
        </div>
      )}

      {/* Handle search & focus-status filter */}
      <div className="ig-brand-filters" style={{ position: 'relative', zIndex: 1 }}>
        <div className="ig-brand-search-wrap">
          <label htmlFor="watched-brands-search" className="sr-only">
            Filter watched brands by handle
          </label>
          <Search size={15} className="ig-brand-search-icon" aria-hidden="true" />
          <input
            id="watched-brands-search"
            type="search"
            value={searchQuery}
            onChange={(e) => onChangeQuery(e.target.value)}
            placeholder="Filter @brand handle..."
            className="ig-brand-search-input"
          />
          {searchQuery.length > 0 && (
            <button
              type="button"
              className="ig-brand-search-clear"
              onClick={() => onChangeQuery('')}
              aria-label="Clear brand search"
            >
              <X size={15} aria-hidden="true" />
            </button>
          )}
        </div>

        <div className="ig-filter-pills" role="group" aria-label="Filter brands by watch focus">
          <button
            type="button"
            className={`ig-filter-chip ig-filter-chip--compact ${
              focusFilter === 'all' ? 'is-all-active' : ''
            }`}
            aria-pressed={focusFilter === 'all'}
            onClick={() => onChangeFocusFilter('all')}
          >
            All · {WATCHED_BRAND_ITEMS.length}
          </button>

          <button
            type="button"
            className={`ig-filter-chip ig-filter-chip--compact ${
              focusFilter === 'focus-set' ? 'is-active' : ''
            }`}
            aria-pressed={focusFilter === 'focus-set'}
            onClick={() => onChangeFocusFilter(focusFilter === 'focus-set' ? 'all' : 'focus-set')}
          >
            <span>Focus configured · {focusSetCount}</span>
          </button>

          <button
            type="button"
            className={`ig-filter-chip ig-filter-chip--compact ${
              focusFilter === 'needs-focus' ? 'is-active' : ''
            }`}
            aria-pressed={focusFilter === 'needs-focus'}
            onClick={() =>
              onChangeFocusFilter(focusFilter === 'needs-focus' ? 'all' : 'needs-focus')
            }
          >
            <span>Needs focus · {needsFocusCount}</span>
          </button>
        </div>
      </div>

      {filteredBrands.length === 0 ? (
        <div className="ig-brand-empty">
          <img
            src={ASSETS.patternGatewayArches}
            alt=""
            aria-hidden="true"
            className="ig-empty-arch-accent"
          />
          <p
            style={{
              position: 'relative',
              zIndex: 1,
              fontSize: '13px',
              fontWeight: 500,
              color: 'var(--t800-ink)',
            }}
          >
            No brands match this search
          </p>
          {isFiltered && (
            <button
              type="button"
              className="t800-btn t800-btn-secondary"
              style={{ position: 'relative', zIndex: 1 }}
              onClick={onResetFilters}
            >
              Reset filters
            </button>
          )}
        </div>
      ) : (
        <ul className="ig-watched-list" style={{ position: 'relative', zIndex: 1 }}>
          {filteredBrands.map((brand) => {
            const cfg = brandConfigs[brand.handle];
            const hasFocus = hasBrandFocusConfigured(cfg);
            const hasNotes = Boolean(cfg && cfg.notes.trim().length > 0);
            const focusSummary = formatBrandFocusSummary(cfg);

            return (
              <li key={brand.handle} className="ig-watched-item">
                <button
                  type="button"
                  className="ig-brand-row"
                  onClick={() => onSelectBrand(brand)}
                  aria-label={`Inspect and configure watch focus for ${brand.handle}, ${brand.status}, ${focusSummary}`}
                >
                  <span className="ig-brand-leading">
                    <img
                      src={brand.markerAsset}
                      alt=""
                      aria-hidden="true"
                      width={40}
                      height={40}
                      className="ig-brand-monogram"
                    />
                    <span className="ig-brand-copy">
                      <span className="ig-brand-title-line">
                        <strong className="ig-brand-handle">{brand.handle}</strong>
                        <span className="ig-brand-status-dot" aria-hidden="true">
                          ·
                        </span>
                        <span className="ig-brand-status">{brand.status}</span>
                      </span>
                      <span
                        className={`ig-brand-focus-line ${hasFocus ? 'is-configured' : ''}`}
                      >
                        {focusSummary}
                        {!hasFocus && hasNotes ? ' · Note added' : ''}
                      </span>
                    </span>
                  </span>

                  <ChevronRight size={18} className="ig-brand-chevron" aria-hidden="true" />
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
}
