import { useEffect, useRef, useState } from 'react';
import { Eye, X } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { WATCH_FOCUS_OPTIONS } from '../../data/demoData';
import type { BrandWatchConfig } from '../../types/t800';

interface WatchedBrandOverlayProps {
  handle: string | null;
  config: BrandWatchConfig;
  onClose: () => void;
  onSave: (handle: string, nextConfig: BrandWatchConfig) => void;
}

export function WatchedBrandOverlay({
  handle,
  config,
  onClose,
  onSave,
}: WatchedBrandOverlayProps) {
  const prefersReducedMotion = Boolean(useReducedMotion());
  const closeRef = useRef<HTMLButtonElement | null>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  const [selectedFocuses, setSelectedFocuses] = useState<string[]>(config.focuses);
  const [notesDraft, setNotesDraft] = useState(config.notes);

  useEffect(() => {
    if (handle) {
      setSelectedFocuses(config.focuses);
      setNotesDraft(config.notes);
    }
  }, [handle, config]);

  useEffect(() => {
    if (handle) {
      previousFocusRef.current = document.activeElement as HTMLElement | null;
      const t = window.setTimeout(() => closeRef.current?.focus(), 20);
      const onKeyDown = (e: KeyboardEvent) => {
        if (e.key === 'Escape') {
          onClose();
        }
      };
      window.addEventListener('keydown', onKeyDown);
      return () => {
        window.clearTimeout(t);
        window.removeEventListener('keydown', onKeyDown);
      };
    } else if (previousFocusRef.current) {
      previousFocusRef.current.focus();
      previousFocusRef.current = null;
    }
  }, [handle, onClose]);

  const toggleFocus = (option: string) => {
    setSelectedFocuses((prev) =>
      prev.includes(option) ? prev.filter((item) => item !== option) : [...prev, option]
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!handle) return;
    onSave(handle, {
      focuses: selectedFocuses,
      notes: notesDraft.trim(),
    });
    onClose();
  };

  return (
    <AnimatePresence>
      {handle && (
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
            aria-label="Close watched brand details"
            onClick={onClose}
            style={{
              position: 'absolute',
              inset: 0,
              background: 'rgba(39, 37, 34, 0.44)',
              border: 'none',
            }}
          />

          <motion.aside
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
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '12px',
                  paddingBottom: '14px',
                  borderBottom: '1px solid rgba(39, 37, 34, 0.1)',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <Eye size={18} color="var(--t800-ink)" aria-hidden="true" />
                  <div>
                    <h2 id="t800-brand-detail-title" style={{ fontSize: '20px', fontWeight: 700 }}>
                      {handle}
                    </h2>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginTop: '4px' }}>
                      <span className="t800-badge t800-badge-info">Watching</span>
                      <span style={{ fontSize: '13px', color: 'var(--t800-ink-soft)' }}>
                        Source: Instagram
                      </span>
                    </div>
                  </div>
                </div>

                <button
                  ref={closeRef}
                  type="button"
                  onClick={onClose}
                  aria-label="Close watched brand details"
                  style={{
                    width: '44px',
                    height: '44px',
                    borderRadius: 'var(--t800-radius-control)',
                    display: 'grid',
                    placeItems: 'center',
                    color: 'var(--t800-ink-soft)',
                    flexShrink: 0,
                  }}
                >
                  <X size={20} aria-hidden="true" />
                </button>
              </div>

              <form
                id="brand-watch-form"
                onSubmit={handleSubmit}
                style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}
              >
                {/* Watch focus categories */}
                <fieldset
                  style={{
                    border: 'none',
                    margin: 0,
                    padding: 0,
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '6px',
                  }}
                >
                  <legend
                    style={{
                      fontFamily: 'var(--t800-font-display)',
                      fontSize: '15px',
                      fontWeight: 600,
                      color: 'var(--t800-ink)',
                      marginBottom: '4px',
                    }}
                  >
                    What are we watching for?
                  </legend>
                  <p style={{ fontSize: '13px', color: 'var(--t800-ink-soft)', marginBottom: '4px' }}>
                    Select watch preferences for {handle} in this local demo.
                  </p>

                  <div>
                    {WATCH_FOCUS_OPTIONS.map((option) => {
                      const checked = selectedFocuses.includes(option);
                      return (
                        <label
                          key={option}
                          style={{
                            minHeight: '44px',
                            padding: '8px 4px',
                            borderBottom: '1px solid rgba(39, 37, 34, 0.08)',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '10px',
                            fontSize: '14px',
                            fontWeight: checked ? 600 : 400,
                            color: 'var(--t800-ink)',
                            cursor: 'pointer',
                          }}
                        >
                          <input
                            type="checkbox"
                            checked={checked}
                            onChange={() => toggleFocus(option)}
                            style={{
                              width: '18px',
                              height: '18px',
                              accentColor: 'var(--t800-cinnabar)',
                              flexShrink: 0,
                            }}
                          />
                          <span>{option}</span>
                        </label>
                      );
                    })}
                  </div>
                </fieldset>

                {/* Internal notes */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                  <label
                    htmlFor="brand-watch-notes"
                    style={{
                      fontFamily: 'var(--t800-font-display)',
                      fontSize: '15px',
                      fontWeight: 600,
                      color: 'var(--t800-ink)',
                    }}
                  >
                    Internal notes
                  </label>
                  <textarea
                    id="brand-watch-notes"
                    rows={3}
                    value={notesDraft}
                    onChange={(e) => setNotesDraft(e.target.value)}
                    placeholder="Add what the team wants to observe about this account…"
                    style={{
                      padding: '10px 12px',
                      borderRadius: 'var(--t800-radius-control)',
                      border: 'var(--t800-border-strong)',
                      background: 'var(--t800-surface-raised)',
                      fontSize: '14px',
                      lineHeight: 1.4,
                      resize: 'vertical',
                    }}
                  />
                </div>
              </form>

              {/* Observed information empty state */}
              <div
                style={{
                  paddingTop: '14px',
                  borderTop: '1px solid rgba(39, 37, 34, 0.1)',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '4px',
                }}
              >
                <h3 style={{ fontSize: '15px', fontWeight: 600, color: 'var(--t800-ink)' }}>
                  Observed information
                </h3>
                <p style={{ fontSize: '14px', color: 'var(--t800-ink-soft)' }}>
                  No brand posts or performance data supplied in this demo.
                </p>
              </div>
            </div>

            {/* Footer actions */}
            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                gap: '10px',
                paddingTop: '14px',
                borderTop: '1px solid rgba(39, 37, 34, 0.1)',
              }}
            >
              <div style={{ fontSize: '12px', color: 'var(--t800-ink-soft)' }}>
                Saved locally in this prototype session only.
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
                  Save watch preferences
                </button>
              </div>
            </div>
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
