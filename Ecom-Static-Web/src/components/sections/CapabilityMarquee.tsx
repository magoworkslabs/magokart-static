import { CAPABILITY_MARQUEE } from '../../constants/content.constants';

export function CapabilityMarquee() {
  const duplicated = [...CAPABILITY_MARQUEE, ...CAPABILITY_MARQUEE];

  return (
    <section className="marquee-section" aria-label="Platform capabilities">
      <div className="marquee-track">
        {duplicated.map((item, idx) => (
          <span key={`${item}-${idx}`} className="marquee-pill">
            <span className="marquee-dot" aria-hidden="true" />
            {item}
          </span>
        ))}
      </div>
    </section>
  );
}
