import { useReveal } from '../utils/useReveal';

/**
 * MediaSlot
 * Renders a real <img> when `src` is provided, or an intentional, palette-faithful
 * editorial placeholder plate in the exact declared aspect ratio.
 * Smoothly transitions into view on scroll by default.
 */
export default function MediaSlot({
  src,
  alt,
  aspectRatio = '4 / 3',
  ratioLabel,
  label,
  hint,
  loading = 'lazy',
  className = '',
  imgClassName = '',
  objectFit = 'cover',
  animateOnScroll = true,
  revealDelay = 0,
}) {
  const [ref, isVisible] = useReveal(0.08);
  const revealClasses = animateOnScroll
    ? `media-reveal ${isVisible ? 'is-in-view' : ''}`
    : '';
  const slotStyle = {
    aspectRatio,
    ...(animateOnScroll && revealDelay
      ? { '--media-delay': `${revealDelay}ms` }
      : {}),
  };

  return (
    <div
      ref={animateOnScroll ? ref : undefined}
      className={`media-slot ${revealClasses} ${className}`}
      style={slotStyle}
    >
      {src ? (
        <img
          src={src}
          alt={alt}
          loading={loading}
          decoding="async"
          className={imgClassName}
          style={{ objectFit }}
        />
      ) : (
        <div className="media-placeholder" role="img" aria-label={alt}>
          <div className="media-placeholder__top">
            <span>{label || 'Image Placeholder'}</span>
            {ratioLabel && <span>{ratioLabel}</span>}
          </div>
          <div className="media-placeholder__center">
            <span className="media-placeholder__code">Image Slot</span>
            {hint && <span className="media-placeholder__hint">{hint}</span>}
          </div>
          <div className="media-placeholder__bottom">
            <span>Editorial Plate</span>
            <span>Replace in data</span>
          </div>
        </div>
      )}
    </div>
  );
}
