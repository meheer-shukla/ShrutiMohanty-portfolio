import { navigationItems, siteProfile } from '../data/portfolioData';

export default function Footer() {
  return (
    <footer id="contact" className="site-footer band-dark">
      <div className="container">
        <div className="site-footer__top">
          <div className="site-footer__lead">
            <span className="eyebrow">{siteProfile.availability}</span>
            <h2 className="site-footer__title">
              Let&apos;s build something thoughtful together.
            </h2>
            <p className="site-footer__email">{siteProfile.email}</p>
          </div>

          <div className="site-footer__columns">
            <div className="site-footer__col">
              <h3 className="site-footer__col-title">Disciplines</h3>
              <ul className="site-footer__list">
                {navigationItems.map((item) => (
                  <li key={item.id}>
                    <a href={`#${item.id}`} className="site-footer__link">
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="site-footer__col">
              <h3 className="site-footer__col-title">Elsewhere</h3>
              <ul className="site-footer__list">
                {siteProfile.socialLinks.map((link) => (
                  <li key={link.label}>
                    <a href={link.href} className="site-footer__link" target="_blank" rel="noopener noreferrer">
                      {link.label} — {link.placeholder}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="site-footer__bottom">
          <span>
            {siteProfile.name} · {siteProfile.location}
          </span>
          <a href="#home" className="site-footer__back-top">
            Back to top ↑
          </a>
        </div>
      </div>
    </footer>
  );
}
