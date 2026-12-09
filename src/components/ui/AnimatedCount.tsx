import { useEffect, useRef } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';

interface AnimatedCountProps {
  value: number;
  className?: string;
}

/**
 * Restrained digit transition inspired by React Bits Counter.
 * Static on initial mount; animates vertically only when value changes.
 */
export function AnimatedCount({ value, className }: AnimatedCountProps) {
  const prefersReducedMotion = useReducedMotion();
  const prevValueRef = useRef<number>(value);
  const direction = value < prevValueRef.current ? -1 : 1;
  const hasMountedRef = useRef(false);

  useEffect(() => {
    hasMountedRef.current = true;
    prevValueRef.current = value;
  }, [value]);

  const initialY = !hasMountedRef.current || prefersReducedMotion ? 0 : direction * 10;
  const exitY = prefersReducedMotion ? 0 : direction * -10;

  return (
    <span
      className={`tabular-nums ${className ?? ''}`}
      style={{
        display: 'inline-flex',
        overflow: 'hidden',
        verticalAlign: 'baseline',
        position: 'relative',
      }}
    >
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span
          key={value}
          initial={{ y: initialY, opacity: prefersReducedMotion ? 1 : 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: exitY, opacity: prefersReducedMotion ? 1 : 0 }}
          transition={{ duration: prefersReducedMotion ? 0.01 : 0.18, ease: [0.22, 1, 0.36, 1] }}
          style={{ display: 'inline-block' }}
        >
          {value}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}
