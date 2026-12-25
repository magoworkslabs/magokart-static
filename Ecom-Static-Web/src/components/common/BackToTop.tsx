import { useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';

const VISIBILITY_THRESHOLD_PX = 420;

export function BackToTop() {
  const [visible, setVisible] = useState<boolean>(false);

  useEffect(() => {
    const handleScroll = (): void => {
      try {
        setVisible(window.scrollY > VISIBILITY_THRESHOLD_PX);
      } catch {
        setVisible(false);
      }
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = (): void => {
    try {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch {
      window.scrollTo(0, 0);
    }
  };

  return (
    <button
      type="button"
      onClick={scrollToTop}
      className={`back-to-top ${visible ? 'back-to-top-visible' : ''}`}
      aria-label="Scroll back to top"
      title="Back to top"
    >
      <ArrowUp size={18} aria-hidden="true" />
    </button>
  );
}
