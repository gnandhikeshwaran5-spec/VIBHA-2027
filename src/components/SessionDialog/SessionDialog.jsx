import { useEffect, useRef } from 'react';
import Art from '../Art/Art.jsx';
import SessionCopy from '../SessionCopy/SessionCopy.jsx';
import './SessionDialog.css';

/** Popup shown when a hero card is clicked. */
export default function SessionDialog({ session, onClose, onViewDetails }) {
  const dialogRef = useRef(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (session && !dialog.open) dialog.showModal();
    if (!session && dialog.open) dialog.close();
  }, [session]);

  const closeOnBackdrop = (event) => {
    if (event.target !== event.currentTarget) return;
    const box = event.currentTarget.getBoundingClientRect();
    const isOutside =
      event.clientX < box.left ||
      event.clientX > box.right ||
      event.clientY < box.top ||
      event.clientY > box.bottom;
    if (isOutside) onClose();
  };

  const link = session?.detailsLink ?? { href: '#highlights', label: 'All Highlights' };

  return (
    <dialog
      ref={dialogRef}
      className="session-dialog"
      aria-labelledby="dialog-title"
      onClose={onClose}
      onClick={closeOnBackdrop}
    >
      {session && (
        <>
          <div className="dialog-photo">
            <Art name={session.art} wide />
          </div>
          <div className="dialog-copy">
            <h2 id="dialog-title">{session.title}</h2>
            <div className="dialog-text">
              <p className="dialog-date">{session.day}<sup>th</sup> January 2027</p>
              <SessionCopy session={session} />
            </div>
            <a
              className="button"
              href={link.href}
              onClick={() => {
                onViewDetails(session);
                onClose();
              }}
            >
              {link.label}
            </a>
          </div>
          <button type="button" className="dialog-close" onClick={onClose}>
            Close
          </button>
        </>
      )}
    </dialog>
  );
}
