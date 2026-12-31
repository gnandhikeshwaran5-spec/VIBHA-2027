import './SessionCopy.css';

/** The text of a session, for Event highlights and the popup. See data/sessions.js. */
export default function SessionCopy({ session }) {
  const { description, points, note } = session;

  return (
    <div className="session-copy">
      {description && <p>{description}</p>}
      {points && (
        <ul>
          {points.map((point) => (
            <li key={point.text ?? point}>
              {point.label && <b>{point.label} — </b>}
              {point.text ?? point}
            </li>
          ))}
        </ul>
      )}
      {note && <p className="session-note">{note}</p>}
    </div>
  );
}
