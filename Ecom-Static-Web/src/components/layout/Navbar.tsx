import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { BRAND_CONFIG } from '../../constants/brand.constants';
import { HEADER_CTA, HEADER_NAV_ITEMS } from '../../constants/navigation.constants';
import { useScrollSpy } from '../../hooks/useScrollSpy';
import { getSafeHref } from '../../utils/security';
import { Button } from '../common/Button';
import { SafeImage } from '../common/SafeImage';
import { ThemeToggle } from '../common/ThemeToggle';

export function Navbar() {
  const { activeId, isScrolled } = useScrollSpy();
  const [menuOpen, setMenuOpen] = useState<boolean>(false);

  const closeMenu = (): void => setMenuOpen(false);

  return (
    <>
      <header className={`navbar ${isScrolled ? 'navbar-scrolled' : ''}`}>
        <div className="container navbar-inner">
          <a href="#top" className="brand-link brand-link-full" onClick={closeMenu} aria-label={BRAND_CONFIG.name}>
            <SafeImage
              src={BRAND_CONFIG.assets.fullLogoSvg}
              fallbackSrc={BRAND_CONFIG.assets.iconPng}
              alt={`${BRAND_CONFIG.name} by ${BRAND_CONFIG.copyrightHolder}`}
              className="brand-logo-full brand-logo-light"
              height={54}
            />
            <SafeImage
              src="/assets/logo-full-dark.svg"
              fallbackSrc={BRAND_CONFIG.assets.iconPng}
              alt={`${BRAND_CONFIG.name} by ${BRAND_CONFIG.copyrightHolder}`}
              className="brand-logo-full brand-logo-dark"
              height={54}
            />
          </a>

          <nav className="nav-links" aria-label="Primary navigation">
            {HEADER_NAV_ITEMS.map((item) => {
              const isActive = `#${activeId}` === item.href;
              return (
                <a
                  key={item.id}
                  href={getSafeHref(item.href)}
                  className={`nav-link ${isActive ? 'nav-link-active' : ''}`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          <div className="nav-right">
            <ThemeToggle />

            <div className="nav-actions">
              <Button href={HEADER_CTA.href} size="sm">
                {HEADER_CTA.label}
              </Button>
            </div>

            <button
              type="button"
              className="menu-toggle"
              aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen((prev) => !prev)}
            >
              {menuOpen ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
            </button>
          </div>
        </div>
      </header>

      {menuOpen ? (
        <nav className="mobile-drawer" aria-label="Mobile navigation">
          {HEADER_NAV_ITEMS.map((item) => (
            <a
              key={item.id}
              href={getSafeHref(item.href)}
              className="nav-link"
              onClick={closeMenu}
            >
              {item.label}
            </a>
          ))}
          <Button href={HEADER_CTA.href} onClick={closeMenu}>
            {HEADER_CTA.label}
          </Button>
        </nav>
      ) : null}
    </>
  );
}
