import { useEffect, useState } from 'react';
import { POST_APPROVALS } from './data/demoData';
import type { BrandWatchConfig, DeliverableView } from './types/t800';
import { PrototypeSwitcher } from './components/shell/PrototypeSwitcher';
import { ArunHomeScreen } from './components/home/ArunHomeScreen';
import { MohanInstagramScreen } from './components/instagram/MohanInstagramScreen';
import { NavigationDemoScreen } from './components/navigation/NavigationDemoScreen';
import { TrendIndicatorFixture } from './components/ui/TrendIndicatorFixture';

function getInitialViewFromUrl(): DeliverableView {
  const params = new URLSearchParams(window.location.search);
  const viewParam = params.get('view');
  if (viewParam === 'home' || viewParam === 'instagram' || viewParam === 'navigation') {
    return viewParam;
  }
  const hash = window.location.hash.replace('#', '');
  if (hash === 'home' || hash === 'instagram' || hash === 'navigation') {
    return hash;
  }
  return 'home';
}

function isCleanCaptureMode(): boolean {
  const params = new URLSearchParams(window.location.search);
  return params.get('clean') === '1';
}

export function App() {
  if (import.meta.env.DEV && new URLSearchParams(window.location.search).get('fixture') === 'trend-indicator') {
    return <TrendIndicatorFixture />;
  }

  const [activeView, setActiveView] = useState<DeliverableView>(getInitialViewFromUrl);
  const cleanViewport = isCleanCaptureMode();

  // Single source of truth for all workspace & module counts (no backend)
  const [sentReplies, setSentReplies] = useState<string[]>([]);
  const [priyaDeferred, setPriyaDeferred] = useState(false);
  const [xpRewardEvent, setXpRewardEvent] = useState<{ id: number } | null>(null);
  const [priyaXpCollected, setPriyaXpCollected] = useState(false);

  const replySent = sentReplies.length > 0;

  const [postApproved, setPostApproved] = useState(false);
  const [refreshCount, setRefreshCount] = useState(0);
  const [editedSchedule, setEditedSchedule] = useState(POST_APPROVALS.featuredPost.scheduleLabel);
  const [reviewNote, setReviewNote] = useState('');
  const [brandConfigs, setBrandConfigs] = useState<Record<string, BrandWatchConfig>>({});

  const pendingChatCount = replySent ? 2 : 3;
  const pendingApprovalCount = postApproved ? 1 : 2;
  const pendingFollowUpCount = 7;
  const arunActionableCount = pendingChatCount + pendingFollowUpCount;
  const workspaceWaitingTotal =
    pendingChatCount + pendingApprovalCount + pendingFollowUpCount;

  useEffect(() => {
    const url = new URL(window.location.href);
    url.searchParams.set('view', activeView);
    window.history.replaceState({}, '', url);
  }, [activeView]);

  const hasDemoChanges =
    replySent ||
    priyaDeferred ||
    postApproved ||
    refreshCount > 0 ||
    editedSchedule !== POST_APPROVALS.featuredPost.scheduleLabel ||
    reviewNote !== '' ||
    Object.keys(brandConfigs).length > 0;

  const handleResetDemo = () => {
    setSentReplies([]);
    setPriyaDeferred(false);
    setXpRewardEvent(null);
    setPriyaXpCollected(false);
    setPostApproved(false);
    setRefreshCount(0);
    setEditedSchedule(POST_APPROVALS.featuredPost.scheduleLabel);
    setReviewNote('');
    setBrandConfigs({});
  };

  return (
    <div className="proto-root">
      {!cleanViewport && (
        <PrototypeSwitcher
          activeView={activeView}
          onSelectView={setActiveView}
          hasDemoChanges={hasDemoChanges}
          onResetDemo={handleResetDemo}
        />
      )}

      {activeView === 'home' && (
        <ArunHomeScreen
          pendingChatCount={pendingChatCount}
          pendingApprovalCount={pendingApprovalCount}
          pendingFollowUpCount={pendingFollowUpCount}
          arunActionableCount={arunActionableCount}
          workspaceWaitingTotal={workspaceWaitingTotal}
          replySent={replySent}
          sentReplies={sentReplies}
          priyaDeferred={priyaDeferred}
          xpCollected={priyaXpCollected}
          xpRewardEvent={xpRewardEvent}
          postApproved={postApproved}
          editedSchedule={editedSchedule}
          cleanViewport={cleanViewport}
          onSendPriyaReply={(text) => {
            if (!priyaXpCollected && sentReplies.length === 0) {
              setPriyaXpCollected(true);
              setXpRewardEvent({ id: Date.now() });
            }
            setSentReplies((prev) => [...prev, text]);
            setPriyaDeferred(false);
          }}
          onDeferPriya={() => setPriyaDeferred(true)}
          onRestorePriyaFromLater={() => setPriyaDeferred(false)}
          onUndoSent={() => {
            setSentReplies((prev) => {
              const next = prev.slice(0, -1);
              if (next.length === 0) {
                setPriyaXpCollected(false);
                setXpRewardEvent(null);
              }
              return next;
            });
          }}
          onApprovePost={() => setPostApproved(true)}
          onResetApproval={() => setPostApproved(false)}
          onOpenDesktopInstagram={() => setActiveView('instagram')}
        />
      )}

      {activeView === 'instagram' && (
        <MohanInstagramScreen
          pendingChatsCount={pendingChatCount}
          replySent={replySent}
          postApproved={postApproved}
          refreshCount={refreshCount}
          editedSchedule={editedSchedule}
          reviewNote={reviewNote}
          brandConfigs={brandConfigs}
          cleanViewport={cleanViewport}
          onApprovePost={() => setPostApproved(true)}
          onResetApproval={() => setPostApproved(false)}
          onUpdateNow={() => setRefreshCount((c) => c + 1)}
          onSavePostEdit={(nextSchedule, nextNote) => {
            setEditedSchedule(nextSchedule);
            setReviewNote(nextNote);
          }}
          onSaveBrandConfig={(handle, nextConfig) =>
            setBrandConfigs((prev) => ({ ...prev, [handle]: nextConfig }))
          }
          onGoHomeDeliverable={() => setActiveView('home')}
        />
      )}

      {activeView === 'navigation' && (
        <NavigationDemoScreen
          replySent={replySent}
          postApproved={postApproved}
          onGoHomeDeliverable={() => setActiveView('home')}
          onGoInstagramDeliverable={() => setActiveView('instagram')}
        />
      )}
    </div>
  );
}

export default App;
