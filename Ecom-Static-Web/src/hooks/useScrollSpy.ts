import { useEffect, useState } from 'react';
import { SCROLL_CONFIG } from '../constants/theme.constants';

export function useScrollSpy(): { activeId: string; isScrolled: boolean } {
  const [activeId, setActiveId] = useState<string>(SCROLL_CONFIG.sectionIds[0] ?? 'top');
  const [isScrolled, setIsScrolled] = useState<boolean>(false);

  useEffect(() => {
    const handleScroll = (): void => {
      try {
        const scrollY = window.scrollY;
        setIsScrolled(scrollY > SCROLL_CONFIG.navbarThresholdPx);

        const offset = scrollY + 140;
        let current = SCROLL_CONFIG.sectionIds[0] ?? 'top';

        for (const id of SCROLL_CONFIG.sectionIds) {
          const el = document.getElementById(id);
          if (el && el.offsetTop <= offset) {
            current = id;
          }
        }
        setActiveId(current);
      } catch {
        // Safely ignore unexpected DOM measurement errors
      }
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return { activeId, isScrolled };
}
