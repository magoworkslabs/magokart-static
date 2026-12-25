import { useEffect, useState } from 'react';

interface AnimatedCounterProps {
  readonly value: string;
  readonly isVisible: boolean;
}

export function AnimatedCounter({ value, isVisible }: AnimatedCounterProps) {
  const match = value.match(/^(\d+)(.*)$/);
  const targetNum = match ? Number(match[1]) : null;
  const suffix = match ? (match[2] ?? '') : '';

  const [displayNum, setDisplayNum] = useState<number>(targetNum ?? 0);

  useEffect(() => {
    if (targetNum === null || !isVisible) {
      return;
    }

    try {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        setDisplayNum(targetNum);
        return;
      }
    } catch {
      setDisplayNum(targetNum);
      return;
    }

    const durationMs = 950;
    const startTime = performance.now();
    let frameId = 0;

    const tick = (now: number): void => {
      const elapsed = now - startTime;
      const progress = Math.min(1, elapsed / durationMs);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplayNum(Math.round(targetNum * eased));
      if (progress < 1) {
        frameId = window.requestAnimationFrame(tick);
      }
    };

    setDisplayNum(0);
    frameId = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(frameId);
    };
  }, [targetNum, isVisible]);

  if (targetNum === null) {
    return <>{value}</>;
  }

  return (
    <>
      {displayNum}
      {suffix}
    </>
  );
}
