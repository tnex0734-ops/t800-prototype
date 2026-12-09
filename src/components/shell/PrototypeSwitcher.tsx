import { LayoutTemplate, RotateCcw, Smartphone, Monitor } from 'lucide-react';
import type { DeliverableView } from '../../types/t800';

interface PrototypeSwitcherProps {
  activeView: DeliverableView;
  onSelectView: (view: DeliverableView) => void;
  hasDemoChanges: boolean;
  onResetDemo: () => void;
}

export function PrototypeSwitcher({
  activeView,
  onSelectView,
  hasDemoChanges,
  onResetDemo,
}: PrototypeSwitcherProps) {
  return (
    <header className="proto-bar" aria-label="Prototype deliverable switcher">
      <div className="proto-bar-inner">
        <div className="proto-bar-brand">
          <span className="proto-bar-tag">T-800 PROTOTYPE</span>
          <span>Frontend challenge preview</span>
        </div>

        <nav className="proto-tabs" aria-label="Challenge deliverables">
          <button
            type="button"
            className="proto-tab"
            aria-current={activeView === 'home' ? 'page' : undefined}
            onClick={() => onSelectView('home')}
          >
            <Smartphone size={14} aria-hidden="true" />
            <span>1 · Arun Home (390×844)</span>
          </button>
          <button
            type="button"
            className="proto-tab"
            aria-current={activeView === 'instagram' ? 'page' : undefined}
            onClick={() => onSelectView('instagram')}
          >
            <Monitor size={14} aria-hidden="true" />
            <span>2 · Mohan Instagram (1440px)</span>
          </button>
          <button
            type="button"
            className="proto-tab"
            aria-current={activeView === 'navigation' ? 'page' : undefined}
            onClick={() => onSelectView('navigation')}
          >
            <LayoutTemplate size={14} aria-hidden="true" />
            <span>3 · Shared Navigation</span>
          </button>
        </nav>

        <div className="proto-actions">
          <button
            type="button"
            className="proto-reset-btn"
            onClick={onResetDemo}
            disabled={!hasDemoChanges}
            style={{ opacity: hasDemoChanges ? 1 : 0.55 }}
            aria-label="Reset demo interactions"
          >
            <RotateCcw size={13} aria-hidden="true" />
            <span>Reset demo</span>
          </button>
        </div>
      </div>
    </header>
  );
}
