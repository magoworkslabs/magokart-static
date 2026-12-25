import { METRICS_CONTENT } from '../../constants/content.constants';
import { ACCENT_CLASS_MAP } from '../../constants/theme.constants';
import { useScrollReveal } from '../../hooks/useScrollReveal';
import { AnimatedCounter } from '../common/AnimatedCounter';

export function MetricsSection() {
  const { ref, isVisible } = useScrollReveal<HTMLDivElement>();

  return (
    <section className="section section-subtle" style={{ paddingBlock: 'clamp(2rem, 4vw, 3rem)' }}>
      <div
        ref={ref}
        className={`container metrics-grid reveal ${isVisible ? 'reveal-visible' : ''}`}
      >
        {METRICS_CONTENT.map((metric) => (
          <div key={metric.id} className={`metric-card ${ACCENT_CLASS_MAP[metric.accent]}`}>
            <div className="metric-value">
              <AnimatedCounter value={metric.value} isVisible={isVisible} />
            </div>
            <div className="metric-label">{metric.label}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
