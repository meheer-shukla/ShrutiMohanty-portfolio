import { navigationItems, siteProfile } from '../data/portfolioData';
import MediaSlot from './MediaSlot';

export default function Hero() {
  const disciplines = navigationItems.filter((item) => item.id !== 'home');

  return (
    <section id="home" className="hero band-light" aria-label="Introduction">
      <div className="container hero__container">
        <div className="hero__grid">
          <div className="hero__content">
            <div className="hero__meta">
              <span className="eyebrow">{siteProfile.editionLabel}</span>
              <span className="hero__role">{siteProfile.role}</span>
            </div>

            <h1 className="hero__title">{siteProfile.name}</h1>

            <p className="hero__intro">{siteProfile.intro}</p>

            <div className="hero__actions">
              <a href="#visual-storytelling" className="btn-editorial">
                Explore Work
              </a>
              <a href="#contact" className="btn-editorial btn-editorial--ghost">
                Get in Touch
              </a>
            </div>

            <div className="hero__index" aria-label="Portfolio disciplines">
              {disciplines.map((item, idx) => (
                <a key={item.id} href={`#${item.id}`} className="hero__index-link">
                  <span className="hero__index-num">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <span>{item.label}</span>
                </a>
              ))}
            </div>
          </div>

          <figure className="hero__portrait">
            <MediaSlot
              src={siteProfile.heroPortrait.src}
              alt={siteProfile.heroPortrait.alt}
              aspectRatio={siteProfile.heroPortrait.aspectRatio}
              ratioLabel={siteProfile.heroPortrait.ratioLabel}
              label={siteProfile.heroPortrait.label}
              hint={siteProfile.heroPortrait.hint}
              loading="eager"
              animateOnScroll={false}
            />
            <figcaption className="hero__caption">
              <span>{siteProfile.name}</span>
              <span>{siteProfile.location}</span>
            </figcaption>
          </figure>
        </div>

        <a href="#visual-storytelling" className="hero__scroll-cue">
          <span className="hero__scroll-line" aria-hidden="true" />
          <span>Scroll to explore</span>
        </a>
      </div>
    </section>
  );
}
