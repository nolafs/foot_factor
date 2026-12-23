// src/lib/hooks/use-parallax.ts
'use client';

import { useEffect, useState } from 'react';
import { useSpring, useMotionValue, useScroll, type MotionValue } from 'framer-motion';

type UseParallaxReturn = {
  ref: (node: HTMLDivElement | null) => void;
  y: MotionValue<number>;
  scale: MotionValue<number>;
};

/**
 * Simple parallax hook:
 * - `strength`: how strong the movement is (0–1 good range)
 * - `invert`: reverse direction
 * - `spring`: whether to use spring animation (default: true). Set to false for linear motion without bounce.
 *
 * The element's document position is measured once (and again on resize), so scroll updates
 * are pure arithmetic — no layout reads per frame.
 */
export default function useParallax(
  strength: number = 0.5,
  invert: boolean = false,
  spring: boolean = true,
): UseParallaxReturn {
  const [el, setEl] = useState<HTMLDivElement | null>(null);
  const { scrollY } = useScroll();

  // Always call hooks unconditionally (React rules)
  const yMotion = useMotionValue(0);
  const scaleMotion = useMotionValue(1);
  const ySpring = useSpring(yMotion);
  const scaleSpring = useSpring(scaleMotion);

  useEffect(() => {
    if (!el) return;

    let top = 0;
    let height = 0;
    let viewportHeight = 1;

    const update = () => {
      // Compute how far from viewport center the element is (-1 to 1)
      const center = top + height / 2 - scrollY.get();
      const progress = (center - viewportHeight / 2) / viewportHeight;
      const clamped = Math.max(-1, Math.min(1, progress));

      const direction = invert ? -1 : 1;
      yMotion.set(direction * clamped * strength * 100);

      // Slight scale effect, strongest when centered
      scaleMotion.set(1 + 0.05 * strength * (1 - Math.abs(clamped)));
    };

    const measure = () => {
      // offsetTop ignores transforms, so the parallax offset doesn't feed back into the measurement
      let offset = 0;
      let node: HTMLElement | null = el;
      while (node) {
        offset += node.offsetTop;
        node = node.offsetParent as HTMLElement | null;
      }
      top = offset;
      height = el.offsetHeight;
      viewportHeight = window.innerHeight || document.documentElement.clientHeight;
      update();
    };

    measure();

    const unsubscribe = scrollY.on('change', update);
    // Re-measure when content above shifts (page height changes) or the element resizes
    const resizeObserver = new ResizeObserver(measure);
    resizeObserver.observe(document.body);
    resizeObserver.observe(el);
    window.addEventListener('resize', measure);

    return () => {
      unsubscribe();
      resizeObserver.disconnect();
      window.removeEventListener('resize', measure);
    };
  }, [el, strength, invert, scrollY, yMotion, scaleMotion]);

  return { ref: setEl, y: spring ? ySpring : yMotion, scale: spring ? scaleSpring : scaleMotion };
}
