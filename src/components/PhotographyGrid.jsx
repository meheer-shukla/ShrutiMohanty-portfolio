import { useCallback, useRef, useState } from 'react';
import { photographs, sectionIntros } from '../data/portfolioData';
import { useReveal } from '../utils/useReveal';
import MediaSlot from './MediaSlot';
import SectionHeading from './SectionHeading';
import Lightbox from './Lightbox';

function PhotoCard({ photo, index, onOpen, registerTrigger }) {
  const [cardRef, isVisible] = useReveal(0.08);
  const delayMs = (index % 3) * 80;

  return (
    <figure
      ref={cardRef}
      className={`photo-card ${photo.layout || 'col-4'} reveal ${
        isVisible ? 'is-visible' : ''
      }`}
      style={{ transitionDelay: `${delayMs}ms` }}
      role="listitem"
    >
      <button
        ref={(el) => registerTrigger(index, el)}
        type="button"
        className="photo-card__trigger"
        onClick={() => onOpen(index)}
        aria-label={`Expand ${photo.caption}`}
      >
        <MediaSlot
          src={photo.src}
          alt={photo.alt}
          aspectRatio={photo.aspectRatio}
          ratioLabel={photo.ratioLabel}
          label={photo.category}
          hint={`Click to preview · ${photo.id}`}
          className="photo-card__media"
          revealDelay={delayMs}
        />
        <span className="photo-card__hover-label" aria-hidden="true">
          View Frame
        </span>
      </button>

      <figcaption className="photo-card__caption">
        <span className="photo-card__title">{photo.caption}</span>
        <span className="photo-card__meta">
          {photo.category} · {photo.year}
        </span>
      </figcaption>
    </figure>
  );
}

export default function PhotographyGrid() {
  const [selectedIndex, setSelectedIndex] = useState(null);
  const triggerRefs = useRef([]);
  const lastOpenedIndexRef = useRef(null);

  const registerTrigger = useCallback((index, el) => {
    triggerRefs.current[index] = el;
  }, []);

  const openLightbox = useCallback((index) => {
    lastOpenedIndexRef.current = index;
    setSelectedIndex(index);
  }, []);

  const closeLightbox = useCallback(() => {
    setSelectedIndex(null);
    const indexToRestore = lastOpenedIndexRef.current;
    if (indexToRestore !== null && triggerRefs.current[indexToRestore]) {
      requestAnimationFrame(() => {
        triggerRefs.current[indexToRestore]?.focus();
      });
    }
  }, []);

  const showPrevious = useCallback(() => {
    setSelectedIndex((current) =>
      current === null ? null : (current - 1 + photographs.length) % photographs.length
    );
  }, []);

  const showNext = useCallback(() => {
    setSelectedIndex((current) =>
      current === null ? null : (current + 1) % photographs.length
    );
  }, []);

  return (
    <section
      id="visual-storytelling"
      className="section band-light rule-top"
      aria-labelledby="heading-visual-storytelling"
    >
      <div className="container">
        <SectionHeading
          headingId="heading-visual-storytelling"
          index={sectionIntros.visualStorytelling.index}
          eyebrow={sectionIntros.visualStorytelling.eyebrow}
          title={sectionIntros.visualStorytelling.title}
          description={sectionIntros.visualStorytelling.description}
        />

        <div
          className="photo-grid"
          role="list"
          aria-label="Visual storytelling photography gallery"
        >
          {photographs.map((photo, index) => (
            <PhotoCard
              key={photo.id}
              photo={photo}
              index={index}
              onOpen={openLightbox}
              registerTrigger={registerTrigger}
            />
          ))}
        </div>
      </div>

      <Lightbox
        photos={photographs}
        currentIndex={selectedIndex}
        onClose={closeLightbox}
        onPrev={showPrevious}
        onNext={showNext}
      />
    </section>
  );
}
