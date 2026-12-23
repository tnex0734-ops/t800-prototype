import { useEffect, useRef, useState } from 'react';
import { CheckCircle2, RefreshCw } from 'lucide-react';
import { POST_APPROVALS, TEAM_MEMBERS } from '../../data/demoData';
import type {
  BrandWatchConfig,
  ModuleId,
  ReviewChecklistState,
  WatchedBrandItem,
} from '../../types/t800';
import { DesktopSidebar } from '../shell/DesktopSidebar';
import { ModulePlaceholderView } from '../shell/ModulePlaceholderView';
import {
  ALL_ANALYTICS_METRICS,
  type AnalyticsMetricKey,
  type BrandFocusFilter,
  toggleMetricSelection,
} from './instagramHelpers';
import { CustomizeMetricsMenu } from './CustomizeMetricsMenu';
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
  const [activePhotoIndex, setActivePhotoIndex] = useState(0);
  const [isDetailsOpen, setIsDetailsOpen] = useState(false);
  const [isEditOpen, setIsEditOpen] = useState(false);
  const [selectedBrand, setSelectedBrand] = useState<WatchedBrandItem | null>(null);
  const [isUpdating, setIsUpdating] = useState(false);
  const [isApproving, setIsApproving] = useState(false);
  const [demoCaption, setDemoCaption] = useState('');
  const [approvalNotice, setApprovalNotice] = useState<string | null>(null);
  const [brandNotice, setBrandNotice] = useState<string | null>(null);
  const [reviewChecklist, setReviewChecklist] = useState<ReviewChecklistState>({
    photos: false,
    caption: false,
    hashtags: false,
    schedule: false,
  });

  const [visibleMetrics, setVisibleMetrics] = useState<AnalyticsMetricKey[]>([
    ...ALL_ANALYTICS_METRICS,
  ]);
  const [brandFocusFilter, setBrandFocusFilter] = useState<BrandFocusFilter>('all');
  const [brandSearchQuery, setBrandSearchQuery] = useState('');

  const updateTimerRef = useRef<number | null>(null);
  const approveTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (updateTimerRef.current !== null) {
        window.clearTimeout(updateTimerRef.current);
      }
      if (approveTimerRef.current !== null) {
        window.clearTimeout(approveTimerRef.current);
      }
    };
  }, []);

  const mohan = TEAM_MEMBERS.find((m) => m.id === 'mohan')!;
  const badgeOverrides: Partial<Record<ModuleId, number>> = {
    chats: pendingChatsCount,
    marketing: postApproved ? POST_APPROVALS.totalAwaiting - 1 : POST_APPROVALS.totalAwaiting,
    orders: 1,
  };

  const activeBrandConfig: BrandWatchConfig = selectedBrand
    ? brandConfigs[selectedBrand.handle] ?? { focuses: [], notes: '' }
    : { focuses: [], notes: '' };

  const handleUpdateClick = () => {
    if (isUpdating) return;
    setIsUpdating(true);
    updateTimerRef.current = window.setTimeout(() => {
      setIsUpdating(false);
      onUpdateNow();
      updateTimerRef.current = null;
    }, 220);
  };

  const handleApproveClick = () => {
    if (postApproved || isApproving) return;
    setIsApproving(true);
    approveTimerRef.current = window.setTimeout(() => {
      setIsApproving(false);
      onApprovePost();
      setApprovalNotice(`${POST_APPROVALS.featuredPost.productName} approved (local demo)`);
      approveTimerRef.current = null;
    }, 180);
  };

  const handleResetApprovalClick = () => {
    onResetApproval();
    setApprovalNotice('Approval undone — returned to pending queue');
  };

  const handleBrandSave = (
    handle: string,
    nextConfig: BrandWatchConfig,
    cleared = false
  ) => {
    onSaveBrandConfig(handle, nextConfig);
    setBrandNotice(
      cleared
        ? `Watch focus cleared for ${handle}`
        : `Watch focus saved for ${handle}`
    );
  };

  const handleToggleChecklist = (key: keyof ReviewChecklistState) => {
    setReviewChecklist((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <div className={`ig-shell ${cleanViewport ? 'ig-shell--clean' : ''}`}>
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
              <h1 className="ig-page-title">Marketing</h1>

              <div className="ig-header-actions">
                <div role="status" aria-live="polite" className="ig-update-status">
                  {isUpdating ? (
                    <span className="t800-badge t800-badge-info" style={{ padding: '7px 12px' }}>
                      Updating…
                    </span>
                  ) : refreshCount > 0 ? (
                    <span
                      className="t800-badge t800-badge-info t800-enter-state"
                      style={{ padding: '7px 12px' }}
                    >
                      <CheckCircle2 size={14} aria-hidden="true" />
                      <span>Sample overview refreshed</span>
                    </span>
                  ) : null}
                </div>

                <CustomizeMetricsMenu
                  visibleMetrics={visibleMetrics}
                  onToggleMetric={(key) =>
                    setVisibleMetrics((prev) => toggleMetricSelection(prev, key))
                  }
                  onSelectAllMetrics={() => setVisibleMetrics([...ALL_ANALYTICS_METRICS])}
                  align="right"
                />

                <button
                  type="button"
                  className="t800-btn t800-btn-primary"
                  onClick={handleUpdateClick}
                  disabled={isUpdating}
                >
                  <RefreshCw
                    size={16}
                    aria-hidden="true"
                    className={isUpdating ? 'ig-spin' : undefined}
                  />
                  <span>{isUpdating ? 'Updating…' : 'Update now'}</span>
                </button>
              </div>
            </header>

            {/* Adaptive KPI strip with preserved trend indicators & drill-down overlays */}
            <InstagramStats
              hideToolbar
              visibleMetrics={visibleMetrics}
              onToggleMetric={(key) =>
                setVisibleMetrics((prev) => toggleMetricSelection(prev, key))
              }
              onSelectAllMetrics={() => setVisibleMetrics([...ALL_ANALYTICS_METRICS])}
              trends={{
                followers: {
                  direction: 'up',
                  value: '+24',
                  currentValue: 1240,
                  previousValue: 1216,
                  comparisonPeriod: 'increase',
                  sourceLabel: 'increase',
                  accessibleLabel: '+24 increase',
                },
                posts: {
                  direction: 'up',
                  value: '+2',
                  currentValue: 50,
                  previousValue: 48,
                  comparisonPeriod: 'increase',
                  sourceLabel: 'increase',
                  accessibleLabel: '+2 increase',
                },
                engagement: {
                  direction: 'down',
                  value: '-1',
                  currentValue: 4.1,
                  previousValue: 5.1,
                  comparisonPeriod: 'decrease',
                  sourceLabel: 'decrease',
                  accessibleLabel: '-1 decrease',
                },
              }}
            />

            {/* Two-column workspace: 3-zone Post approvals + Searchable Watched brands */}
            <div className="ig-workspace-grid">
              <PostApprovalCard
                activePhotoIndex={activePhotoIndex}
                onSelectPhoto={setActivePhotoIndex}
                postApproved={postApproved}
                isApproving={isApproving}
                approvalNotice={approvalNotice}
                editedSchedule={editedSchedule}
                demoCaption={demoCaption}
                reviewNote={reviewNote}
                onOpenDetails={() => setIsDetailsOpen(true)}
                onEdit={() => setIsEditOpen(true)}
                onApprove={handleApproveClick}
                onResetApproval={handleResetApprovalClick}
              />

              <WatchedBrands
                brandConfigs={brandConfigs}
                focusFilter={brandFocusFilter}
                searchQuery={brandSearchQuery}
                brandNotice={brandNotice}
                onChangeFocusFilter={setBrandFocusFilter}
                onChangeQuery={setBrandSearchQuery}
                onResetFilters={() => {
                  setBrandFocusFilter('all');
                  setBrandSearchQuery('');
                }}
                onSelectBrand={setSelectedBrand}
              />
            </div>

            <PostDetailsOverlay
              open={isDetailsOpen}
              activePhotoIndex={activePhotoIndex}
              onSelectPhoto={setActivePhotoIndex}
              postApproved={postApproved}
              isApproving={isApproving}
              scheduleLabel={editedSchedule}
              demoCaption={demoCaption}
              reviewNote={reviewNote}
              checklist={reviewChecklist}
              onToggleChecklist={handleToggleChecklist}
              onClose={() => setIsDetailsOpen(false)}
              onOpenEdit={() => setIsEditOpen(true)}
              onApprove={handleApproveClick}
              onResetApproval={handleResetApprovalClick}
            />

            <PostReviewOverlay
              open={isEditOpen}
              scheduleValue={editedSchedule}
              captionValue={demoCaption}
              noteValue={reviewNote}
              onClose={() => setIsEditOpen(false)}
              onSave={(nextSchedule, nextCaption, nextNote) => {
                setDemoCaption(nextCaption);
                onSavePostEdit(nextSchedule, nextNote);
              }}
            />

            <WatchedBrandOverlay
              brand={selectedBrand}
              config={activeBrandConfig}
              onClose={() => setSelectedBrand(null)}
              onSave={handleBrandSave}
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
