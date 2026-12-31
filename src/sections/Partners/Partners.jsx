import Decor from '../../components/Decor/Decor.jsx';
import { contactLinks, partners } from '../../data/partners.js';
import { useReveal } from '../../hooks/useReveal.js';
import ContactIcon from './ContactIcon.jsx';
import './Partners.css';

export default function Partners() {
  const ref = useReveal();

  return (
    <section id="partners" className="partners has-decor" ref={ref}>
      <h2 className="section-title" data-reveal="up">Organiser and Partners</h2>
      <div className="partner-list">
        {partners.map(({ role, name, logo, logoAlt, logoStyle }) => (
          <article key={name} data-reveal="up">
            <div className={`partner-logo ${logoStyle ? `is-${logoStyle}` : ''}`}>
              <img src={logo} loading="lazy" alt={logoAlt ?? name} />
            </div>
            <div>
              <span>{role}</span>
              <h3>{name}</h3>
            </div>
          </article>
        ))}
      </div>
      <div className="contact-links">
        {contactLinks.map(({ icon, label, href }) => (
          <a key={icon} data-reveal="zoom" href={href} aria-label={label} title={label}>
            <ContactIcon name={icon} />
          </a>
        ))}
      </div>
      <Decor name="partners" />
    </section>
  );
}
