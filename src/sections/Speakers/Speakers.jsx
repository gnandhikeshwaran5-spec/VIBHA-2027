import Decor from '../../components/Decor/Decor.jsx';
import { useReveal } from '../../hooks/useReveal.js';
import SpeakerCylinder from './SpeakerCylinder.jsx';
import './Speakers.css';

export default function Speakers() {
  const ref = useReveal();

  return (
    <section id="speakers" className="speakers section split has-decor" ref={ref}>
      <div className="speakers-intro" data-reveal="left" data-reveal-each>
        <h2 className="section-title">
          Speakers <span aria-hidden="true">&amp;</span>
          <span className="visually-hidden">and</span> Mentors
        </h2>
        <p className="speakers-lead">
          Bringing together visionary <strong>Founders</strong>, distinguished{' '}
          <strong>Industry Experts</strong>, experienced <strong>Mentors</strong> and{' '}
          <strong>Investors</strong> across <em>Tamil Nadu</em>.
        </p>
      </div>
      <SpeakerCylinder />
      <Decor name="speakers" />
    </section>
  );
}
