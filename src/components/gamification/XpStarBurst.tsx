import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ASSETS } from '../../data/demoData';

export interface XpFlourishEvent {
  id: number;
}

interface XpStarBurstProps {
  /** Prominent star-to-XP pill collection flight (curves from lower workspace to top XP pill) + ring pulse. */
  event: XpFlourishEvent | null;
}

export function XpStarBurst({ event }: XpStarBurstProps) {
  const prefersReducedMotion = useReducedMotion();
  const [activeId, setActiveId] = useState<number | null>(null);

  useEffect(() => {
    if (!event) return;
    setActiveId(event.id);
    const timer = window.setTimeout(() => setActiveId(null), prefersReducedMotion ? 1600 : 2400);
    return () => window.clearTimeout(timer);
  }, [event, prefersReducedMotion]);

  return (
    <AnimatePresence>
      {activeId !== null && (
        <span
          key={activeId}
          aria-hidden="true"
          style={{
            position: 'absolute',
            inset: 0,
            pointerEvents: 'none',
            zIndex: 25,
          }}
        >
          {/* Prominent brass ring pulse when the star is collected at the top XP pill */}
          <motion.span
            initial={prefersReducedMotion ? { opacity: 0.95 } : { opacity: 0, scale: 0.88 }}
            animate={
              prefersReducedMotion
                ? { opacity: [0.95, 0] }
                : { opacity: [0, 1, 0], scale: [0.88, 1.32, 1.48] }
            }
            transition={{
              duration: prefersReducedMotion ? 0.2 : 0.6,
              delay: prefersReducedMotion ? 0 : 0.48,
              ease: [0.22, 1, 0.36, 1],
            }}
            style={{
              position: 'absolute',
              inset: '-6px',
              borderRadius: '999px',
              border: '2.5px solid var(--t800-brass)',
            }}
          />

          {/* Large visible brass star token flying up into the top XP pill */}
          {!prefersReducedMotion && (
            <motion.img
              src={ASSETS.xpStarToken}
              alt=""
              width={32}
              height={32}
              initial={{ opacity: 0, x: -130, y: 270, scale: 0.7 }}
              animate={{
                opacity: [0, 1, 1, 1, 0],
                x: [-130, -82, -26, 6, 10],
                y: [270, 155, 58, 8, 6],
                scale: [0.7, 1.25, 1.1, 0.85, 0.45],
              }}
              transition={{
                duration: 0.68,
                ease: [0.22, 1, 0.36, 1],
              }}
              style={{
                position: 'absolute',
                left: 0,
                top: 0,
                width: '32px',
                height: '32px',
                objectFit: 'contain',
              }}
            />
          )}
        </span>
      )}
    </AnimatePresence>
  );
}
