import { brandingProjects, sectionIntros } from '../data/portfolioData';
import { useReveal } from '../utils/useReveal';
import MediaSlot from './MediaSlot';
import SectionHeading from './SectionHeading';

function BrandCaseStudy({ project }) {
  const [ref, isVisible] = useReveal(0.08);

  return (
    <article
      ref={ref}
      className={`brand-case reveal ${isVisible ? 'is-visible' : ''}`}
    >
      <div className="brand-case__header">
        <div className="brand-case__heading-group">
          <span className="brand-case__meta">
            Case Study {project.number} · {project.brandName}
          </span>
          <h3 className="brand-case__title">{project.title}</h3>
        </div>

        <ul className="tag-list" aria-label="Brand deliverables">
          {project.deliverables.map((item) => (
            <li key={item} className="tag-item">
              {item}
            </li>
          ))}
        </ul>
      </div>

      <div className="brand-case__lead-visual">
        <MediaSlot
          src={project.leadVisual.src}
          alt={project.leadVisual.alt}
          aspectRatio={project.leadVisual.aspectRatio}
          ratioLabel={project.leadVisual.ratioLabel}
          label={project.leadVisual.label}
          hint={project.leadVisual.hint}
        />
      </div>

      <div className="brand-case__details">
        <div className="brand-case__narrative">
          <p className="brand-case__description">{project.description}</p>
          <div className="brand-case__strategy">
            <span className="eyebrow">Creative Strategy</span>
            <p>{project.strategy}</p>
          </div>
        </div>

        <dl className="brand-pillars">
          {project.pillars.map((pillar) => (
            <div key={pillar.label} className="brand-pillars__item">
              <dt>{pillar.label}</dt>
              <dd>{pillar.detail}</dd>
            </div>
          ))}
        </dl>
      </div>

      {project.gallery.length > 0 && (
        <div className="brand-case__gallery">
          {project.gallery.map((asset, idx) => (
            <MediaSlot
              key={`${project.id}-gallery-${idx}`}
              src={asset.src}
              alt={asset.alt}
              aspectRatio={asset.aspectRatio}
              ratioLabel={asset.ratioLabel}
              label={asset.label}
              hint={asset.hint}
              revealDelay={idx * 120}
            />
          ))}
        </div>
      )}
    </article>
  );
}

export default function Branding() {
  return (
    <section
      id="branding"
      className="section band-light rule-top"
      aria-labelledby="heading-branding"
    >
      <div className="container">
        <SectionHeading
          headingId="heading-branding"
          index={sectionIntros.branding.index}
          eyebrow={sectionIntros.branding.eyebrow}
          title={sectionIntros.branding.title}
          description={sectionIntros.branding.description}
        />

        <div className="brand-list">
          {brandingProjects.map((project) => (
            <BrandCaseStudy key={project.id} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}
