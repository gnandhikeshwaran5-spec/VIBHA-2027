import Decor from '../../components/Decor/Decor.jsx';
import Art from '../../components/Art/Art.jsx';
import { useReveal } from '../../hooks/useReveal.js';
import './Overview.css';

export default function Overview() {
  const ref = useReveal();

  return (
    <section id="overview" className="overview feature-panel has-decor" ref={ref} data-reveal="zoom">
      <div data-reveal="left" data-reveal-each>
        <h2>Conclave Overview</h2>
        <p>
          VIBHA’27 is a two-day Startup Conclave envisioned to foster innovation, entrepreneurship
          and collaboration among students, aspiring entrepreneurs and emerging startups.
        </p>
        <p>
          On 28<sup>th</sup> January, 30 teams representing 10 colleges will compete in the Hackathon Finals
          complemented by two Masterclasses. The flagship Conclave hosted at the Kasturba Gandhi
          Auditorium on 29<sup>th</sup> January will bring together founders, industry experts and investors
          for insightful discussions, a Startup Expo and a Product Launch.
        </p>
        <div className="event-info">
          <div>
            <span>Venue</span>Kasturba Gandhi Auditorium, VCW
          </div>
          <div>
            <span>Event Dates</span>
            <time dateTime="2027-01-28">28<sup>th</sup></time> &amp;{' '}
            <time dateTime="2027-01-29">29<sup>th</sup> January 2027</time>
          </div>
        </div>
      </div>
      <Art name="campus" className="overview-photo scroll-grow" data-reveal="right" />
      <Decor name="overview" inside />
    </section>
  );
}
