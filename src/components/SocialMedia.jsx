import { sectionIntros, socialMediaProjects } from '../data/portfolioData';
import { useReveal } from '../utils/useReveal';
import MediaSlot from './MediaSlot';
import SectionHeading from './SectionHeading';

function SocialRow({ project }) {
  const [ref, isVisible] = useReveal(0.1);

  return (
    <article
      ref={ref}
      className={`social-row reveal ${isVisible ? 'is-visible' : ''}`}
    >
      <div className="social-row__info">
        <div className="social-row__header">
          <span className="social-row__index">
            {project.number} · {project.brandName}
          </span>
          <h3 className="social-row__title">{project.title}</h3>
        </div>

        <div className="social-row__meta-block">
          <span className="social-row__label">Platforms</span>
          <p className="social-row__platforms">{project.platforms.join(' / ')}</p>
        </div>

        <ul className="tag-list tag-list--muted" aria-label="Scope and deliverables">
          {project.focusAreas.map((area) => (
            <li key={area} className="tag-item">
              {area}
            </li>
          ))}
        </ul>

        <dl className="social-notes">
          <div className="social-notes__item">
            <dt>Strategy &amp; Direction</dt>
            <dd>{project.strategy}</dd>
          </div>
          <div className="social-notes__item">
            <dt>Content Calendar</dt>
            <dd>{project.calendarNote}</dd>
          </div>
          <div className="social-notes__item">
            <dt>Performance &amp; Engagement</dt>
            <dd>{project.engagementNote}</dd>
          </div>
        </dl>
      </div>

      <div
        className={`social-row__frames social-row__frames--count-${project.frames.length}`}
      >
        {project.frames.map((frame, idx) => (
          <MediaSlot
            key={`${project.id}-frame-${idx}`}
            src={frame.src}
            alt={frame.alt}
            aspectRatio={frame.aspectRatio}
            ratioLabel={frame.ratioLabel}
            label={frame.label}
            hint={frame.hint}
            revealDelay={idx * 110}
          />
        ))}
      </div>
    </article>
  );
}

export default function SocialMedia() {
  return (
    <section
      id="social-media"
      className="section band-muted"
      aria-labelledby="heading-social-media"
    >
      <div className="container">
        <SectionHeading
          headingId="heading-social-media"
          index={sectionIntros.socialMedia.index}
          eyebrow={sectionIntros.socialMedia.eyebrow}
          title={sectionIntros.socialMedia.title}
          description={sectionIntros.socialMedia.description}
        />

        <div className="social-list">
          {socialMediaProjects.map((project) => (
            <SocialRow key={project.id} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}
