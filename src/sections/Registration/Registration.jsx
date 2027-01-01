import Decor from '../../components/Decor/Decor.jsx';
import DateText from '../../components/DateText/DateText.jsx';
import { useState } from 'react';
import Tabs from '../../components/Tabs/Tabs.jsx';
import { event } from '../../data/event.js';
import { registrationTypes } from '../../data/registration.js';
import { useReveal } from '../../hooks/useReveal.js';
import RegistrationArt from './RegistrationArt.jsx';
import './Registration.css';

/** The tab's own form, the shared form, or an email while there is no form yet. */
function registrationLink({ url, button }) {
  const form = url || event.registrationUrl;
  if (form) return form;
  return `mailto:${event.registrationEmail}?subject=${encodeURIComponent(`VIBHA’27: ${button}`)}`;
}

/** Forms open in a new tab. An email link does not need one. */
const newTab = ({ url }) =>
  url || event.registrationUrl ? { target: '_blank', rel: 'noopener noreferrer' } : {};

const hasForm = Boolean(event.registrationUrl) || registrationTypes.every(({ url }) => url);

const tabs = registrationTypes.map((type) => ({
  id: type.id,
  label: type.label,
  content: (
    <>
      <p className="registration-date">
        <span className="visually-hidden">Event date: </span>
        <DateText>{type.date}</DateText>
        {type.time && <span>{type.time}</span>}
      </p>
      <h3>{type.title}</h3>
      <p>{type.text}</p>
      {type.benefits && (
        <>
          <h4>Unlock Your Benefits</h4>
          <ul className="registration-benefits">
            {type.benefits.map((benefit) => (
              <li key={benefit}>{benefit}</li>
            ))}
          </ul>
        </>
      )}
      <h4>{type.programme.title}</h4>
      <dl className="registration-programme">
        {type.programme.rows.map(({ label, title, text, note }) => (
          <div key={label}>
            <dt>{label}</dt>
            <dd>
              {title && <b>{title}</b>}
              {text}
              {note && <small>{note}</small>}
            </dd>
          </div>
        ))}
      </dl>
      <a className="button" href={registrationLink(type)} {...newTab(type)}>
        {type.button}
      </a>
    </>
  ),
}));

export default function Registration() {
  const [activeId, setActiveId] = useState(tabs[0].id);
  const ref = useReveal();

  return (
    <section id="registration" className="registration has-decor">
      <div className="wrap section split" ref={ref}>
        <div className="registration-intro" data-reveal="left" data-reveal-each>
          <h2 className="section-title">Registration</h2>
          <p>
            Choose your participation path and explore event details, exclusive benefits and
            registration options.
            {!hasForm && ' Online forms will open soon. Until then, the button starts an email to VCET.'}
          </p>
          <RegistrationArt type={activeId} />
        </div>
        <div data-reveal="right" data-reveal-each>
          <Tabs
            label="Registration type"
            tabs={tabs}
            activeId={activeId}
            onChange={setActiveId}
            panelsClassName="registration-panels"
          />
        </div>
      </div>
      <Decor name="registration" />
    </section>
  );
}
