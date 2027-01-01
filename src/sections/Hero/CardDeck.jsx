import Art from '../../components/Art/Art.jsx';
import './CardDeck.css';

/** The five session cards. useHeroAnimation moves them. */
export default function CardDeck({ sessions, onOpenSession }) {
  return (
    <div className="card-deck" role="group" aria-label="Explore the Conclave programme">
      <div className="card-stage">
        {sessions.map((session, index) => (
          <button
            key={session.id}
            type="button"
            className="session-card"
            style={{ '--index': index }}
            aria-label={`Explore ${session.title}`}
            onClick={() => onOpenSession(session)}
          >
            <b className="card-title">{session.shortTitle ?? session.title}</b>
            <Art name={session.art} />
            <span className="card-date">
              <span>
                {session.day}<sup>th</sup> Jan 2027
              </span>
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}
