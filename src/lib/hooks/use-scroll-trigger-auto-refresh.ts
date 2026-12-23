'use client';
import { useEffect } from 'react';
import ScrollTrigger from 'gsap/ScrollTrigger';

/**
 * Pin start/end positions are measured once. Content above a pinned section that changes height
 * after init (lazy images, fonts, client-rendered sections) makes them stale, so pins start too
 * early and jump over the previous section. Re-measure whenever the page height changes.
 *
 * Safe to use in several components: every refresh updates each instance's recorded height,
 * so concurrent instances don't trigger duplicate refreshes.
 */
export function useScrollTriggerAutoRefresh() {
  useEffect(() => {
    let lastHeight = document.documentElement.scrollHeight;
    let timeout: ReturnType<typeof setTimeout>;

    const recordHeight = () => {
      lastHeight = document.documentElement.scrollHeight;
    };
    ScrollTrigger.addEventListener('refresh', recordHeight);

    const observer = new ResizeObserver(() => {
      clearTimeout(timeout);
      timeout = setTimeout(() => {
        if (document.documentElement.scrollHeight !== lastHeight) ScrollTrigger.refresh();
      }, 150);
    });
    observer.observe(document.body);
    void document.fonts.ready.then(() => ScrollTrigger.refresh());

    return () => {
      clearTimeout(timeout);
      observer.disconnect();
      ScrollTrigger.removeEventListener('refresh', recordHeight);
    };
  }, []);
}

export default useScrollTriggerAutoRefresh;
