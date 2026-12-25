import { PROCESS_SECTION, PROCESS_STEPS } from '../../constants/content.constants';
import { ACCENT_CLASS_MAP } from '../../constants/theme.constants';
import { useScrollReveal } from '../../hooks/useScrollReveal';
import { Icon } from '../common/Icon';
import { SectionHeader } from '../common/SectionHeader';

export function ProcessSection() {
  const { ref, isVisible } = useScrollReveal<HTMLDivElement>();

  return (
    <section id="process" className="section">
      <div className="container">
        <SectionHeader
          eyebrow={PROCESS_SECTION.eyebrow}
          title={PROCESS_SECTION.title}
          subtitle={PROCESS_SECTION.subtitle}
          accent="amber"
        />

        <div ref={ref} className={`steps-grid reveal ${isVisible ? 'reveal-visible' : ''}`}>
          {PROCESS_STEPS.map((step) => (
            <article key={step.id} className={`card ${ACCENT_CLASS_MAP[step.accent]}`}>
              <div className="step-header">
                <div className="icon-box">
                  <Icon name={step.icon} size={22} />
                </div>
                <span className="step-number">{step.number}</span>
              </div>
              <h3 style={{ fontSize: '1.2rem', marginBottom: '0.55rem' }}>{step.title}</h3>
              <p style={{ color: 'var(--ink-secondary)', fontSize: '0.94rem' }}>
                {step.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
