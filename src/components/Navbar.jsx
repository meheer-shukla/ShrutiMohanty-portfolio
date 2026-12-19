import { useEffect, useRef, useState } from 'react';
import { navigationItems, siteProfile } from '../data/portfolioData';
import MobileNavigation from './MobileNavigation';

export default function Navbar({ activeSection }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [logoFailed, setLogoFailed] = useState(false);
  const menuButtonRef = useRef(null);

  const showLogo = Boolean(siteProfile.logo) && !logoFailed;

  useEffect(() => {
    setLogoFailed(false);
  }, [siteProfile.logo]);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleCloseMenu = () => {
    setMenuOpen(false);
  };

  return (
    <>
      <header className={`site-nav ${scrolled ? 'site-nav--scrolled' : ''}`}>
        <div className="site-nav__inner">
          <a href="#home" className="site-nav__brand" aria-label={`${siteProfile.name} — Home`}>
            {showLogo ? (
              <img
                src={siteProfile.logo}
                alt={siteProfile.name}
                className="site-nav__logo"
                onError={() => setLogoFailed(true)}
              />
            ) : (
              <span className="site-nav__mark">{siteProfile.shortMark}</span>
            )}
          </a>

          <nav className="site-nav__links" aria-label="Primary navigation">
            {navigationItems.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  className={`site-nav__link ${isActive ? 'is-active' : ''}`}
                  aria-current={isActive ? 'page' : undefined}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          <div className="site-nav__actions">
            <a href="#contact" className="site-nav__contact">
              Contact
            </a>
            <button
              ref={menuButtonRef}
              type="button"
              className="site-nav__menu-btn"
              onClick={() => setMenuOpen(true)}
              aria-expanded={menuOpen}
              aria-controls="mobile-navigation"
              aria-label="Open navigation menu"
            >
              <span className="site-nav__menu-label">Menu</span>
              <svg
                width="20"
                height="14"
                viewBox="0 0 20 14"
                fill="none"
                aria-hidden="true"
              >
                <line x1="0" y1="2" x2="20" y2="2" stroke="currentColor" strokeWidth="1.5" />
                <line x1="0" y1="12" x2="20" y2="12" stroke="currentColor" strokeWidth="1.5" />
              </svg>
            </button>
          </div>
        </div>
      </header>

      <MobileNavigation
        isOpen={menuOpen}
        onClose={handleCloseMenu}
        activeSection={activeSection}
        returnFocusRef={menuButtonRef}
      />
    </>
  );
}
