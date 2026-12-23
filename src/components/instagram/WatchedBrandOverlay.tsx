import { useEffect, useRef, useState } from 'react';
import { RotateCcw, X } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { OTHER_WATCH_FOCUS_LABEL, WATCH_FOCUS_OPTIONS } from '../../data/demoData';
import type { BrandWatchConfig, WatchedBrandItem } from '../../types/t800';
import { useDialogAccessibility } from './instagramHelpers';

interface WatchedBrandOverlayProps {
  brand: WatchedBrandItem | null;
  config: BrandWatchConfig;
  onClose: () => void;
  onSave: (handle: string, nextConfig: BrandWatchConfig, cleared?: boolean) => void;
}

/**
 * Editable brand detail side drawer allowing Mohan to assign, edit, or clear
 * local watch focus options (including Other free text) and optional notes.
 */
export function WatchedBrandOverlay({
  brand,
  config,
  onClose,
  onSave,
}: WatchedBrandOverlayProps) {
  const prefersReducedMotion = Boolean(useReducedMotion());
  const drawerRef = useRef<HTMLElement | null>(null);
  const closeRef = useRef<HTMLButtonElement | null>(null);

  const [selectedFocuses, setSelectedFocuses] = useState<string[]>(config.focuses);
  const [otherFocusText, setOtherFocusText] = useState(config.otherFocusText ?? '');
  const [notesDraft, setNotesDraft] = useState(config.notes);

  useEffect(() => {
    if (brand) {
      setSelectedFocuses(config.focuses);
      setOtherFocusText(config.otherFocusText ?? '');
      setNotesDraft(config.notes);
    }
  }, [brand, config]);

  useDialogAccessibility(Boolean(brand), onClose, drawerRef, closeRef);

  const isOtherSelected = selectedFocuses.includes(OTHER_WATCH_FOCUS_LABEL);
  const hasExistingConfig =
    config.focuses.length > 0 ||
    Boolean(config.otherFocusText?.trim()) ||
    config.notes.trim().length > 0;

  const toggleFocus = (option: string) => {
    setSelectedFocuses((prev) =>
      prev.includes(option) ? prev.filter((item) => item !== option) : [...prev, option]
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!brand) return;
    onSave(brand.handle, {
      focuses: selectedFocuses,
      otherFocusText: isOtherSelected ? otherFocusText.trim() : '',
      notes: notesDraft.trim(),
    });
    onClose();
  };

  const handleClearFocus = () => {
    if (!brand) return;
    onSave(
      brand.handle,
      { focuses: [], otherFocusText: '', notes: '' },
      true
    );
    onClose();
  };

  return (
    <AnimatePresence>
      {brand && (
        <motion.div
          className="ig-brand-drawer-wrap"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: prefersReducedMotion ? 0 : 0.18 }}
        >
          <button
            type="button"
            tabIndex={-1}
            aria-label="Close watched brand drawer"
            onClick={onClose}
            className="ig-modal-scrim"
          />

          <motion.aside
            ref={drawerRef}
            className="ig-brand-drawer"
            role="dialog"
            aria-modal="true"
            aria-labelledby="t800-brand-detail-title"
            initial={prefersReducedMotion ? false : { x: 40, opacity: 0.92 }}
            animate={{ x: 0, opacity: 1 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { x: 32, opacity: 0 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.22, ease: [0.22, 1, 0.36, 1] }}
          >
            <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
              {/* Header */}
              <div className="ig-brand-modal-header">
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px', minWidth: 0 }}>
                  <img
                    src={brand.markerAsset}
                    alt=""
                    aria-hidden="true"
                    width={44}
                    height={44}
                    style={{ width: '44px', height: '44px', flexShrink: 0 }}
                  />
                  <div style={{ minWidth: 0 }}>
                    <h2 id="t800-brand-detail-title" className="ig-brand-modal-handle">
                      {brand.handle}
                    </h2>
                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '8px',
                        marginTop: '4px',
                        flexWrap: 'wrap',
                      }}
                    >
                      <span className="t800-badge t800-badge-info">{brand.status}</span>
                      <span style={{ fontSize: '12px', color: 'var(--t800-ink-soft)' }}>
                        Tracked reference handle
                      </span>
                    </div>
                  </div>
                </div>

                <button
                  ref={closeRef}
                  type="button"
                  onClick={onClose}
                  aria-label="Close watched brand drawer"
                  className="ig-modal-close-btn"
                >
                  <X size={20} aria-hidden="true" />
                </button>
              </div>

              <form
                id="brand-watch-form"
                onSubmit={handleSubmit}
                style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}
              >
                <fieldset
                  style={{
                    border: 'none',
                    margin: 0,
                    padding: 0,
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '4px',
                  }}
                >
                  <legend
                    style={{
                      fontSize: '15px',
                      fontWeight: 600,
                      color: 'var(--t800-ink)',
                      marginBottom: '4px',
                    }}
                  >
                    Watch focus
                  </legend>
                  <p style={{ fontSize: '13px', color: 'var(--t800-ink-soft)', marginBottom: '6px' }}>
                    Options to configure in this demo — not supplied facts about {brand.handle}.
                  </p>

                  <div className="ig-brand-focus-options">
                    {WATCH_FOCUS_OPTIONS.map((option) => {
                      const checked = selectedFocuses.includes(option);
                      return (
                        <div key={option}>
                          <label
                            className={`ig-brand-focus-row ${checked ? 'is-checked' : ''}`}
                          >
                            <input
                              type="checkbox"
                              checked={checked}
                              onChange={() => toggleFocus(option)}
                              className="ig-popover-checkbox"
                            />
                            <span>
                              {option === OTHER_WATCH_FOCUS_LABEL ? 'Other (free text)' : option}
                            </span>
                          </label>

                          {option === OTHER_WATCH_FOCUS_LABEL && checked && (
                            <div className="ig-brand-other-wrap">
                              <label htmlFor="brand-other-focus" className="sr-only">
                                Custom watch focus
                              </label>
                              <input
                                id="brand-other-focus"
                                type="text"
                                value={otherFocusText}
                                onChange={(e) => setOtherFocusText(e.target.value)}
                                placeholder="Specify custom focus (e.g., festive packaging)..."
                                className="ig-form-control"
                              />
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </fieldset>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                  <label
                    htmlFor="brand-watch-notes"
                    style={{
                      fontSize: '15px',
                      fontWeight: 600,
                      color: 'var(--t800-ink)',
                    }}
                  >
                    Notes
                  </label>
                  <textarea
                    id="brand-watch-notes"
                    rows={3}
                    value={notesDraft}
                    onChange={(e) => setNotesDraft(e.target.value)}
                    placeholder="Optional notes for what you want to watch..."
                    className="ig-form-control"
                    style={{ resize: 'vertical' }}
                  />
                </div>
              </form>
            </div>

            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                gap: '10px',
                paddingTop: '14px',
                borderTop: '1px solid var(--t800-line)',
              }}
            >
              <div className="ig-brand-drawer-meta">
                <span>Saved in local frontend demo state only.</span>
                {hasExistingConfig && (
                  <button
                    type="button"
                    className="ig-clear-link"
                    onClick={handleClearFocus}
                  >
                    <RotateCcw size={13} aria-hidden="true" />
                    <span>Clear focus</span>
                  </button>
                )}
              </div>
              <div style={{ display: 'flex', gap: '10px' }}>
                <button
                  type="button"
                  className="t800-btn t800-btn-secondary"
                  style={{ flex: 1 }}
                  onClick={onClose}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  form="brand-watch-form"
                  className="t800-btn t800-btn-primary"
                  style={{ flex: 2 }}
                >
                  Save
                </button>
              </div>
            </div>
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
