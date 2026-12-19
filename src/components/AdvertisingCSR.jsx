import { advertisingProjects, sectionIntros } from '../data/portfolioData';
import { useReveal } from '../utils/useReveal';
import MediaSlot from './MediaSlot';
import SectionHeading from './SectionHeading';

function CampaignSpread({ project, reverse }) {
  const [ref, isVisible] = useReveal(0.1);

  return (
    <article
      ref={ref}
      className={`campaign-spread reveal ${isVisible ? 'is-visible' : ''} ${
        reverse ? 'campaign-spread--reverse' : ''
      }`}
    >
      <div className="campaign-spread__visuals">
        <MediaSlot
          src={project.media.src}
          alt={project.media.alt}
          aspectRatio={project.media.aspectRatio}
          ratioLabel={project.media.ratioLabel}
          label={project.media.label}
          hint={project.media.hint}
        />
        {project.secondaryMedia && (
          <div className="campaign-spread__subvisual">
            <MediaSlot
              src={project.secondaryMedia.src}
              alt={project.secondaryMedia.alt}
              aspectRatio={project.secondaryMedia.aspectRatio}
              ratioLabel={project.secondaryMedia.ratioLabel}
              label={project.secondaryMedia.label}
              hint={project.secondaryMedia.hint}
              revealDelay={140}
            />
          </div>
        )}
      </div>

      <div className="campaign-spread__body">
        <div className="campaign-spread__eyebrow">
          <span className="campaign-spread__num">{project.number}</span>
          <span>{project.category}</span>
        </div>

        <h3 className="campaign-spread__title">{project.title}</h3>
        <p className="campaign-spread__summary">{project.summary}</p>

        <dl className="spec-ledger">
          <div className="spec-ledger__row">
            <dt>Role</dt>
            <dd>{project.role}</dd>
          </div>
          <div className="spec-ledger__row">
            <dt>Objective</dt>
            <dd>{project.objectives}</dd>
          </div>
          <div className="spec-ledger__row">
            <dt>Approach</dt>
            <dd>{project.approach}</dd>
          </div>
          <div className="spec-ledger__row">
            <dt>Outcome / Impact</dt>
            <dd>{project.outcome}</dd>
          </div>
        </dl>
      </div>
    </article>
  );
}

export default function AdvertisingCSR() {
  return (
    <section
      id="advertising-csr"
      className="section band-dark"
      aria-labelledby="heading-advertising-csr"
    >
      <div className="container">
        <SectionHeading
          headingId="heading-advertising-csr"
          index={sectionIntros.advertisingCSR.index}
          eyebrow={sectionIntros.advertisingCSR.eyebrow}
          title={sectionIntros.advertisingCSR.title}
          description={sectionIntros.advertisingCSR.description}
        />

        <div className="campaign-list">
          {advertisingProjects.map((project, index) => (
            <CampaignSpread
              key={project.id}
              project={project}
              reverse={index % 2 === 1}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
