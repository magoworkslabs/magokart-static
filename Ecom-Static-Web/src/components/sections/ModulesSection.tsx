import { MODULES_SECTION, PLATFORM_MODULES } from '../../constants/content.constants';
import { ACCENT_CLASS_MAP } from '../../constants/theme.constants';
import { useScrollReveal } from '../../hooks/useScrollReveal';
import { Icon } from '../common/Icon';
import { SectionHeader } from '../common/SectionHeader';

export function ModulesSection() {
  const { ref, isVisible } = useScrollReveal<HTMLDivElement>();

  return (
    <section id="modules" className="section">
      <div className="container">
        <SectionHeader
          eyebrow={MODULES_SECTION.eyebrow}
          title={MODULES_SECTION.title}
          subtitle={MODULES_SECTION.subtitle}
          accent="coral"
        />

        <div
          ref={ref}
          className={`modules-grid reveal ${isVisible ? 'reveal-visible' : ''}`}
        >
          {PLATFORM_MODULES.map((mod) => (
            <article key={mod.id} className={`card module-card ${ACCENT_CLASS_MAP[mod.accent]}`}>
              <div className="icon-box">
                <Icon name={mod.icon} size={22} />
              </div>
              <h3>{mod.title}</h3>
              <p>{mod.description}</p>
              <ul className="module-highlights">
                {mod.highlights.map((item) => (
                  <li key={item}>
                    <Icon name="checkCircle" size={14} />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
