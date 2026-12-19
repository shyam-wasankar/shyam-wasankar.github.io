import { useEffect, useState } from 'react';
import { animate, useReducedMotion } from 'framer-motion';

/**
 * Animates a number from 0 → target once `start` becomes true.
 * Starts at the real target so the pre-rendered HTML (and hydration) shows the actual figure, never "0".
 */
export default function useCountUp(target, { start = true, duration = 2, decimals = 0 } = {}) {
  const reduce = useReducedMotion();
  const [value, setValue] = useState(target);

  useEffect(() => {
    if (!start) return;
    if (reduce) { setValue(target); return; }
    const controls = animate(0, target, {
      duration,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (v) => setValue(v),
    });
    return () => controls.stop();
  }, [start, target, duration, reduce]);

  return value.toFixed(decimals);
}
