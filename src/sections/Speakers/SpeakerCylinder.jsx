import { useEffect, useRef } from 'react';
import { startCylinder } from '../../animations/cylinder.js';
import { speakers } from '../../data/speakers.js';
import { REDUCED_MOTION, useMediaQuery } from '../../hooks/useMediaQuery.js';
import Portrait from './Portrait.jsx';

const SPEED = -0.42; // cards per second, the front from right to left

/** The speakers on a turning drum, the middle one highlighted and with details. */
export default function SpeakerCylinder() {
  const ref = useRef(null);
  const reducedMotion = useMediaQuery(REDUCED_MOTION);

  useEffect(
    () => startCylinder(ref.current, { speed: SPEED, autoplay: !reducedMotion }),
    [reducedMotion],
  );

  return (
    <div
      className="speaker-stage"
      ref={ref}
      role="group"
      aria-label="Speakers and mentors. Use the left and right arrow keys to turn."
      tabIndex={0}
    >
      {speakers.map(({ photo, name, role, seat, session, day }, index) => (
        <div className="speaker" key={session}>
          <div className="speaker-card">
            {photo ? <img src={photo} alt="" draggable="false" /> : <Portrait index={index} />}
          </div>
          <div className="speaker-details">
            <h3>{name ?? seat}</h3>
            <p>{name ? role : 'To be announced'}</p>
            <p className="speaker-session">
              {session}
              <span>
                {day}<sup>th</sup> Jan 2027
              </span>
            </p>
          </div>
        </div>
      ))}
    </div>
  );
}
