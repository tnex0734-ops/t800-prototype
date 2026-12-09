import { useState } from 'react';
import { RefreshCw, CheckCircle2 } from 'lucide-react';
import { POST_APPROVALS, TEAM_MEMBERS } from '../../data/demoData';
import type { BrandWatchConfig, ModuleId } from '../../types/t800';
import { DesktopSidebar } from '../shell/DesktopSidebar';
import { ModulePlaceholderView } from '../shell/ModulePlaceholderView';
import { InstagramStats } from './InstagramStats';
import { PostApprovalCard } from './PostApprovalCard';
import { PostDetailsOverlay } from './PostDetailsOverlay';
import { PostReviewOverlay } from './PostReviewOverlay';
import { WatchedBrandOverlay } from './WatchedBrandOverlay';
import { WatchedBrands } from './WatchedBrands';
import './instagram.css';

interface MohanInstagramScreenProps {
  pendingChatsCount: number;
  replySent: boolean;
  postApproved: boolean;
  refreshCount: number;
  editedSchedule: string;
  reviewNote: string;
  brandConfigs: Record<string, BrandWatchConfig>;
  cleanViewport?: boolean;
  onApprovePost: () => void;
  onResetApproval: () => void;
  onUpdateNow: () => void;
  onSavePostEdit: (nextSchedule: string, nextNote: string) => void;
  onSaveBrandConfig: (handle: string, nextConfig: BrandWatchConfig) => void;
  onGoHomeDeliverable: () => void;
}

export function MohanInstagramScreen({
  pendingChatsCount,
  replySent,
  postApproved,
  refreshCount,
  editedSchedule,
  reviewNote,
  brandConfigs,
  cleanViewport = false,
  onApprovePost,
  onResetApproval,
  onUpdateNow,
  onSavePostEdit,
  onSaveBrandConfig,
  onGoHomeDeliverable,
}: MohanInstagramScreenProps) {
  const [activeModule, setActiveModule] = useState<ModuleId>('marketing');
  const [isDetailsOpen, setIsDetailsOpen] = useState(false);
  const [isEditOpen, setIsEditOpen] = useState(false);
  const [selectedBrand, setSelectedBrand] = useState<string | null>(null);

  const mohan = TEAM_MEMBERS.find((m) => m.id === 'mohan')!;
  const badgeOverrides: Partial<Record<ModuleId, number>> = {
    chats: pendingChatsCount,
    marketing: postApproved ? POST_APPROVALS.totalAwaiting - 1 : POST_APPROVALS.totalAwaiting,
    orders: 1,
  };

  const activeBrandConfig: BrandWatchConfig = selectedBrand
    ? brandConfigs[selectedBrand] ?? { focuses: [], notes: '' }
    : { focuses: [], notes: '' };

  return (
    <div className="ig-shell" style={cleanViewport ? { minHeight: '100vh' } : undefined}>
      <DesktopSidebar
        activeModule={activeModule}
        onSelectModule={setActiveModule}
        onGoHome={onGoHomeDeliverable}
        badgeOverrides={badgeOverrides}
        userContext={{ name: mohan.name, role: mohan.role, xp: mohan.xp }}
      />

      <main
        className={activeModule === 'marketing' ? 'ig-main' : undefined}
        style={
          activeModule === 'marketing'
            ? undefined
            : { flex: 1, minWidth: 0, display: 'flex', flexDirection: 'column' }
        }
      >
        {activeModule === 'marketing' ? (
          <>
            {/* Page Header */}
            <header className="ig-page-header">
              <div>
                <h1 style={{ fontSize: '26px', fontWeight: 700, color: 'var(--t800-ink)' }}>
                  Marketing → Instagram
                </h1>
                <p style={{ fontSize: '14px', color: 'var(--t800-ink-soft)', marginTop: '4px' }}>
                  Account summary, watched brands, and upcoming posts awaiting approval.
                </p>
              </div>

              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '12px',
                  flexWrap: 'wrap',
                }}
              >
                {refreshCount > 0 && (
                  <span
                    role="status"
                    aria-live="polite"
                    className="t800-badge t800-badge-info t800-enter-state"
                    style={{ padding: '7px 12px', fontSize: '13px' }}
                  >
                    <CheckCircle2 size={14} aria-hidden="true" />
                    <span>Refresh requested · Demo data unchanged</span>
                  </span>
                )}
                <button
                  type="button"
                  className="t800-btn t800-btn-primary"
                  onClick={onUpdateNow}
                >
                  <RefreshCw size={16} aria-hidden="true" />
                  <span>Update now</span>
                </button>
              </div>
            </header>

            {/* 3 Instagram Metrics */}
            <InstagramStats />

            {/* Two-column workspace */}
            <div className="ig-workspace-grid">
              <PostApprovalCard
                postApproved={postApproved}
                editedSchedule={editedSchedule}
                reviewNote={reviewNote}
                onOpenDetails={() => setIsDetailsOpen(true)}
                onEdit={() => setIsEditOpen(true)}
                onApprove={onApprovePost}
                onResetApproval={onResetApproval}
              />

              <WatchedBrands
                brandConfigs={brandConfigs}
                onSelectBrand={(handle) => setSelectedBrand(handle)}
              />
            </div>

            <PostDetailsOverlay
              open={isDetailsOpen}
              postApproved={postApproved}
              scheduleLabel={editedSchedule}
              reviewNote={reviewNote}
              onClose={() => setIsDetailsOpen(false)}
              onOpenEdit={() => setIsEditOpen(true)}
              onApprove={onApprovePost}
              onResetApproval={onResetApproval}
            />

            <PostReviewOverlay
              open={isEditOpen}
              scheduleValue={editedSchedule}
              noteValue={reviewNote}
              onClose={() => setIsEditOpen(false)}
              onSave={onSavePostEdit}
            />

            <WatchedBrandOverlay
              handle={selectedBrand}
              config={activeBrandConfig}
              onClose={() => setSelectedBrand(null)}
              onSave={onSaveBrandConfig}
            />
          </>
        ) : (
          <ModulePlaceholderView
            moduleId={activeModule}
            replySent={replySent}
            postApproved={postApproved}
            onBackHome={onGoHomeDeliverable}
            onOpenInstagramDeliverable={() => setActiveModule('marketing')}
          />
        )}
      </main>
    </div>
  );
}
