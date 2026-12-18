import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ASSETS } from '../../data/demoData';

export interface XpFlourishEvent {
  id: number;
}

interface XpStarBurstProps {
  /** Single choreographed star-to-XP pill flight (260ms curved path) + pill ring pulse. */
  event: XpFlourishEvent | null;
}

export function XpStarBurst({ event }: XpStarBurstProps) {
  const prefersReducedMotion = useReducedMotion();
  const [activeId, setActiveId] = useState<number | null>(null);

  useEffect(() => {
    if (!event) return;
    setActiveId(event.id);
    const timer = window.setTimeout(() => setActiveId(null), prefersReducedMotion ? 1600 : 2200);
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
            zIndex: 10,
          }}
        >
          {/* Brass ring pulse on the XP pill */}
          <motion.span
            initial={prefersReducedMotion ? { opacity: 0.9 } : { opacity: 0.9, scale: 0.92 }}
            animate={prefersReducedMotion ? { opacity: [0.9, 0] } : { opacity: [0.9, 0], scale: [0.92, 1.18] }}
            transition={{ duration: prefersReducedMotion ? 0.18 : 0.36, delay: prefersReducedMotion ? 0 : 0.22 }}
            style={{
              position: 'absolute',
              inset: '-4px',
              borderRadius: '999px',
              border: '2px solid var(--t800-xp-ring)',
            }}
          />

          {/* Single lead brass star token curving from completed task into XP pill */}
          {!prefersReducedMotion && (
            <motion.img
              src={ASSETS.xpStarToken}
              alt=""
              width={22}
              height={22}
              initial={{ opacity: 0, x: -72, y: 120, scale: 0.85 }}
              animate={{
                opacity: [0, 1, 1, 0],
                x: [-72, -30, 8, 10],
                y: [120, 44, 8, 6],
                scale: [0.85, 1.1, 0.9, 0.55],
              }}
              transition={{
                duration: 0.44,
                ease: [0.23, 1, 0.32, 1],
              }}
              style={{
                position: 'absolute',
                left: 0,
                top: 0,
                width: '22px',
                height: '22px',
                objectFit: 'contain',
              }}
            />
          )}
        </span>
      )}
    </AnimatePresence>
  );
}
