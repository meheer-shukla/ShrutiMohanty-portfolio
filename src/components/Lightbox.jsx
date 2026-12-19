import { useEffect, useRef } from 'react';
import MediaSlot from './MediaSlot';

export default function Lightbox({ photos, currentIndex, onClose, onPrev, onNext }) {
  const isOpen = currentIndex !== null;
  const currentPhoto = isOpen ? photos[currentIndex] : null;
  const closeBtnRef = useRef(null);
  const dialogRef = useRef(null);

  useEffect(() => {
    if (!isOpen) return;

    document.body.classList.add('no-scroll');
    closeBtnRef.current?.focus();

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
      } else if (event.key === 'ArrowLeft') {
        event.preventDefault();
        onPrev();
      } else if (event.key === 'ArrowRight') {
        event.preventDefault();
        onNext();
      } else if (event.key === 'Tab' && dialogRef.current) {
        const focusable = dialogRef.current.querySelectorAll('button:not([disabled])');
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
  }, [isOpen, onClose, onPrev, onNext]);

  if (!isOpen || !currentPhoto) return null;

  const handleBackdropClick = (event) => {
    if (event.target === event.currentTarget) {
      onClose();
    }
  };

  return (
    <div
      ref={dialogRef}
      className="lightbox"
      role="dialog"
      aria-modal="true"
      aria-label={`Expanded photograph: ${currentPhoto.caption}`}
      onClick={handleBackdropClick}
    >
      <div className="lightbox__topbar">
        <span className="lightbox__counter">
          {String(currentIndex + 1).padStart(2, '0')} /{' '}
          {String(photos.length).padStart(2, '0')}
        </span>

        <button
          ref={closeBtnRef}
          type="button"
          className="lightbox__close"
          onClick={onClose}
          aria-label="Close expanded photograph"
        >
          <svg
            width="22"
            height="22"
            viewBox="0 0 24 24"
            fill="none"
            aria-hidden="true"
          >
            <line x1="4" y1="4" x2="20" y2="20" stroke="currentColor" strokeWidth="1.5" />
            <line x1="20" y1="4" x2="4" y2="20" stroke="currentColor" strokeWidth="1.5" />
          </svg>
        </button>
      </div>

      <div className="lightbox__stage" onClick={handleBackdropClick}>
        {photos.length > 1 && (
          <button
            type="button"
            className="lightbox__nav lightbox__nav--prev"
            onClick={onPrev}
            aria-label="Previous photograph"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <polyline
                points="15 5 8 12 15 19"
                stroke="currentColor"
                strokeWidth="1.5"
              />
            </svg>
          </button>
        )}

        <figure key={currentPhoto.id} className="lightbox__figure">
          {currentPhoto.src ? (
            <img
              src={currentPhoto.src}
              alt={currentPhoto.alt}
              className="lightbox__image"
            />
          ) : (
            <div
              className="lightbox__placeholder-wrap"
              style={{ aspectRatio: currentPhoto.aspectRatio }}
            >
              <MediaSlot
                src={null}
                alt={currentPhoto.alt}
                aspectRatio={currentPhoto.aspectRatio}
                ratioLabel={currentPhoto.ratioLabel}
                label={currentPhoto.category}
                hint={`Add image path in src/data/portfolioData.js (${currentPhoto.id})`}
                className="lightbox__placeholder band-dark"
                animateOnScroll={false}
              />
            </div>
          )}
          <figcaption className="lightbox__caption">
            <span className="lightbox__title">{currentPhoto.caption}</span>
            <span className="lightbox__meta">
              {currentPhoto.category} · {currentPhoto.year}
            </span>
          </figcaption>
        </figure>

        {photos.length > 1 && (
          <button
            type="button"
            className="lightbox__nav lightbox__nav--next"
            onClick={onNext}
            aria-label="Next photograph"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <polyline
                points="9 5 16 12 9 19"
                stroke="currentColor"
                strokeWidth="1.5"
              />
            </svg>
          </button>
        )}
      </div>
    </div>
  );
}
