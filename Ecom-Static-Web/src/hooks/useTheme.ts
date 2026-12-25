import { useEffect, useState } from 'react';
import { THEME_CYCLE_ORDER, THEME_STORAGE_KEY } from '../constants/theme.constants';
import type { ResolvedTheme, ThemePreference } from '../types/site.types';

function readStoredPreference(): ThemePreference {
  if (typeof window === 'undefined') {
    return 'system';
  }
  try {
    const raw = window.localStorage.getItem(THEME_STORAGE_KEY);
    if (raw === 'light' || raw === 'dark' || raw === 'system') {
      return raw;
    }
  } catch {
    // Ignore storage access errors (private browsing / restricted contexts).
  }
  return 'system';
}

function getSystemTheme(): ResolvedTheme {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
    return 'light';
  }
  try {
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  } catch {
    return 'light';
  }
}

export function useTheme(): {
  preference: ThemePreference;
  resolvedTheme: ResolvedTheme;
  setTheme: (next: ThemePreference) => void;
  cycleTheme: () => void;
} {
  const [preference, setPreference] = useState<ThemePreference>(() => readStoredPreference());
  const [systemTheme, setSystemTheme] = useState<ResolvedTheme>(() => getSystemTheme());

  const resolvedTheme: ResolvedTheme = preference === 'system' ? systemTheme : preference;

  useEffect(() => {
    try {
      document.documentElement.setAttribute('data-theme', resolvedTheme);
    } catch {
      // Safely ignore if DOM root is unavailable.
    }
  }, [resolvedTheme]);

  useEffect(() => {
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, preference);
    } catch {
      // Ignore persistence errors safely.
    }
  }, [preference]);

  useEffect(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
      return;
    }
    let mediaQuery: MediaQueryList | null = null;
    try {
      mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
      const handleChange = (event: MediaQueryListEvent): void => {
        setSystemTheme(event.matches ? 'dark' : 'light');
      };
      mediaQuery.addEventListener('change', handleChange);
      return () => {
        mediaQuery?.removeEventListener('change', handleChange);
      };
    } catch {
      return undefined;
    }
  }, []);

  const setTheme = (next: ThemePreference): void => {
    setPreference(next);
  };

  const cycleTheme = (): void => {
    setPreference((current) => {
      const idx = THEME_CYCLE_ORDER.indexOf(current);
      const nextIdx = (idx + 1) % THEME_CYCLE_ORDER.length;
      return THEME_CYCLE_ORDER[nextIdx] ?? 'system';
    });
  };

  return { preference, resolvedTheme, setTheme, cycleTheme };
}
