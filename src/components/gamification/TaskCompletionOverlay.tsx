import { useEffect } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { ASSETS } from '../../data/demoData';

interface TaskCompletionOverlayProps {
  open: boolean;
  xpCollected: boolean;
  onContinueHome: () => void;
}

/**
 * Upfront completion confirmation overlay shown briefly after a successful
 * local demo send before returning to Arun's Home. Never invents XP amounts.
 */
export function TaskCompletionOverlay({
  open,
  xpCollected,
  onContinueHome,
}: TaskCompletionOverlayProps) {
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (!open) return;
    const delayMs = prefersReducedMotion ? 900 : 1450;
    const timer = window.setTimeout(onContinueHome, delayMs);
    return () => window.clearTimeout(timer);
  }, [open, prefersReducedMotion, onContinueHome]);

  if (!open) return null;

  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-label="Task completed confirmation"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: prefersReducedMotion ? 0 : 0.2 }}
      style={{
        position: 'absolute',
        inset: 0,
        zIndex: 35,
        background: 'rgba(39, 37, 34, 0.56)',
        display: 'grid',
        placeItems: 'center',
        padding: '20px',
      }}
    >
      <motion.div
        initial={prefersReducedMotion ? false : { scale: 0.88, opacity: 0, y: 12 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        transition={{ duration: prefersReducedMotion ? 0 : 0.28, ease: [0.22, 1, 0.36, 1] }}
        style={{
          position: 'relative',
          overflow: 'hidden',
          isolation: 'isolate',
          width: '100%',
          maxWidth: '310px',
          background: 'var(--t800-surface)',
          border: '1px solid var(--t800-task-reward-border)',
          borderRadius: '24px',
          padding: '24px 20px 20px',
          boxShadow: 'var(--t800-shadow-overlay)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          textAlign: 'center',
          gap: '12px',
        }}
      >
        {/* Single quiet radial-rosette watermark for milestone surface */}
        <img
          src={ASSETS.patternRadialRosette}
          alt=""
          aria-hidden="true"
          style={{
            position: 'absolute',
            right: '-36px',
            bottom: '-36px',
            width: '160px',
            height: '160px',
            objectFit: 'cover',
            opacity: 0.06,
            pointerEvents: 'none',
            zIndex: 0,
          }}
        />

        {/* Animated checkmark circle + subtle opening gift accent */}
        <div
          style={{
            position: 'relative',
            zIndex: 1,
            width: '76px',
            height: '76px',
            display: 'grid',
            placeItems: 'center',
          }}
        >
          <motion.svg
            width="72"
            height="72"
            viewBox="0 0 72 72"
            fill="none"
            aria-hidden="true"
            initial={prefersReducedMotion ? false : { scale: 0.65 }}
            animate={{ scale: 1 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.32, ease: [0.22, 1, 0.36, 1] }}
          >
            <circle cx="36" cy="36" r="34" fill="#E3EEE5" stroke="#26734A" strokeWidth="2.5" />
            <motion.path
              d="M22 37.5L31.5 47L50 26.5"
              stroke="#26734A"
              strokeWidth="4.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              initial={prefersReducedMotion ? false : { pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: prefersReducedMotion ? 0 : 0.34, delay: prefersReducedMotion ? 0 : 0.1 }}
            />
          </motion.svg>

          <motion.img
            src={ASSETS.taskRewardGift}
            alt=""
            aria-hidden="true"
            width={30}
            height={30}
            initial={prefersReducedMotion ? false : { scale: 0, rotate: -14 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.28, delay: prefersReducedMotion ? 0 : 0.22 }}
            style={{
              position: 'absolute',
              right: '-4px',
              bottom: '-2px',
              width: '30px',
              height: '30px',
              objectFit: 'contain',
            }}
          />
        </div>

        <div style={{ position: 'relative', zIndex: 1 }}>
          <h2
            style={{
              fontFamily: 'var(--t800-font-display)',
              fontSize: '22px',
              fontWeight: 700,
              color: 'var(--t800-ink)',
              lineHeight: 1.2,
            }}
          >
            Task completed
          </h2>
          <p style={{ fontSize: '13px', color: 'var(--t800-ink-soft)', marginTop: '4px' }}>
            Saved locally · returning to Home…
          </p>
        </div>

        {xpCollected && (
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.22, delay: prefersReducedMotion ? 0 : 0.25 }}
            style={{
              position: 'relative',
              zIndex: 1,
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px',
              padding: '6px 14px',
              borderRadius: '999px',
              background: 'var(--t800-brass-soft)',
              border: '1px solid rgba(182, 138, 75, 0.4)',
              fontSize: '13px',
              fontWeight: 700,
              color: 'var(--t800-ink)',
            }}
          >
            <img
              src={ASSETS.xpStarToken}
              alt=""
              aria-hidden="true"
              width={16}
              height={16}
              style={{ width: '16px', height: '16px' }}
            />
            <span>Star collected at top</span>
          </motion.div>
        )}

        <button
          type="button"
          className="t800-btn t800-btn-primary"
          style={{ position: 'relative', zIndex: 1, width: '100%', minHeight: '46px', marginTop: '2px' }}
          onClick={onContinueHome}
        >
          <span>Back to Home now</span>
        </button>
      </motion.div>
    </motion.div>
  );
}
