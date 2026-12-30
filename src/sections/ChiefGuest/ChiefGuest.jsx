import Decor from '../../components/Decor/Decor.jsx';
import { Rays } from '../../components/Decor/Motifs.jsx';
import { chiefGuest } from '../../data/chiefGuest.js';
import { useReveal } from '../../hooks/useReveal.js';
import './ChiefGuest.css';

const PLUS_SIGNS = [50, 150, 250, 350].flatMap((y) => [50, 150, 250, 350].map((x) => [x, y]));

/** The chief guest in a poster frame, with the name and role below. */
export default function ChiefGuest() {
  const ref = useReveal();
  const { photo, name, role, organisation } = chiefGuest;

  return (
    <section id="chief-guest" className="chief-guest has-decor" ref={ref}>
      <h2 className="section-title" data-reveal="up">
        Chief guest
      </h2>
      {/* The frame and the photo move as one */}
      <div className="guest-frame scroll-grow" data-reveal="zoom">
        <svg className="guest-back" viewBox="-50 -50 100 100" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
          <g transform="translate(0 12) scale(1.7)">
            <Rays color="#f68b51" />
          </g>
        </svg>
        <svg className="guest-plus" viewBox="0 0 400 400" aria-hidden="true">
          <path
            d={PLUS_SIGNS.map(([x, y]) => `M${x} ${y - 24}v48M${x - 24} ${y}h48`).join('')}
            stroke="#fffaf0"
            strokeWidth="9"
            strokeLinecap="round"
          />
        </svg>
        <div className="guest-photo">
          <img src={photo} alt={`Portrait of ${name}`} draggable="false" />
        </div>
      </div>
      <div className="guest-details" data-reveal="up" data-reveal-each>
        <h3>{name}</h3>
        <p>
          <strong>{role}</strong>
          {organisation}
        </p>
      </div>
      <Decor name="chiefGuest" />
    </section>
  );
}
