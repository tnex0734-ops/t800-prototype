import { useEffect, useState } from 'react';
import { Star } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';

export interface XpFlourishEvent {
  id: number;
}

interface XpStarBurstProps {
  /** Visual-only completion flourish; never alters the numeric XP value. */
  event: XpFlourishEvent | null;
}

const MOTES = [
  { id: 'm1', startX: -64, startY: 54, midX: -28, midY: 16, delay: 0, size: 13 },
  { id: 'm2', startX: -42, startY: 66, midX: -14, midY: 22, delay: 0.06, size: 11 },
  { id: 'm3', startX: -76, startY: 42, midX: -32, midY: 10, delay: 0.11, size: 10 },
];

export function XpStarBurst({ event }: XpStarBurstProps) {
  const prefersReducedMotion = useReducedMotion();
  const [activeId, setActiveId] = useState<number | null>(null);

  useEffect(() => {
    if (!event) return;
    setActiveId(event.id);
    const timer = window.setTimeout(() => setActiveId(null), prefersReducedMotion ? 220 : 620);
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
            zIndex: 5,
          }}
        >
          {MOTES.map((mote) => (
            <motion.span
              key={mote.id}
              initial={
                prefersReducedMotion
                  ? { opacity: 0 }
                  : { opacity: 0, x: mote.startX, y: mote.startY, scale: 0.65 }
              }
              animate={
                prefersReducedMotion
                  ? { opacity: [0, 0.9, 0] }
                  : {
                      opacity: [0, 1, 1, 0],
                      x: [mote.startX, mote.midX, 8, 12],
                      y: [mote.startY, mote.midY, 10, 8],
                      scale: [0.65, 1.1, 0.9, 0.55],
                    }
              }
              exit={{ opacity: 0 }}
              transition={{
                duration: prefersReducedMotion ? 0.2 : 0.48,
                delay: prefersReducedMotion ? 0 : mote.delay,
                ease: [0.22, 1, 0.36, 1],
              }}
              style={{
                position: 'absolute',
                left: 0,
                top: 0,
                color: 'var(--t800-brass)',
                display: 'inline-flex',
              }}
            >
              <Star size={mote.size} fill="currentColor" strokeWidth={1.5} />
            </motion.span>
          ))}
        </span>
      )}
    </AnimatePresence>
  );
}
