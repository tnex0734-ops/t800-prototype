import { useEffect, useRef } from 'react';
import { ChevronRight, X } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { MODULES, MORE_MOBILE_MODULE_IDS } from '../../data/demoData';
import type { ModuleId } from '../../types/t800';
import { ModuleIcon } from './moduleIcons';
import './MoreSheet.css';

interface MoreSheetProps {
  open: boolean;
  activeModule: ModuleId | 'home';
  onClose: () => void;
  onSelectModule: (id: ModuleId) => void;
  badgeOverrides?: Partial<Record<ModuleId, number>>;
  staticDemo?: boolean;
}

export function MoreSheet({
  open,
  activeModule,
  onClose,
  onSelectModule,
  badgeOverrides,
  staticDemo = false,
}: MoreSheetProps) {
  const prefersReducedMotion = useReducedMotion();
  const closeRef = useRef<HTMLButtonElement | null>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);
  const moreModules = MORE_MOBILE_MODULE_IDS.map((id) => MODULES.find((m) => m.id === id)!);

  useEffect(() => {
    if (staticDemo) return;
    if (open) {
      previousFocusRef.current = document.activeElement as HTMLElement | null;
      const t = window.setTimeout(() => closeRef.current?.focus(), 20);
      const handleKeyDown = (e: KeyboardEvent) => {
        if (e.key === 'Escape') {
          onClose();
        }
      };
      window.addEventListener('keydown', handleKeyDown);
      return () => {
        window.clearTimeout(t);
        window.removeEventListener('keydown', handleKeyDown);
      };
    } else if (previousFocusRef.current) {
      previousFocusRef.current.focus();
      previousFocusRef.current = null;
    }
  }, [open, staticDemo, onClose]);

  const sheetContent = (
    <div
      className="t800-more-sheet"
      role="dialog"
      aria-modal={!staticDemo}
      aria-label="More modules"
    >
      <div className="t800-more-handle" aria-hidden="true" />
      <div className="t800-more-header">
        <div className="t800-more-title">More</div>
        <button
          ref={closeRef}
          type="button"
          className="t800-more-close"
          onClick={onClose}
          aria-label="Close More modules"
        >
          <X size={20} aria-hidden="true" />
        </button>
      </div>

      <div className="t800-more-list">
        {moreModules.map((item) => {
          const isActive = activeModule === item.id;
          const count = badgeOverrides?.[item.id] ?? item.badgeCount;
          const subText =
            item.id === 'marketing' && count !== undefined && count > 0
              ? `${count} posts awaiting approval`
              : item.id === 'setup'
                ? 'Workspace settings'
                : undefined;

          return (
            <button
              key={item.id}
              type="button"
              className={`t800-nav-item t800-more-item ${isActive ? 'is-active' : ''}`}
              data-active={isActive ? 'true' : undefined}
              aria-current={isActive ? 'page' : undefined}
              onClick={() => {
                onSelectModule(item.id);
                onClose();
              }}
            >
              <span className="t800-more-item-left">
                <span className="t800-more-item-icon">
                  <ModuleIcon id={item.id} />
                </span>
                <span>
                  <span className="t800-more-item-label" style={{ display: 'block' }}>
                    {item.label}
                  </span>
                  {subText && (
                    <span className="t800-more-item-sub" style={{ display: 'block' }}>
                      {subText}
                    </span>
                  )}
                </span>
              </span>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
                {count !== undefined && count > 0 && (
                  <span className="t800-badge t800-badge-waiting tabular-nums">
                    {count}
                  </span>
                )}
                <ChevronRight size={17} color="var(--t800-ink-soft)" aria-hidden="true" />
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );

  if (staticDemo) {
    if (!open) return null;
    return (
      <div className="t800-more-backdrop">
        <div className="t800-more-scrim" aria-hidden="true" />
        {sheetContent}
      </div>
    );
  }

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="t800-more-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: prefersReducedMotion ? 0 : 0.18 }}
        >
          <button
            type="button"
            tabIndex={-1}
            className="t800-more-scrim"
            aria-label="Close More modules"
            onClick={onClose}
          />
          <motion.div
            initial={prefersReducedMotion ? false : { y: 28, opacity: 0.9 }}
            animate={{ y: 0, opacity: 1 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { y: 24, opacity: 0 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.24, ease: [0.22, 1, 0.36, 1] }}
            style={{ width: '100%', position: 'relative', zIndex: 1 }}
          >
            {sheetContent}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
