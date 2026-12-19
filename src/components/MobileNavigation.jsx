import { useEffect, useRef } from 'react';
import { navigationItems, siteProfile } from '../data/portfolioData';

export default function MobileNavigation({
  isOpen,
  onClose,
  activeSection,
  returnFocusRef,
}) {
  const overlayRef = useRef(null);
  const closeButtonRef = useRef(null);
  const wasOpenRef = useRef(false);

  useEffect(() => {
    if (isOpen) {
      wasOpenRef.current = true;
      document.body.classList.add('no-scroll');
      requestAnimationFrame(() => {
        closeButtonRef.current?.focus();
      });

      const handleKeyDown = (event) => {
        if (event.key === 'Escape') {
          event.preventDefault();
          onClose();
          return;
        }

        if (event.key === 'Tab' && overlayRef.current) {
          const focusable = overlayRef.current.querySelectorAll(
            'a[href], button:not([disabled])'
          );
          if (focusable.length === 0) return;

          const first = focusable[0];
          const last = focusable[focusable.length - 1];

          if (event.shiftKey && document.activeElement === first) {
            event.preventDefault();
            last.focus();
          } else if (!event.shiftKey && document.activeElement === last) {
            event.preventDefault();
            first.focus();
          }
        }
      };

      document.addEventListener('keydown', handleKeyDown);
      return () => {
        document.body.classList.remove('no-scroll');
        document.removeEventListener('keydown', handleKeyDown);
      };
    }

    if (wasOpenRef.current) {
      wasOpenRef.current = false;
      returnFocusRef?.current?.focus();
    }
  }, [isOpen, onClose, returnFocusRef]);

  return (
    <div
      id="mobile-navigation"
      ref={overlayRef}
      className={`mobile-nav ${isOpen ? 'is-open' : ''}`}
      role="dialog"
      aria-modal="true"
      aria-label="Mobile navigation"
      aria-hidden={!isOpen}
      inert={!isOpen}
    >
      <div className="mobile-nav__top">
        <span className="mobile-nav__mark">{siteProfile.name}</span>
        <button
          ref={closeButtonRef}
          type="button"
          className="mobile-nav__close"
          onClick={onClose}
          aria-label="Close navigation menu"
        >
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            aria-hidden="true"
          >
            <line x1="4" y1="4" x2="20" y2="20" stroke="currentColor" strokeWidth="1.5" />
            <line x1="20" y1="4" x2="4" y2="20" stroke="currentColor" strokeWidth="1.5" />
          </svg>
        </button>
      </div>

      <nav className="mobile-nav__links" aria-label="Mobile sections">
        {navigationItems.map((item, idx) => {
          const isActive = activeSection === item.id;
          return (
            <a
              key={item.id}
              href={`#${item.id}`}
              className={`mobile-nav__link ${isActive ? 'is-active' : ''}`}
              style={{ transitionDelay: isOpen ? `${80 + idx * 45}ms` : '0ms' }}
              aria-current={isActive ? 'page' : undefined}
              onClick={onClose}
            >
              <span className="mobile-nav__index">
                {String(idx).padStart(2, '0')}
              </span>
              <span className="mobile-nav__text">{item.label}</span>
            </a>
          );
        })}
        <a
          href="#contact"
          className="mobile-nav__link"
          style={{
            transitionDelay: isOpen
              ? `${80 + navigationItems.length * 45}ms`
              : '0ms',
          }}
          onClick={onClose}
        >
          <span className="mobile-nav__index">05</span>
          <span className="mobile-nav__text">Contact</span>
        </a>
      </nav>

      <div className="mobile-nav__footer">
        <span>{siteProfile.role}</span>
        <span>{siteProfile.email}</span>
      </div>
    </div>
  );
}
