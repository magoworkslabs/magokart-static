import { Monitor, Moon, Sun } from 'lucide-react';
import { THEME_CYCLE_ORDER, THEME_LABELS } from '../../constants/theme.constants';
import { useTheme } from '../../hooks/useTheme';
import type { ThemePreference } from '../../types/site.types';

function renderThemeIcon(mode: ThemePreference) {
  if (mode === 'light') {
    return <Sun size={15} aria-hidden="true" />;
  }
  if (mode === 'system') {
    return <Monitor size={15} aria-hidden="true" />;
  }
  return <Moon size={15} aria-hidden="true" />;
}

export function ThemeToggle() {
  const { preference, setTheme } = useTheme();
  const activeIndex = Math.max(0, THEME_CYCLE_ORDER.indexOf(preference));

  return (
    <div
      className="theme-switch"
      role="radiogroup"
      aria-label="Theme mode"
      style={{ '--theme-active-index': activeIndex } as React.CSSProperties}
    >
      <span className="theme-switch-thumb" aria-hidden="true" />
      {THEME_CYCLE_ORDER.map((mode) => {
        const isActive = preference === mode;
        const label = THEME_LABELS[mode];
        return (
          <button
            key={mode}
            type="button"
            role="radio"
            aria-checked={isActive}
            aria-label={label}
            title={label}
            className={`theme-switch-btn ${isActive ? 'theme-switch-btn-active' : ''}`}
            onClick={() => setTheme(mode)}
          >
            {renderThemeIcon(mode)}
          </button>
        );
      })}
    </div>
  );
}
