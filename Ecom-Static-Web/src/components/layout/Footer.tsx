import { BRAND_CONFIG } from '../../constants/brand.constants';
import { FOOTER_COLUMNS } from '../../constants/navigation.constants';
import { getSafeHref } from '../../utils/security';
import { SafeImage } from '../common/SafeImage';

export function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <a href="#top" className="brand-link" style={{ display: 'inline-flex' }}>
              <SafeImage
                src="/assets/logo-full-dark.svg"
                fallbackSrc={BRAND_CONFIG.assets.iconPng}
                alt={`${BRAND_CONFIG.name} by ${BRAND_CONFIG.copyrightHolder}`}
                className="brand-logo-full"
                height={54}
              />
            </a>
            <p className="footer-brand-desc">{BRAND_CONFIG.tagline}</p>
          </div>

          {FOOTER_COLUMNS.map((col) => (
            <div key={col.heading} className="footer-col">
              <h4>{col.heading}</h4>
              <ul className="footer-links">
                {col.links.map((link) => (
                  <li key={link.id}>
                    <a
                      href={getSafeHref(link.href)}
                      target={link.isExternal ? '_blank' : undefined}
                      rel={link.isExternal ? 'noopener noreferrer' : undefined}
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="footer-bottom" style={{ justifyContent: 'center', textAlign: 'center' }}>
          <span>
            &copy; {BRAND_CONFIG.year} {BRAND_CONFIG.copyrightHolder}. All rights reserved.
          </span>
        </div>
      </div>
    </footer>
  );
}
