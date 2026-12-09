import { LayoutGrid } from 'lucide-react';
import { MODULES, MORE_MOBILE_MODULE_IDS, PRIMARY_MOBILE_MODULE_IDS } from '../../data/demoData';
import type { ModuleId } from '../../types/t800';
import { ModuleIcon } from './moduleIcons';
import './MobileBottomNav.css';

interface MobileBottomNavProps {
  activeModule: ModuleId | 'home';
  isMoreOpen: boolean;
  onSelectModule: (id: ModuleId) => void;
  onToggleMore: () => void;
  badgeOverrides?: Partial<Record<ModuleId, number>>;
}

export function MobileBottomNav({
  activeModule,
  isMoreOpen,
  onSelectModule,
  onToggleMore,
  badgeOverrides,
}: MobileBottomNavProps) {
  const primaryModules = PRIMARY_MOBILE_MODULE_IDS.map((id) =>
    MODULES.find((m) => m.id === id)!
  );

  const isMoreModuleActive =
    activeModule !== 'home' && MORE_MOBILE_MODULE_IDS.includes(activeModule);
  const marketingCount =
    badgeOverrides?.marketing ?? MODULES.find((m) => m.id === 'marketing')?.badgeCount ?? 0;

  return (
    <nav className="t800-bottom-nav" aria-label="Primary mobile navigation">
      {primaryModules.map((item) => {
        const isActive = activeModule === item.id && !isMoreOpen;
        const count = badgeOverrides?.[item.id] ?? item.badgeCount;
        const accessibleLabel =
          count && count > 0 && item.badgeLabel
            ? `${item.label}, ${count === item.badgeCount ? item.badgeLabel : `${count} waiting`}`
            : item.label;

        return (
          <button
            key={item.id}
            type="button"
            className={`t800-bottom-nav-btn ${isActive ? 'is-active' : ''}`}
            aria-current={isActive ? 'page' : undefined}
            aria-label={accessibleLabel}
            onClick={() => onSelectModule(item.id)}
          >
            <span className="t800-bottom-nav-icon-wrap">
              <ModuleIcon id={item.id} size={19} />
              {count !== undefined && count > 0 && (
                <span className="t800-bottom-badge" aria-hidden="true">
                  {count}
                </span>
              )}
            </span>
            <span>{item.label}</span>
          </button>
        );
      })}

      <button
        type="button"
        className={`t800-bottom-nav-btn ${isMoreOpen || isMoreModuleActive ? 'is-active' : ''}`}
        aria-expanded={isMoreOpen}
        aria-haspopup="dialog"
        aria-label={
          marketingCount > 0
            ? `More modules: Marketing has ${marketingCount} posts awaiting approval`
            : 'More modules'
        }
        onClick={onToggleMore}
      >
        <span className="t800-bottom-nav-icon-wrap">
          <LayoutGrid size={19} strokeWidth={1.9} aria-hidden="true" />
        </span>
        <span>More</span>
      </button>
    </nav>
  );
}
