import { useEffect, useRef } from 'react';
import { Trophy, X } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ASSETS, GLASS_ASSETS, TEAM_MEMBERS, TEAM_MISSION } from '../../data/demoData';
import { GlassIllustration } from '../ui/GlassIllustration';

interface TeamLeaderboardSheetProps {
  open: boolean;
  onClose: () => void;
  currentUserId?: 'arun' | 'mohan' | 'nehha';
}

export function TeamLeaderboardSheet({
  open,
  onClose,
  currentUserId = 'arun',
}: TeamLeaderboardSheetProps) {
  const prefersReducedMotion = useReducedMotion();
  const dialogRef = useRef<HTMLDivElement | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);
  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;

  const sorted = [...TEAM_MEMBERS].sort((a, b) => b.xp - a.xp);
  let lastXp: number | null = null;
  let lastRank = 0;
  const ranked = sorted.map((member, index) => {
    const rank = lastXp === member.xp ? lastRank : index + 1;
    lastXp = member.xp;
    lastRank = rank;
    const isTied = sorted.filter((m) => m.xp === member.xp).length > 1;
    return { ...member, rank, isTied };
  });

  useEffect(() => {
    if (open) {
      previousFocusRef.current = document.activeElement as HTMLElement | null;
      const t = window.setTimeout(() => closeButtonRef.current?.focus(), 20);
      const onKeyDown = (e: KeyboardEvent) => {
        if (e.key === 'Escape') {
          e.preventDefault();
          onCloseRef.current();
          return;
        }
        if (e.key === 'Tab' && dialogRef.current) {
          const focusables = Array.from(
            dialogRef.current.querySelectorAll<HTMLElement>(
              'button:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])'
            )
          ).filter((el) => el.offsetParent !== null);
          if (focusables.length === 0) return;
          const first = focusables[0];
          const last = focusables[focusables.length - 1];
          if (e.shiftKey && document.activeElement === first) {
            e.preventDefault();
            last.focus();
          } else if (!e.shiftKey && document.activeElement === last) {
            e.preventDefault();
            first.focus();
          }
        }
      };
      window.addEventListener('keydown', onKeyDown);
      return () => {
        window.clearTimeout(t);
        window.removeEventListener('keydown', onKeyDown);
      };
    } else if (previousFocusRef.current) {
      if (previousFocusRef.current.isConnected) {
        previousFocusRef.current.focus();
      }
      previousFocusRef.current = null;
    }
  }, [open]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: prefersReducedMotion ? 0 : 0.18 }}
          style={{
            position: 'absolute',
            inset: 0,
            zIndex: 40,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'flex-end',
          }}
        >
          <button
            type="button"
            tabIndex={-1}
            aria-label="Close Team leaderboard"
            onClick={onClose}
            style={{
              position: 'absolute',
              inset: 0,
              background: 'rgba(39, 37, 34, 0.44)',
              border: 'none',
            }}
          />
          <motion.div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="t800-leaderboard-title"
            initial={prefersReducedMotion ? false : { y: 32, opacity: 0.92 }}
            animate={{ y: 0, opacity: 1 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { y: 24, opacity: 0 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.24, ease: [0.22, 1, 0.36, 1] }}
            style={{
              position: 'relative',
              zIndex: 1,
              overflow: 'hidden',
              background: 'var(--t800-surface)',
              borderTopLeftRadius: 'var(--t800-radius-lg)',
              borderTopRightRadius: 'var(--t800-radius-lg)',
              borderTop: 'var(--t800-border-strong)',
              boxShadow: 'var(--t800-shadow-overlay)',
              padding: '10px 16px 20px',
              display: 'flex',
              flexDirection: 'column',
              gap: '12px',
            }}
          >
            <img
              src={ASSETS.patternRadialRosette}
              alt=""
              aria-hidden="true"
              style={{
                position: 'absolute',
                top: '-38px',
                right: '-38px',
                width: '150px',
                height: '150px',
                objectFit: 'cover',
                opacity: 0.045,
                pointerEvents: 'none',
                zIndex: 0,
              }}
            />
            <div
              aria-hidden="true"
              style={{
                width: '36px',
                height: '4px',
                borderRadius: '999px',
                background: 'var(--t800-stone)',
                margin: '0 auto',
              }}
            />

            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Trophy size={18} color="var(--t800-cinnabar)" aria-hidden="true" />
                <h2
                  id="t800-leaderboard-title"
                  style={{ fontSize: '18px', fontWeight: 700, color: 'var(--t800-ink)' }}
                >
                  Team leaderboard
                </h2>
              </div>
              <button
                ref={closeButtonRef}
                type="button"
                onClick={onClose}
                aria-label="Close Team leaderboard"
                style={{
                  width: '44px',
                  height: '44px',
                  borderRadius: 'var(--t800-radius-control)',
                  display: 'grid',
                  placeItems: 'center',
                  color: 'var(--t800-ink-soft)',
                }}
              >
                <X size={20} aria-hidden="true" />
              </button>
            </div>

            {/* Unboxed shared mission header */}
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
                paddingBottom: '10px',
                borderBottom: '1px solid rgba(39, 37, 34, 0.1)',
              }}
            >
              <GlassIllustration
                src={GLASS_ASSETS.icons.rewardGift}
                size={42}
                fallback={
                  <img
                    src={ASSETS.teamRewardGift}
                    alt=""
                    width={34}
                    height={34}
                    style={{ width: '34px', height: '34px', objectFit: 'contain', flexShrink: 0 }}
                  />
                }
              />
              <div>
                <div style={{ fontSize: '15px', fontWeight: 700, color: 'var(--t800-ink)' }}>
                  <span className="tabular-nums">{TEAM_MISSION.rewardDisplay}</span> team reward
                </div>
                <div style={{ fontSize: '14px', color: 'var(--t800-ink-soft)' }}>
                  {TEAM_MISSION.conditionDisplay}
                </div>
              </div>
            </div>

            {/* Clean hairline ranked list with Team XP comparison bar */}
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                fontSize: '12px',
                fontWeight: 600,
                color: 'var(--t800-ink-soft)',
              }}
            >
              <span>Team XP</span>
              <span>Common scale (0–650 XP)</span>
            </div>

            <ol
              style={{
                listStyle: 'none',
                margin: 0,
                padding: 0,
                display: 'flex',
                flexDirection: 'column',
              }}
            >
              {ranked.map((member, idx) => {
                const isCurrent = member.id === currentUserId;
                const xpPct = Math.min(100, Math.round((member.xp / 650) * 100));
                return (
                  <li
                    key={member.id}
                    style={{
                      minHeight: '62px',
                      padding: isCurrent ? '10px 12px' : '10px 4px',
                      borderRadius: isCurrent ? 'var(--t800-radius-control)' : 0,
                      background: isCurrent ? 'var(--t800-cinnabar-tint)' : 'transparent',
                      borderBottom:
                        idx < ranked.length - 1 && !isCurrent
                          ? '1px solid rgba(39, 37, 34, 0.08)'
                          : 'none',
                      display: 'flex',
                      flexDirection: 'column',
                      gap: '7px',
                    }}
                  >
                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        gap: '10px',
                      }}
                    >
                      <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                        <span
                          className="tabular-nums"
                          style={{
                            minWidth: '24px',
                            fontFamily: 'var(--t800-font-ui)',
                            fontSize: '15px',
                            fontWeight: 700,
                            color: member.rank === 1 ? 'var(--t800-cinnabar)' : 'var(--t800-ink-soft)',
                          }}
                        >
                          #{member.rank}
                        </span>
                        <div>
                          <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                            <span
                              style={{
                                fontSize: '15px',
                                fontWeight: isCurrent ? 700 : 600,
                                color: 'var(--t800-ink)',
                              }}
                            >
                              {member.name}
                            </span>
                            {isCurrent && (
                              <span
                                style={{
                                  fontSize: '13px',
                                  fontWeight: 600,
                                  color: 'var(--t800-cinnabar)',
                                }}
                              >
                                You
                              </span>
                            )}
                          </div>
                          <div style={{ fontSize: '13px', color: 'var(--t800-ink-soft)' }}>
                            {member.isTied ? `Tied rank ${member.rank}` : `Rank ${member.rank}`}
                          </div>
                        </div>
                      </div>

                      <div
                        className="tabular-nums"
                        style={{
                          fontFamily: 'var(--t800-font-ui)',
                          fontSize: '16px',
                          fontWeight: 700,
                          color: isCurrent ? 'var(--t800-cinnabar)' : 'var(--t800-ink)',
                        }}
                      >
                        {member.xp} XP
                      </div>
                    </div>

                    {/* Minimal Team XP comparison bar */}
                    <div
                      aria-hidden="true"
                      style={{
                        height: '6px',
                        borderRadius: '999px',
                        background: 'rgba(39, 37, 34, 0.1)',
                        overflow: 'hidden',
                        marginLeft: '36px',
                      }}
                    >
                      <motion.div
                        initial={prefersReducedMotion ? false : { scaleX: 0 }}
                        animate={{ scaleX: 1 }}
                        transition={{
                          duration: prefersReducedMotion ? 0 : 0.28,
                          ease: [0.22, 1, 0.36, 1],
                        }}
                        style={{
                          width: `${xpPct}%`,
                          height: '100%',
                          transformOrigin: 'left center',
                          borderRadius: '999px',
                          background: isCurrent
                            ? 'var(--t800-cinnabar)'
                            : member.rank === 1
                              ? 'var(--t800-brass)'
                              : 'var(--t800-ink-soft)',
                        }}
                      />
                    </div>
                  </li>
                );
              })}
            </ol>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
