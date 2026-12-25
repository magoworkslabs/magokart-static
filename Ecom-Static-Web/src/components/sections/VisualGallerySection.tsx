import { GALLERY_ITEMS, GALLERY_SECTION } from '../../constants/content.constants';
import { ACCENT_CLASS_MAP } from '../../constants/theme.constants';
import { useScrollReveal } from '../../hooks/useScrollReveal';
import { SafeImage } from '../common/SafeImage';
import { SectionHeader } from '../common/SectionHeader';

export function VisualGallerySection() {
  const { ref, isVisible } = useScrollReveal<HTMLDivElement>();

  return (
    <section className="section">
      <div className="container">
        <SectionHeader
          eyebrow={GALLERY_SECTION.eyebrow}
          title={GALLERY_SECTION.title}
          subtitle={GALLERY_SECTION.subtitle}
          accent="teal"
        />

        <div
          ref={ref}
          className={`gallery-grid reveal-stagger ${isVisible ? 'reveal-visible' : ''}`}
        >
          {GALLERY_ITEMS.map((item, idx) => (
            <figure
              key={item.id}
              className={`gallery-card ${ACCENT_CLASS_MAP[item.accent]}`}
              style={{ '--stagger-index': idx } as React.CSSProperties}
            >
              <SafeImage
                src={item.imageUrl}
                alt={item.alt}
                className="gallery-img"
                loading="lazy"
              />
              <div className="gallery-overlay" />
              <figcaption className="gallery-caption">
                <span className="gallery-category">{item.category}</span>
                <h3>{item.title}</h3>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
