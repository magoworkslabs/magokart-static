import { useEffect, useRef, useState } from 'react';
import { SCROLL_CONFIG } from '../constants/theme.constants';

export function useScrollReveal<T extends HTMLElement>() {
  const ref = useRef<T | null>(null);
  const [isVisible, setIsVisible] = useState<boolean>(() => {
    if (typeof window === 'undefined' || typeof IntersectionObserver === 'undefined') {
      return true;
    }
    try {
      return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    } catch {
      return false;
    }
  });

  useEffect(() => {
    const node = ref.current;
    if (!node || isVisible || typeof IntersectionObserver === 'undefined') {
      return;
    }

    let observer: IntersectionObserver | null = null;
    try {
      observer = new IntersectionObserver(
        (entries) => {
          const first = entries[0];
          if (first?.isIntersecting) {
            setIsVisible(true);
            observer?.disconnect();
          }
        },
        {
          threshold: SCROLL_CONFIG.revealThreshold,
          rootMargin: SCROLL_CONFIG.revealRootMargin,
        },
      );
      observer.observe(node);
    } catch {
      setIsVisible(true);
    }

    return () => {
      observer?.disconnect();
    };
  }, [isVisible]);

  return { ref, isVisible };
}
