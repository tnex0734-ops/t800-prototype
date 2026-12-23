import { useState } from 'react';
import {
  GLASS_ASSETS,
  MODULES,
  MORE_MOBILE_MODULE_IDS,
  PRIMARY_MOBILE_MODULE_IDS,
} from '../../data/demoData';
import type { ModuleId } from '../../types/t800';
import { DesktopSidebar } from '../shell/DesktopSidebar';
import { MobileBottomNav } from '../shell/MobileBottomNav';
import { MoreSheet } from '../shell/MoreSheet';
import { GlassIllustration } from '../ui/GlassIllustration';
import './navigationDemo.css';

interface NavigationDemoScreenProps {
  replySent: boolean;
  postApproved: boolean;
  onGoHomeDeliverable: () => void;
  onGoInstagramDeliverable: () => void;
}

export function NavigationDemoScreen({
  replySent,
  postApproved,
  onGoHomeDeliverable,
  onGoInstagramDeliverable,
}: NavigationDemoScreenProps) {
  const [selectedModule, setSelectedModule] = useState<ModuleId | 'home'>('marketing');
  const [interactiveMoreOpen, setInteractiveMoreOpen] = useState(false);

  const badgeOverrides: Partial<Record<ModuleId, number>> = {
    chats: replySent ? 2 : 3,
    marketing: postApproved ? 1 : 2,
    orders: 1,
  };

  const activeInfo =
    selectedModule === 'home' ? null : MODULES.find((m) => m.id === selectedModule) ?? null;

  return (
    <main className="nav-demo-page" aria-label="Shared eight-module navigation demonstration">
      <div
        style={{
          display: 'flex',
          alignItems: 'flex-end',
          justifyContent: 'space-between',
          gap: '16px',
          flexWrap: 'wrap',
        }}
      >
        <div>
          <h1 style={{ fontSize: '26px', fontWeight: 700, color: 'var(--t800-ink)' }}>
            Shared Navigation System
          </h1>
          <p style={{ fontSize: '14px', color: 'var(--t800-ink-soft)', marginTop: '4px' }}>
            All eight modules across phone (bottom bar + More sheet) and desktop (persistent
            sidebar), reusing the exact shell components.
          </p>
        </div>

        <div
          aria-live="polite"
          style={{
            background: 'var(--t800-surface)',
            border: 'var(--t800-border)',
            borderRadius: 'var(--t800-radius-control)',
            padding: '10px 14px',
            fontSize: '13px',
            display: 'flex',
            alignItems: 'center',
            gap: '10px',
            flexWrap: 'wrap',
          }}
        >
          <span style={{ color: 'var(--t800-ink-soft)' }}>Active selection:</span>
          <strong style={{ color: 'var(--t800-ink)' }}>
            {selectedModule === 'home' ? 'Home / Today (via T-800 mark)' : activeInfo?.label}
          </strong>
          {activeInfo && (
            <span className="t800-badge t800-badge-neutral">
              {activeInfo.group === 'work' ? 'Work group' : 'Manage group'} ·{' '}
              {PRIMARY_MOBILE_MODULE_IDS.includes(activeInfo.id)
                ? 'Mobile bottom bar'
                : 'Mobile More sheet'}
            </span>
          )}
        </div>
      </div>

      <div className="nav-demo-grid">
        {/* 1. Phone Default State */}
        <section className="nav-demo-panel" aria-label="Phone default bottom navigation">
          <div>
            <h2 style={{ fontSize: '17px', fontWeight: 600 }}>1 · Phone default bar</h2>
            <p style={{ fontSize: '13px', color: 'var(--t800-ink-soft)', marginTop: '3px' }}>
              Four primary destinations plus More. Click any tab or tap More to test live.
            </p>
          </div>

          <div className="nav-demo-phone-crop">
            <div style={{ padding: '14px 16px' }}>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  marginBottom: '12px',
                }}
              >
                <button
                  type="button"
                  onClick={() => {
                    setSelectedModule('home');
                    setInteractiveMoreOpen(false);
                  }}
                  aria-label="T-800 Home"
                  style={{
                    minWidth: '44px',
                    height: '44px',
                    padding: '0 8px',
                    borderRadius: '10px',
                    background: 'var(--t800-ink)',
                    color: 'var(--t800-surface)',
                    fontFamily: 'var(--t800-font-display)',
                    fontWeight: 700,
                    fontSize: '12px',
                    letterSpacing: '0.02em',
                  }}
                >
                  T8
                </button>
                <span className="t800-badge t800-badge-neutral">Default state</span>
              </div>

              <div
                style={{
                  background: 'var(--t800-surface)',
                  border: 'var(--t800-border)',
                  borderRadius: 'var(--t800-radius-card)',
                  padding: '14px',
                  fontSize: '13px',
                  color: 'var(--t800-ink-soft)',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '6px',
                }}
              >
                <strong style={{ color: 'var(--t800-ink)', fontSize: '14px' }}>
                  Primary bar modules
                </strong>
                <span>Sell · Chats (3) · Orders (1) · Customers</span>
                <span>More opens the 4 Manage modules.</span>
              </div>
            </div>

            <MoreSheet
              open={interactiveMoreOpen}
              activeModule={selectedModule}
              onClose={() => setInteractiveMoreOpen(false)}
              onSelectModule={(id) => setSelectedModule(id)}
              badgeOverrides={badgeOverrides}
            />

            <MobileBottomNav
              activeModule={selectedModule}
              isMoreOpen={interactiveMoreOpen}
              onSelectModule={(id) => {
                setSelectedModule(id);
                setInteractiveMoreOpen(false);
              }}
              onToggleMore={() => setInteractiveMoreOpen((prev) => !prev)}
              badgeOverrides={badgeOverrides}
            />
          </div>
        </section>

        {/* 2. Phone More Expanded State */}
        <section className="nav-demo-panel" aria-label="Phone More bottom sheet expanded">
          <div>
            <h2 style={{ fontSize: '17px', fontWeight: 600 }}>2 · Phone More sheet expanded</h2>
            <p style={{ fontSize: '13px', color: 'var(--t800-ink-soft)', marginTop: '3px' }}>
              Shows Marketing (2), Reports, Team, and Setup inside the accessible bottom sheet.
            </p>
          </div>

          <div className="nav-demo-phone-crop">
            <div style={{ padding: '14px 16px' }}>
              <span className="t800-badge t800-badge-neutral">More sheet open</span>
            </div>

            <MoreSheet
              open
              staticDemo
              activeModule={selectedModule}
              onClose={() => setSelectedModule('home')}
              onSelectModule={(id) => setSelectedModule(id)}
              badgeOverrides={badgeOverrides}
            />

            <MobileBottomNav
              activeModule={selectedModule}
              isMoreOpen
              onSelectModule={(id) => setSelectedModule(id)}
              onToggleMore={() => {}}
              badgeOverrides={badgeOverrides}
            />
          </div>
        </section>

        {/* 3. Desktop Persistent Sidebar State */}
        <section className="nav-demo-panel" aria-label="Desktop persistent sidebar">
          <div>
            <h2 style={{ fontSize: '17px', fontWeight: 600 }}>3 · Desktop persistent sidebar</h2>
            <p style={{ fontSize: '13px', color: 'var(--t800-ink-soft)', marginTop: '3px' }}>
              232 px Carbon Ink rail grouped into Work and Manage. T-800 mark returns to Home.
            </p>
          </div>

          <div className="nav-demo-desktop-crop">
            <DesktopSidebar
              activeModule={selectedModule}
              onSelectModule={(id) => setSelectedModule(id)}
              onGoHome={() => setSelectedModule('home')}
              badgeOverrides={badgeOverrides}
            />
            <div
              style={{
                flex: 1,
                minWidth: 0,
                padding: '16px',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                gap: '12px',
              }}
            >
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <span className="t800-badge t800-badge-info" style={{ alignSelf: 'flex-start' }}>
                  Badge grounding
                </span>
                <div style={{ fontSize: '13px', color: 'var(--t800-ink)', lineHeight: 1.5 }}>
                  <div>
                    <strong className="tabular-nums">Chats ({badgeOverrides.chats}):</strong>{' '}
                    waiting chats
                  </div>
                  <div>
                    <strong className="tabular-nums">
                      Marketing ({badgeOverrides.marketing}):
                    </strong>{' '}
                    posts awaiting approval
                  </div>
                  <div>
                    <strong className="tabular-nums">Orders ({badgeOverrides.orders}):</strong>{' '}
                    advance due
                  </div>
                </div>
                <p style={{ fontSize: '12px', color: 'var(--t800-ink-soft)' }}>
                  No badges invented for Sell, Customers, Reports, Team, or Setup.
                </p>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <button
                  type="button"
                  className="t800-btn t800-btn-secondary"
                  style={{
                    width: '100%',
                    fontSize: '13px',
                    padding: '8px 12px',
                    whiteSpace: 'normal',
                  }}
                  onClick={onGoHomeDeliverable}
                >
                  Inspect Arun Home
                </button>
                <button
                  type="button"
                  className="t800-btn t800-btn-primary"
                  style={{
                    width: '100%',
                    fontSize: '13px',
                    padding: '8px 12px',
                    whiteSpace: 'normal',
                  }}
                  onClick={onGoInstagramDeliverable}
                >
                  Inspect Mohan Instagram
                </button>
              </div>
            </div>
          </div>
        </section>
      </div>

      {/* Explicit 8-module architecture matrix */}
      <section
        aria-label="Eight-module allocation matrix"
        style={{
          background: 'var(--t800-surface)',
          border: 'var(--t800-border)',
          borderRadius: 'var(--t800-radius-card)',
          padding: '18px 20px',
          display: 'flex',
          flexDirection: 'column',
          gap: '10px',
        }}
      >
        <h2 style={{ fontSize: '16px', fontWeight: 600 }}>Eight-module allocation check</h2>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
          {MODULES.map((m) => {
            const count = badgeOverrides[m.id];
            const isPrimary = PRIMARY_MOBILE_MODULE_IDS.includes(m.id);
            const isMore = MORE_MOBILE_MODULE_IDS.includes(m.id);
            return (
              <button
                key={m.id}
                type="button"
                onClick={() => setSelectedModule(m.id)}
                className="t800-badge"
                style={{
                  minHeight: '40px',
                  padding: '6px 12px',
                  background:
                    selectedModule === m.id ? 'var(--t800-cinnabar)' : 'var(--t800-canvas)',
                  color: selectedModule === m.id ? '#ffffff' : 'var(--t800-ink)',
                  border: 'var(--t800-border)',
                  fontSize: '13px',
                  gap: '7px',
                }}
              >
                <GlassIllustration src={GLASS_ASSETS.icons[m.id]} size={20} />
                <span>{m.label}</span>
                {count !== undefined && count > 0 && (
                  <span className="tabular-nums">({count})</span>
                )}
                <span style={{ opacity: 0.78, fontWeight: 400 }}>
                  · {isPrimary ? 'Bottom bar' : isMore ? 'More sheet' : ''}
                </span>
              </button>
            );
          })}
        </div>
      </section>
    </main>
  );
}
