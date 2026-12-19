import { useReveal } from '../utils/useReveal';

export default function SectionHeading({ index, eyebrow, title, description, headingId }) {
  const [ref, isVisible] = useReveal(0.15);

  return (
    <header
      ref={ref}
      className={`section-header reveal ${isVisible ? 'is-visible' : ''}`}
    >
      <div>
        <div className="section-header__meta">
          {index && <span className="section-header__index">{index}</span>}
          {eyebrow && <span className="eyebrow">{eyebrow}</span>}
        </div>
        <h2 id={headingId} className="section-header__title">
          {title}
        </h2>
      </div>
      {description && <p className="section-header__description">{description}</p>}
    </header>
  );
}
