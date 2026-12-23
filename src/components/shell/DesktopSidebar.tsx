import { Home } from 'lucide-react';
import { GLASS_ASSETS, MODULES } from '../../data/demoData';
import type { ModuleId } from '../../types/t800';
import { GlassIllustration } from '../ui/GlassIllustration';
import { ModuleIcon } from './moduleIcons';
import './DesktopSidebar.css';

interface DesktopSidebarProps {
  activeModule: ModuleId | 'home';
  onSelectModule: (id: ModuleId) => void;
  onGoHome: () => void;
  badgeOverrides?: Partial<Record<ModuleId, number>>;
  userContext?: { name: string; role: string; xp: number };
}

export function DesktopSidebar({
  activeModule,
  onSelectModule,
  onGoHome,
  badgeOverrides,
  userContext = { name: 'Mohan', role: 'Owner', xp: 592 },
}: DesktopSidebarProps) {
  const workModules = MODULES.filter((m) => m.group === 'work');
  const manageModules = MODULES.filter((m) => m.group === 'manage');

  const renderGroup = (title: string, items: typeof MODULES) => (
    <div>
      <div className="t800-nav-group-label">{title}</div>
      <ul className="t800-nav-list">
        {items.map((item) => {
          const isActive = activeModule === item.id;
          const count = badgeOverrides?.[item.id] ?? item.badgeCount;
          const badgeDesc = item.badgeLabel
            ? count !== undefined && count !== item.badgeCount
              ? `${count} remaining`
              : item.badgeLabel
            : undefined;

          return (
            <li key={item.id}>
              <button
                type="button"
                className={`t800-nav-item t800-sidebar-item ${isActive ? 'is-active glass-active-nav' : ''}`}
                data-active={isActive ? 'true' : undefined}
                aria-current={isActive ? 'page' : undefined}
                aria-label={
                  count && count > 0 && badgeDesc ? `${item.label}, ${badgeDesc}` : item.label
                }
                onClick={() => onSelectModule(item.id)}
              >
                <span className="t800-sidebar-item-left">
                  <span className="t800-sidebar-item-icon">
                    {isActive ? (
                      <GlassIllustration
                        src={GLASS_ASSETS.icons[item.id]}
                        size={20}
                        fallback={<ModuleIcon id={item.id} />}
                      />
                    ) : (
                      <ModuleIcon id={item.id} />
                    )}
                  </span>
                  <span>{item.label}</span>
                </span>
                {count !== undefined && count > 0 && (
                  <span className="t800-sidebar-badge" aria-hidden="true">
                    {count}
                  </span>
                )}
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );

  return (
    <aside className="t800-sidebar glass-sidebar" aria-label="T-800 workspace navigation">
      <div>
        <button
          type="button"
          className="t800-sidebar-brand"
          onClick={onGoHome}
          aria-label="T-800 — return to Home / Today view"
        >
          <span className="t800-brand-mark">
            <span className="t800-brand-seal" aria-hidden="true">
              T8
            </span>
            <span className="t800-brand-text">
              <span className="t800-brand-name">T-800</span>
              <span className="t800-brand-sub">Today / Home</span>
            </span>
          </span>
          <Home size={15} color="var(--t800-silver)" aria-hidden="true" />
        </button>

        <nav className="t800-sidebar-groups" aria-label="Modules">
          {renderGroup('Work', workModules)}
          {renderGroup('Manage', manageModules)}
        </nav>
      </div>

      <div className="t800-sidebar-footer">
        <div>
          <div className="t800-sidebar-user-name">{userContext.name}</div>
          <div style={{ fontSize: '12px', color: 'var(--t800-silver)' }}>{userContext.role}</div>
        </div>
        <div className="t800-sidebar-user-meta tabular-nums">{userContext.xp} XP</div>
      </div>
    </aside>
  );
}
