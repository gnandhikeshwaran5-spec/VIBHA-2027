import Decor from '../../components/Decor/Decor.jsx';
import { flushSync } from 'react-dom';
import { highlights } from '../../data/sessions.js';
import { useReveal } from '../../hooks/useReveal.js';
import Art from '../../components/Art/Art.jsx';
import SessionCopy from '../../components/SessionCopy/SessionCopy.jsx';
import SwappingArt from './SwappingArt.jsx';
import './Highlights.css';

export default function Highlights({ selectedId, onSelect }) {
  const ref = useReveal();
  const selected = highlights.find((session) => session.id === selectedId);

  // Closing the item above moves the list up. Scroll by the same amount, so the
  // tapped title stays under the visitor's finger.
  const select = (event, id) => {
    const button = event.currentTarget;
    const before = button.getBoundingClientRect().top;
    flushSync(() => onSelect(id === selectedId ? null : id));
    const moved = button.getBoundingClientRect().top - before;
    if (moved) window.scrollBy({ top: moved, behavior: 'instant' });
  };

  return (
    <section id="highlights" className="highlights section has-decor" ref={ref}>
      <h2 className="section-title" data-reveal="up">Event Highlights</h2>
      <div className="showcase">
        <div className="showcase-photo" data-reveal="zoom">
          <SwappingArt name={selected?.art} initialName={highlights[0].art} />
        </div>
        <div className="session-list">
          {highlights.map((session) => {
            const isSelected = session.id === selectedId;
            return (
              <div key={session.id} data-reveal="right">
                <button
                  type="button"
                  aria-expanded={isSelected}
                  aria-controls={`highlight-${session.id}`}
                  onClick={(event) => select(event, session.id)}
                >
                  {session.title}{' '}
                  <time className="session-date" dateTime={`2027-01-${session.day}`}>
                    — {session.day}<sup>th</sup> Jan 2027
                  </time>
                </button>
                <div id={`highlight-${session.id}`} hidden={!isSelected}>
                  {/* Phone and tablet, where the large drawing is not shown */}
                  <div className="session-photo">
                    <Art name={session.art} wide />
                  </div>
                  <SessionCopy session={session} />
                </div>
              </div>
            );
          })}
        </div>
      </div>
      <Decor name="highlights" />
    </section>
  );
}
