import { AUDIENCE_ITEMS, AUDIENCE_SECTION } from '../../constants/content.constants';
import { ACCENT_CLASS_MAP } from '../../constants/theme.constants';
import { useScrollReveal } from '../../hooks/useScrollReveal';
import { Icon } from '../common/Icon';
import { SectionHeader } from '../common/SectionHeader';

export function AudienceSection() {
  const { ref, isVisible } = useScrollReveal<HTMLDivElement>();

  return (
    <section id="clients" className="section section-subtle">
      <div className="container">
        <SectionHeader
          eyebrow={AUDIENCE_SECTION.eyebrow}
          title={AUDIENCE_SECTION.title}
          subtitle={AUDIENCE_SECTION.subtitle}
          accent="violet"
        />

        <div ref={ref} className={`modules-grid reveal ${isVisible ? 'reveal-visible' : ''}`}>
          {AUDIENCE_ITEMS.map((item) => (
            <article key={item.id} className={`card ${ACCENT_CLASS_MAP[item.accent]}`}>
              <div className="icon-box">
                <Icon name={item.icon} size={22} />
              </div>
              <h3 style={{ fontSize: '1.15rem', marginTop: '1.1rem', marginBottom: '0.45rem' }}>
                {item.title}
              </h3>
              <p style={{ color: 'var(--ink-secondary)', fontSize: '0.92rem' }}>
                {item.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
