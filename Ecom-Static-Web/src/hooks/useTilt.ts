import { type MouseEvent, useCallback, useState } from 'react';

interface TiltState {
  rotateX: number;
  rotateY: number;
  isActive: boolean;
}

const INITIAL_TILT: TiltState = { rotateX: 0, rotateY: 0, isActive: false };
const MAX_TILT_DEG = 5;

export function useTilt() {
  const [tilt, setTilt] = useState<TiltState>(INITIAL_TILT);

  const handleMouseMove = useCallback((event: MouseEvent<HTMLDivElement>): void => {
    try {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        return;
      }
      const rect = event.currentTarget.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) {
        return;
      }
      const x = (event.clientX - rect.left) / rect.width;
      const y = (event.clientY - rect.top) / rect.height;
      const rotateY = (x - 0.5) * 2 * MAX_TILT_DEG;
      const rotateX = (0.5 - y) * 2 * MAX_TILT_DEG;
      setTilt({ rotateX, rotateY, isActive: true });
    } catch {
      setTilt(INITIAL_TILT);
    }
  }, []);

  const handleMouseLeave = useCallback((): void => {
    setTilt(INITIAL_TILT);
  }, []);

  const style = {
    transform: tilt.isActive
      ? `perspective(1100px) rotateX(${tilt.rotateX.toFixed(2)}deg) rotateY(${tilt.rotateY.toFixed(2)}deg) translateY(-4px)`
      : 'perspective(1100px) rotateX(0deg) rotateY(0deg) translateY(0px)',
    transition: tilt.isActive
      ? 'transform 120ms ease-out'
      : 'transform 450ms cubic-bezier(0.22, 1, 0.36, 1)',
  };

  return { style, handleMouseMove, handleMouseLeave };
}
